const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MazeRound-eIgGC230.js","assets/index-D05xXEpk.js","assets/vendor-BbIxR9j-.js","assets/index-CxGr_cHq.css","assets/AnswerScreen-ZbP4b36z.js","assets/Hint-CovbgXAx.js","assets/index-BaoFEuh5.js","assets/localPin-DkJiSnQz.js","assets/pollLoop-BPx8gArJ.js","assets/jeopardyActions-CAhtFxbo.js","assets/MelStar-CfLbLfOM.js","assets/shell-BxWISmi3.js","assets/shell-C4EZmTMT.css","assets/AnswerScreen-CNXbBKCi.css","assets/Common-Ch86eR8L.js","assets/Common-CbPaeoeV.css","assets/useMazeAutoJudge-CPppfifh.js","assets/startScores-BtFQ36sp.js","assets/duelView-DyEyRi6j.js","assets/mazeView-9aBsgb7O.js","assets/DuelRound-DNj-06As.js","assets/useEnsureDuelSeed-BFHE-t-2.js"])))=>i.map(i=>d[i]);
import{j as r,s as Xh,a as mt,_ as Jd,b as qh}from"./index-D05xXEpk.js";import{u as Yh,a as Kh,R as Zh,b as Jh,s as Qh,c as ef}from"./useGameState-BJbiZ6fg.js";import{s as Xr,a as tf,F as nf,c as qr,e as sf,r as rf,v as Fs,m as af,b as of,u as cf,L as lf,d as df,f as eo,g as uf,h as Yr,l as hf,i as Zc,j as ff,k as pf,n as mf,o as xf,p as Jc,q as gf,t as _f,w as Kr,x as vf}from"./voiceStatus-4byF-q_r.js";import{u as an,S as Qt,a as sc,F as Ss,P as Mf,b as rc,C as yf,t as $i,h as Cn,m as bf,c as Ns,d as Qd,e as _n,s as Qc,R as wf,B as Sf,f as Ef,g as Tf,i as Af,j as ac,D as Rf,k as Qi,l as Cf,N as Nf,n as eu,o as Pf,p as Lf,q as If,v as Xn,w as Er,r as _s,x as to,y as tu,A as oc,z as nu,E as Df,G as cc,H as Tr,T as lc,I as Ff,J as Uf,K as Of,L as Zr,Q as el,M as Vn,O as Bf,U as kf,V as jf,W as tl,X as vs,Y as zf,Z as Gf,_ as Hf,$ as Vf,a0 as Wf,a1 as Jt,a2 as $f,a3 as iu,a4 as Xf,a5 as qf,a6 as Yf,a7 as ui,a8 as nl,a9 as Kf,aa as il,ab as sl,ac as Zf,ad as Jf,ae as Qf,af as ep,ag as su,ah as ru,ai as no,aj as qn,ak as tp,al as np,am as ip,an as sp,ao as rp,ap,aq as op,ar as rl,as as cp,at as lp,au as dp,av as up,aw as al,ax as hp,ay as au,az as fp,aA as pp,aB as mp}from"./AnswerScreen-ZbP4b36z.js";import{r as U}from"./vendor-BbIxR9j-.js";import{Q as Es}from"./QrCode-rsnZOFaD.js";import{d as Nt,t as Ar,T as mi,a as Wn,l as xp,b as gp,c as _p,u as Dn,g as vp,i as Jr,s as Mp,e as yp,f as gi,n as yt,q as ut,m as rs,h as Ts,r as Xi,j as ou,k as Br,o as ji,p as bp,v as wp,w as cu,x as io,y as es,z as Sp,A as Ep,B as Qr,C as Tp,N as ol,D as Ap,S as Rp,E as ea,F as Us,G as Cp,M as Np,H as ta,I as na,J as cl,K as Pp,L as lu,O as Lp,P as ll,Q as du,R as dl,U as mr,V as Ip,W as Dp,X as ul,Y as Fp}from"./Hint-CovbgXAx.js";import{c as Zt,m as Ze,u as uu,s as Up,a as hl,b as Op,p as Bp,r as kp,d as hu,e as jp,f as fl,l as so,g as fu,h as pu,i as mu,j as zp,k as Gp}from"./jeopardyActions-CAhtFxbo.js";import{l as Hp,N as Os,a as pl,b as ml,S as Vp,T as Wp,i as xu,c as $p,d as Xp,e as qp,f as Rt,R as Yp,r as Kp,g as Zp,B as Jp}from"./MelStar-CfLbLfOM.js";import{u as Qp,F as em,g as rt,f as tm}from"./shell-BxWISmi3.js";import{f as gu,F as _u,u as nm}from"./fromQuestion-GAdVXlxE.js";import{C as xl}from"./CrosswordView-BIUA5uR3.js";import{room as vu}from"./index-BaoFEuh5.js";import"./pollLoop-BPx8gArJ.js";import"./localPin-DkJiSnQz.js";const im=[[35,3.2,1.2],[55,2.4,1.1],[71.4,-1.6,2.3],[85.1,-3.2,3.8]];function gl(n,e){!n||matchMedia("(prefers-reduced-motion: reduce)").matches||(n.getAnimations().forEach(t=>t.cancel()),n.animate([{opacity:0,translate:e?"-34%":"0"},{opacity:.95,translate:e?"-26%":"0",offset:.27},{opacity:1,translate:"0",offset:.56},{opacity:0,translate:"0"}],{duration:e?1800:950,easing:"ease-in-out"}))}function sm(n){const e=Array.from(n.querySelectorAll(".tl-print")),t=n.querySelector(".tl-lists");for(const i of e)i.style.removeProperty("font-size");t==null||t.style.removeProperty("font-size");for(let i=0;i<18;i++){const s=e.filter(o=>o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1);if(t&&t.scrollHeight>t.clientHeight+1&&s.push(t),!s.length)return;const a=s.map(o=>parseFloat(getComputedStyle(o).fontSize)*.94);s.forEach((o,c)=>{o.style.fontSize=a[c]+"px"})}}function rm(n){const e=Math.floor(420/Math.ceil(n.length/2)),t=[];return n.forEach((i,s)=>{let a="",o=0;const c=()=>{t[o]??(t[o]=[]),t[o++].push({index:s,line:a}),a=""};for(const l of i)a&&a.length+l.length+3>e&&c(),a+=(a?" · ":"")+l;a&&c()}),t}function am({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:a,onGroupsClose:o,leaving:c,onLeft:l}){var P;const u=U.useRef(null),d=U.useRef(null),f=JSON.stringify(i),p=s&&i.length>0,m=rm(i),x=p?m.length:Math.ceil(n.length/8),[M,g]=U.useState(0),h=M<x?M:0,_=Math.ceil(n.length/Math.max(1,x)),y=h*_,b=U.useRef({teams:n,published:f}),[E,S]=U.useState([]),[T,w]=U.useState(!1),A=JSON.stringify(n.map(C=>[C.id,C.name]));U.useLayoutEffect(()=>{const C=b.current;if(b.current={teams:n,published:f},C.published!==f?(g(0),w(!0)):p||w(!1),p)return;const D=new Set(C.teams.map(j=>j.id)),O=n.filter(j=>!D.has(j.id));O.length&&(g(Math.floor(n.indexOf(O[O.length-1])/_)),S(O.map(j=>j.id)),gl(d.current,!C.teams.length))},[n,f,_,p]),U.useEffect(()=>{if(!E.length)return;const C=window.setTimeout(()=>S([]),1400);return()=>clearTimeout(C)},[E]),U.useEffect(()=>{if(x<2)return;const C=window.setInterval(()=>{document.hidden||g(D=>(D+1)%x)},p?11500:7200);return()=>clearInterval(C)},[x,p,f,A]),U.useLayoutEffect(()=>{const C=u.current;if(!C)return;const D=()=>sm(C),O=new ResizeObserver(D);return O.observe(C),document.fonts.addEventListener("loadingdone",D),D(),()=>{O.disconnect(),document.fonts.removeEventListener("loadingdone",D)}},[h,A,p,f]),U.useEffect(()=>{if(p||c)return;const C=window.setInterval(()=>{document.hidden||gl(d.current,!0)},47e3);return()=>clearInterval(C)},[p,c]),U.useEffect(()=>{if(!i.length)return;function C(D){D.key==="Escape"&&p&&o(),D.key==="Enter"&&!p&&D.target===document.body&&a()}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[p,i.length,o,a]),U.useEffect(()=>{if(!c||!l)return;const C=window.setTimeout(l,matchMedia("(prefers-reduced-motion: reduce)").matches?0:820);return()=>clearTimeout(C)},[c,l]);const I=n.slice(y,y+_);return r.jsxs("div",{ref:u,className:`tl-house${c?" tl-leaving":""}${p?" tl-casting":""}${t?" tl-paper":""}`,children:[r.jsx("div",{className:"tl-wing tl-west"}),r.jsx("div",{className:"tl-wing tl-east"}),r.jsx("div",{className:"tl-sky"}),r.jsx("div",{className:"tl-practicals"}),r.jsx("div",{className:"tl-beam",ref:d}),!p&&r.jsxs("div",{className:"tl-company",children:[I.map((C,D)=>{const[O,j,q]=im[Math.floor(D/2)],$={top:O+"%",[D%2?"right":"left"]:q+"%",rotate:(D%2?-j:j)+"deg","--enamel":C.color};return r.jsx("div",{"data-side":D%2,"data-online":C.alive||t,className:`tl-sign${C.name.length>29?" tl-long":""}${E.includes(C.id)?" tl-arrival":""}`,style:$,children:r.jsx("div",{className:"tl-print",children:C.name})},C.id)}),x>1&&r.jsxs("div",{className:"tl-range",children:["Команды ",y+1,"–",y+I.length," из ",n.length]})]}),r.jsxs("div",{className:"tl-welcome",children:[r.jsx("img",{src:"/quiz-party/theatre/logo.webp",className:"tl-brand",alt:"Квиз Парти"}),r.jsxs("div",{className:"tl-message",children:[r.jsx("div",{className:"tl-caption",children:p?"Составы":n.length?"Сбор команд":r.jsxs(r.Fragment,{children:["Ожидаем",r.jsx("br",{}),"команды"]})}),!t&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"tl-joinline",children:"Присоединяйтесь по QR-коду"}),r.jsx(Es,{value:e,quiet:!0,ink:"#320d25",title:"QR для подключения"})]}),p&&x>1&&r.jsxs("div",{className:"tl-joinline",children:[h+1," / ",x]})]})]}),p&&r.jsx("div",{className:`tl-lists${T?" tl-reveal":""}`,onClick:o,children:(P=m[h])==null?void 0:P.map(({index:C,line:D},O)=>r.jsxs("div",{style:{animationDelay:O*.07+"s"},children:[r.jsxs("b",{children:["Команда ",C+1]}),D]},C))},f),i.length>0&&!p&&r.jsx("button",{className:"tl-reopen",type:"button",onClick:a,children:"Составы команд"})]})}const ws=n=>String(Math.round(n*100)/100).replace(".",",").replace("-","−"),Mu=n=>n;function yu(n,e,t=8e3){const[i,s]=U.useState(0);return U.useEffect(()=>{if(!e||n<=1)return;const a=window.setInterval(()=>s(o=>(o+1)%n),t);return()=>window.clearInterval(a)},[n,e,t]),i%Math.max(1,n)}function bu({page:n,count:e}){return e>1?r.jsxs("span",{className:"th-fin-page",children:[n+1," / ",e]}):null}function dc(){return r.jsx("section",{className:"th-fin-scene th-fin-empty",children:r.jsx("p",{className:"th-fin-notice",children:"Команды ещё не зарегистрированы"})})}function uc({pack:n,rows:e,scores:t,revealed:i,round:s}){const a=n.rounds.flatMap((S,T)=>!S.off_scoreboard&&(s===void 0||T<=s||e.some(({team:w})=>{var A;return(A=t.get(w.id))==null?void 0:A[T]}))?[T]:[]),c=e.some(({team:S})=>S.name.length>35)?8:12,u=e.some(({team:S})=>a.some(T=>{var w;return ws(((w=t.get(S.id))==null?void 0:w[T])??0).length>4}))?3:5,d=Math.max(1,Math.ceil(a.length/u)),f=Math.ceil(e.length/c)*d,p=i>=e.length,m=yu(f,p),x=Math.max(0,e.length-i),M=p||!e.length?m:Math.floor(Math.min(e.length-1,x)/c)*d,g=Math.floor(M/d)*c,h=e.slice(g,g+c),_=M%d*u,y=a.slice(_,_+u),b=h.map(({team:S,total:T,place:w})=>[S.name,T,w,...y.map(A=>{var I;return(I=t.get(S.id))==null?void 0:I[A]})].join("|")).join(`
`),E=an([b,M],{minScale:.55});return r.jsx(Qt,{title:s===void 0?"Финал игры":"Промежуточные итоги",label:s===void 0?"Итоговая таблица":p?"Табло открыто":"Раскрытие табло",children:e.length?r.jsxs("section",{className:"th-fin-scene th-fin-board",children:[r.jsxs("table",{ref:E,className:"th-fin-table","aria-label":"Разбивка очков по раундам",style:Mu({"--th-fin-rows":Math.max(h.length,5)}),children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{className:"th-fin-place",children:"Место"}),r.jsx("th",{className:"th-fin-name",children:"Команда"}),y.map(S=>r.jsxs("th",{title:n.rounds[S].title_lines.join(" "),children:["Р",Nt(n,S)]},S)),r.jsx("th",{className:"th-fin-total",children:"Итого"})]})}),r.jsx("tbody",{children:h.map(({team:S,total:T,place:w,shared:A},I)=>r.jsxs("tr",{"data-place":w,className:"th-fin-line","data-hidden":g+I<x,"aria-hidden":g+I<x,children:[r.jsxs("td",{className:"th-fin-place",children:[w,A&&"="]}),r.jsx("td",{className:"th-fin-name",children:S.name}),y.map(P=>{var C;return r.jsx("td",{children:ws(((C=t.get(S.id))==null?void 0:C[P])??0)},P)}),r.jsx("td",{className:"th-fin-total",children:ws(T)})]},S.id))})]}),r.jsx(bu,{page:M,count:f})]}):r.jsx(dc,{})})}const om=Array.from({length:80},(n,e)=>{const t=e*Math.PI/40,i=e%2?60:62;return 80+i*Math.cos(t)+","+(80+i*Math.sin(t))}).join(" ");function wu({place:n}){return r.jsx("div",{className:"th-fin-medal","data-place":n,"aria-hidden":"true",children:r.jsxs("svg",{viewBox:"0 0 160 160",children:[r.jsx("path",{d:"M53 22 58 2 80 13 102 2 107 22 90 45H70Z",className:"th-fin-medal-ribbon"}),r.jsx("path",{d:"m64 110-22 46 21-4 9 7 11-27 12 27 9-7 21 4-23-46Z",className:"th-fin-medal-ribbon"}),r.jsx("polygon",{points:om,className:"th-fin-medal-edge"}),r.jsx("circle",{cx:"80",cy:"80",r:"55",className:"th-fin-medal-face"}),r.jsx("circle",{cx:"80",cy:"80",r:"49",className:"th-fin-medal-line"}),r.jsx("circle",{cx:"80",cy:"80",r:"44",className:"th-fin-medal-bead"}),r.jsx("path",{d:"M61 114Q37 90 51 59M99 114Q123 90 109 59",className:"th-fin-medal-stem"}),r.jsx("path",{d:"M54 105q-18-2-14-12 9 1 17 10m-9-15q-13-7-10-15 9 4 12 13m0-14q-7-11-3-18 7 6 5 17m54 34q18-2 14-12-9 1-17 10m9-15q13-7 10-15-9 4-12 13m0-14q7-11 3-18-7 6-5 17",className:"th-fin-medal-leaves"}),r.jsx("text",{x:"80",y:"94",textAnchor:"middle",className:"th-fin-medal-rank",children:["","I","II","III"][n]})]})})}function cm(){return r.jsx("div",{className:"th-fin-confetti","aria-hidden":"true",children:Array.from({length:38},(n,e)=>r.jsx("i",{style:Mu({"--th-fin-x":4+e*43%93+"%","--th-fin-y":12+e*19%66+"%","--th-fin-a":e*31%180+"deg","--th-fin-duration":1.3+e%7*.18+"s"})},e))})}function lm({rows:n,place:e,show:t}){const i=n.filter(l=>l.place===e),s=i.some(({team:l})=>l.name.length>35)?6:8,a=Math.ceil(i.length/s),o=yu(a,!0,t&&a?Math.floor(1e4/a):6e3),c=i.slice(o*s,(o+1)*s);return i.length?r.jsxs("section",{className:"th-fin-scene th-fin-award th-fin-scenery",children:[e===1&&r.jsx(cm,{}),r.jsxs("div",{className:"th-fin-award-focus",children:[r.jsx(wu,{place:e}),r.jsx("div",{className:"th-fin-award-names","data-many":c.length>=2,children:c.map(({team:l})=>r.jsx("strong",{className:"th-fin-award-name",children:l.name},l.id))}),t&&r.jsxs("div",{className:"th-fin-award-score",children:[ws(i[0].total)," очков"]})]}),r.jsx(bu,{page:o,count:a})]}):r.jsx(dc,{})}function dm({pack:n,winners:e,step:t}){const{round:i,idx:s,team:a,score:o}=e[t],c=i.title_lines.join(" "),l=an([c,a==null?void 0:a.name],{items:"h3,strong"});return r.jsxs("section",{className:"th-fin-scene th-fin-retro th-fin-scenery",children:[r.jsx("div",{className:"th-fin-wrap",children:r.jsxs("article",{ref:l,className:"th-fin-retro-card",children:[r.jsxs("span",{className:"th-fin-retro-marker",children:["Раунд ",Nt(n,s)]}),r.jsx("h3",{children:c}),r.jsxs("span",{className:"th-fin-retro-score",children:["Лучший результат · ",a?ws(o):"—"]}),r.jsx("strong",{className:"th-fin-award-name",children:(a==null?void 0:a.name)??"—"})]})}),r.jsx("div",{className:"th-fin-retro-progress",children:e.map((u,d)=>r.jsx("i",{"data-progress":d<t?"done":d===t?"active":"next"},u.idx))})]})}function um({bar:n,step:e,winners:t,...i}){const s=[...new Set(i.rows.map(o=>o.place))].filter(o=>o<=3).sort((o,c)=>c-o),a=n?s[e]:e===t.length?1:void 0;return a?r.jsx(Qt,{title:"Финал игры",label:n?["","Первое место","Второе место","Третье место"][a]:"Победители",children:r.jsx(lm,{rows:i.rows,place:a,show:!n},a)}):!n&&t[e]?r.jsx(Qt,{title:"Финал игры",label:"Вспоминаем игру",children:i.rows.length?r.jsx(dm,{pack:i.pack,winners:t,step:e}):r.jsx(dc,{})}):r.jsx(uc,{...i})}function hm({onDone:n}){const e=U.useRef(n);return U.useEffect(()=>{e.current=n},[n]),U.useEffect(()=>{const t=window.setTimeout(()=>e.current(),5600);return()=>window.clearTimeout(t)},[]),r.jsx(Qt,{title:"Финал игры",label:"Вступление",children:r.jsxs("section",{className:"th-fin-scene th-fin-overture th-fin-scenery",children:[r.jsx(wu,{place:1}),r.jsx("p",{className:"th-fin-notice",children:"Подводим итоги"})]})})}function Su({seconds:n,total:e,counting:t=!1}){return r.jsx(Qt,{title:t?"Подсчёт":"Антракт",label:t?"Подсчёт очков":n?"Перерыв":"Звонок",seconds:n,total:e,children:r.jsxs("section",{className:"th-fin-scene th-fin-letter",children:[r.jsx("span",{className:"th-fin-hanger",children:r.jsx("img",{src:sc("moon.webp"),alt:""})}),r.jsxs("div",{children:[r.jsx("strong",{children:t?"Считаем баллы":n?"Антракт":"Третий звонок"}),r.jsx("p",{children:t?"Жюри подводит итоги":"Возвращаемся в зал"})]})]})})}function Eu(){return r.jsx("span",{className:"th-moon",children:r.jsx("img",{src:sc("moon.webp"),alt:""})})}function fm({round:n,num:e,meta:t,grid:i}){return r.jsx(Qt,{title:"Раунд "+e,label:"",className:"th-close",children:r.jsxs("div",{className:"th-bill",children:[r.jsxs("div",{children:[i||r.jsx(Eu,{}),r.jsx(Ss,{children:n.title_lines.join(" ")})]}),r.jsxs(Ss,{children:[n.rules.map((s,a)=>r.jsx("p",{children:s},a)),t&&r.jsx("small",{children:t})]})]})})}function pm({slide:n,rounds:e,stats:t}){const i=n.images??[];return r.jsx(Qt,{title:n.title||"Правила",label:"",children:r.jsxs("div",{className:"th-rules",children:[(n.body||n.note)&&r.jsxs(Ss,{children:[n.body,n.note&&r.jsx("div",{children:n.note})]}),i.length>0&&r.jsx(Mf,{files:i}),(n.show_rounds||n.show_stats)&&r.jsxs(Ss,{children:[n.show_rounds&&e.map((s,a)=>r.jsxs("div",{children:[a+1," · ",s.name," — ",s.count]},s.id)),n.show_stats&&t&&r.jsxs("div",{children:[t.roundsCount," раундов · ",t.questionsCount," вопросов · ",t.totalMinutes," мин",t.hasMiniGame?" · Мини-игра":"",t.musicTracks?" · Треков "+t.musicTracks:""]})]})]})})}function mm({seconds:n,startedAt:e,num:t,entries:i}){const{left:s}=rc(e,n);return r.jsx(Qt,{title:"Раунд "+t,label:"Отвечайте",seconds:s,total:n,children:r.jsxs("div",{className:"th-rules",children:[r.jsx(Ss,{children:"Отвечайте"}),i.length>0&&r.jsx(yf,{entries:i})]})})}function _l({pack:n}){var e,t;return U.useEffect(()=>{var l,u;const i=((l=n==null?void 0:n.settings)==null?void 0:l.lobby_music)??((u=n==null?void 0:n.settings)==null?void 0:u.bg_music);if(!i)return;const s=Zt();s.src=Ze(i),s.loop=!0,s.volume=.45;let a=!1,o=!1;const c=()=>{o||a||(o=!0,s.play().then(()=>{if(a)try{s.pause(),s.src=""}catch{}}).catch(()=>{}),window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c))};return s.play().then(()=>{if(o=!0,a)try{s.pause(),s.src=""}catch{}}).catch(()=>{a||(window.addEventListener("pointerdown",c),window.addEventListener("keydown",c))}),()=>{a=!0,window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c);try{s.pause(),s.src=""}catch{}}},[(e=n==null?void 0:n.settings)==null?void 0:e.lobby_music,(t=n==null?void 0:n.settings)==null?void 0:t.bg_music]),null}const xm=["stands_crowd.webp","village_mid.webp","village_2.webp","spruce_set.webp","butterfly.webp"];let ia=!1;function gm(n,e=fetch){if(!ia){ia=!0;for(const t of xm)e(`${n}arena/${t}`).then(i=>i.blob()).catch(()=>{ia=!1})}}let Bs=null;const _m=1e-4;function vl(){try{if(Bs){Bs.state==="suspended"&&Bs.resume().catch(()=>{});return}const n=window.AudioContext??window.webkitAudioContext;if(!n)return;const e=new n,t=Math.max(1,Math.floor(e.sampleRate*2)),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let c=0;c<t;c++)s[c]=Math.random()*2-1;const a=e.createBufferSource();a.buffer=i,a.loop=!0;const o=e.createGain();o.gain.value=_m,a.connect(o),o.connect(e.destination),a.start(),Bs=e,e.state==="suspended"&&e.resume().catch(()=>{})}catch{}}function vm(){const n=()=>vl();return vl(),window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),()=>{window.removeEventListener("pointerdown",n),window.removeEventListener("keydown",n)}}function Tu({hue:n,id:e}){const t=`hsl(${n} 90% 88%)`,i=`hsl(${n} 78% 62%)`,s=`hsl(${n} 60% 26%)`;return r.jsxs("svg",{className:"b-lan",viewBox:"-60 0 120 170","aria-hidden":!0,children:[r.jsxs("defs",{children:[r.jsxs("radialGradient",{id:`bl-${e}`,cx:"50%",cy:"58%",r:"60%",children:[r.jsx("stop",{offset:"0",stopColor:"#fffdf0"}),r.jsx("stop",{offset:".22",stopColor:t}),r.jsx("stop",{offset:".62",stopColor:i}),r.jsx("stop",{offset:"1",stopColor:s})]}),r.jsxs("radialGradient",{id:`bg-${e}`,children:[r.jsx("stop",{offset:"0",stopColor:`hsl(${n} 95% 76%)`,stopOpacity:".65"}),r.jsx("stop",{offset:"1",stopColor:`hsl(${n} 95% 60%)`,stopOpacity:"0"})]})]}),r.jsx("ellipse",{className:"glow",cx:"0",cy:"92",rx:"92",ry:"98",fill:`url(#bg-${e})`}),r.jsx("g",{className:"cordg",children:r.jsx("line",{className:"cord",x1:"0",y1:"0",x2:"0",y2:"34",stroke:"#c9a566",strokeWidth:"2.4"})}),r.jsx("g",{transform:"translate(0 34)",children:r.jsxs("g",{className:"lbody",children:[r.jsx("ellipse",{cx:"0",cy:"4",rx:"13",ry:"5",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"1.6"}),r.jsx("path",{d:"M 0 8 C 32 12 46 54 31 96 C 23 116 9 128 0 134 C -9 128 -23 116 -31 96 C -46 54 -32 12 0 8 Z",fill:`url(#bl-${e})`,stroke:"#d9b36a",strokeWidth:"2"}),r.jsxs("g",{className:"ribs",fill:"none",stroke:"#d9b36a",strokeWidth:"1.8",opacity:".85",children:[r.jsx("path",{d:"M 0 8 C 14 40 14 100 0 134"}),r.jsx("path",{d:"M 0 8 C -14 40 -14 100 0 134"}),r.jsx("path",{d:"M 0 8 C 28 40 30 96 0 134"}),r.jsx("path",{d:"M 0 8 C -28 40 -30 96 0 134"})]}),r.jsx("ellipse",{cx:"-14",cy:"44",rx:"6",ry:"14",fill:"#fff",opacity:".35",transform:"rotate(14 -14 44)"}),r.jsx("path",{d:"M -10 136 L 0 156 L 10 136 Z",fill:"#d9b36a",opacity:".9"}),r.jsx("path",{d:"M -18 130 L -14 150 L -6 134 Z M 18 130 L 14 150 L 6 134 Z",fill:"#b88c46",opacity:".8"})]})})]})}const st={x:960,y:592,rx:250,ry:270},xr=704,gr=1216,Mm=[{py:322,ey:200},{py:474,ey:420},{py:626,ey:630}],ym=[{py:304,ey:188},{py:424,ey:366},{py:544,ey:522},{py:664,ey:664}],bm=n=>n<=12?Mm:ym,ro=(n,e,t,i)=>{const s=n[t],a=e<0?xr:gr,o=e<0?-30:1950,c=(i-a)/(o-a);return s.py+(s.ey-s.py)*c+Math.sin(c*Math.PI)*38},wm=n=>n<=4?44:n<=6?38:n<=9?34:n<=12?31:n<=16?27:24;function Sm(n){const e=bm(n),t=e.length,i=Math.ceil(n/2),s=Math.max(1,Math.ceil(i/t)),a=c=>(n<=6?580:570)-c*(s===2?300:215),o=[];for(let c=0;c<n;c++){const l=c%2?1:-1,u=Math.floor(c/2),d=Math.floor(u/t),f=u%t,p=l<0?a(d):1920-a(d);o.push({x:p,ay:ro(e,l,f,p),side:l,k:f,col:d})}return{slots:o,ropes:e,cols:s,sc:n<=6?1.15:n<=12?.8:n<=16?.72:.62,nameW:s===1?270:s===2?204:150,fs:wm(n)}}const Em=(n,e)=>`M ${st.x} ${st.y} C ${st.x+(n-st.x)*.2} ${st.y-260}, ${n-(n-st.x)*.35} ${e-180}, ${n} ${e}`,sa={Q:.735,U:.694,I:.304,Z:.599," ":.25,P:.577,A:.647,R:.616,T:.575,Y:.638},Tm=n=>{const e=(n-380)/1160;return 66+Math.sin(Math.max(0,Math.min(1,e))*Math.PI)*54},Am=(()=>{let i=960-[..."QUIZ PARTY"].reduce((s,a)=>s+sa[a]*170+12,-12)/2;return[..."QUIZ PARTY"].flatMap((s,a)=>{const o=i+sa[s]*170/2;return i+=sa[s]*170+12,s===" "?[]:[{c:s,i:a,x:o}]})})(),ao=24,Ml=Array.from({length:ao},(n,e)=>{const t=e/ao*Math.PI*2-Math.PI/2;return{x:st.x+Math.cos(t)*st.rx,y:st.y+Math.sin(t)*st.ry}}),hc=n=>Math.min(ao,4+n*2);function Rm({teams:n,layout:e,fresh:t,qr:i,qrLit:s,litN:a,wait:o,rootRef:c,children:l}){const u=Qp(),{slots:d,ropes:f,sc:p,nameW:m}=e,x=[-1,1].flatMap(h=>f.flatMap((_,y)=>Array.from({length:9},(b,E)=>{const S=h<0?xr:gr,T=S+h*(40+E*76);return{x:T,y:ro(f,h,y,T)+4,o:y*9+E+(h<0?0:1)}}))).sort((h,_)=>h.o-_.o),M=Array.from({length:9},(h,_)=>{const y=_/8;return{x:960+(_%2?14:-14)*(1-y*.4),y:1040-y*190,w:120-y*70,h:24-y*12}}),g=a;return r.jsxs("div",{className:"lb3 lb3-b s1",ref:c,children:[!u&&r.jsx(em,{rects:[],hazeK:0}),r.jsx("div",{className:"b-grade"}),r.jsxs("svg",{className:"lb3-bg b-bg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsxs("defs",{children:[r.jsxs("radialGradient",{id:"bMoonG",children:[r.jsx("stop",{offset:"0",stopColor:"#fff7dc",stopOpacity:".95"}),r.jsx("stop",{offset:".3",stopColor:"#ffe6a8",stopOpacity:".5"}),r.jsx("stop",{offset:"1",stopColor:"#ffe6a8",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"bMoon",cx:"40%",cy:"38%",r:"70%",children:[r.jsx("stop",{offset:"0",stopColor:"#fffdf2"}),r.jsx("stop",{offset:".6",stopColor:"#f3e2ae"}),r.jsx("stop",{offset:"1",stopColor:"#c9b27a"})]}),r.jsxs("linearGradient",{id:"bWood",x1:"0",y1:"0",x2:"1",y2:"0",children:[r.jsx("stop",{offset:"0",stopColor:"#1a0f08"}),r.jsx("stop",{offset:".35",stopColor:"#6b4526"}),r.jsx("stop",{offset:".6",stopColor:"#4a2e18"}),r.jsx("stop",{offset:"1",stopColor:"#140b06"})]}),r.jsxs("linearGradient",{id:"bText",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0",stopColor:"#fffbe6"}),r.jsx("stop",{offset:".5",stopColor:"#ffe29a"}),r.jsx("stop",{offset:"1",stopColor:"#f0b350"})]}),r.jsxs("radialGradient",{id:"bPool",children:[r.jsx("stop",{offset:"0",stopColor:"#ffd98a",stopOpacity:".5"}),r.jsx("stop",{offset:"1",stopColor:"#ffd98a",stopOpacity:"0"})]}),r.jsxs("radialGradient",{id:"bGoldG",children:[r.jsx("stop",{offset:"0",stopColor:"#ffd68a",stopOpacity:".3"}),r.jsx("stop",{offset:"1",stopColor:"#ffd68a",stopOpacity:"0"})]}),r.jsx("filter",{id:"bBlur2",children:r.jsx("feGaussianBlur",{stdDeviation:"5"})}),r.jsxs("filter",{id:"bNoise",x:"0",y:"0",width:"100%",height:"100%",children:[r.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.02 0.3",numOctaves:"3",seed:"3"}),r.jsx("feColorMatrix",{type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -1"})]})]}),r.jsx("circle",{cx:st.x,cy:st.y,r:"430",fill:"url(#bMoonG)",opacity:".5"}),r.jsx("g",{transform:`translate(${st.x} ${st.y})`,children:r.jsxs("g",{className:"b-moon",children:[r.jsx("circle",{r:"210",fill:"url(#bMoon)"}),r.jsx("circle",{cx:"-70",cy:"-50",r:"34",fill:"#cdb67f",opacity:".5"}),r.jsx("circle",{cx:"50",cy:"40",r:"52",fill:"#cdb67f",opacity:".38"}),r.jsx("circle",{cx:"-20",cy:"96",r:"22",fill:"#cdb67f",opacity:".45"}),r.jsx("circle",{cx:"94",cy:"-84",r:"20",fill:"#cdb67f",opacity:".4"})]})}),M.map((h,_)=>r.jsxs("g",{className:"b-stones",children:[r.jsx("ellipse",{cx:h.x,cy:h.y,rx:h.w,ry:h.h,fill:"#17352c",stroke:"#0a1d17",strokeWidth:"2"}),r.jsx("ellipse",{className:"b-stone",cx:h.x,cy:h.y,rx:h.w*.9,ry:h.h*.8,fill:"url(#bPool)",opacity:_<2+Math.min(1,n.length/12)*7?.9:.18})]},_)),r.jsxs("g",{className:"b-ringg",children:[[xr,gr].map((h,_)=>r.jsxs("g",{children:[r.jsx("rect",{x:h-32,y:"250",width:"64",height:"590",rx:"14",fill:"url(#bWood)"}),[0,1,2,3,4,5,6].map(y=>r.jsx("path",{d:`M ${h-32} ${300+y*80} h 64`,stroke:"#0a0502",strokeWidth:"3",opacity:".6"},y)),r.jsx("rect",{x:h-32,y:"250",width:"64",height:"590",rx:"14",filter:"url(#bNoise)",opacity:".5"}),r.jsx("rect",{x:h-42,y:"236",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"}),r.jsx("rect",{x:h-42,y:"826",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"})]},_)),r.jsx("ellipse",{cx:st.x,cy:st.y,rx:st.rx,ry:st.ry,fill:"none",stroke:"#0e0804",strokeWidth:"38"}),r.jsx("ellipse",{cx:st.x,cy:st.y,rx:st.rx,ry:st.ry,fill:"none",stroke:"url(#bWood)",strokeWidth:"30"}),[0,1,2].map(h=>r.jsx("ellipse",{cx:st.x,cy:st.y,rx:st.rx+(h-1)*7,ry:st.ry+(h-1)*7,fill:"none",stroke:h===1?"#9b6a3a":"#2f1c0e",strokeWidth:"3",strokeDasharray:h===1?"70 22":"40 40",opacity:".8"},h)),Ml.filter((h,_)=>_%2===0).map((h,_)=>r.jsxs("g",{transform:`translate(${h.x} ${h.y}) rotate(${_*47%360})`,children:[r.jsx("ellipse",{cx:"14",cy:"-6",rx:"15",ry:"6",fill:"#2f7a4a",stroke:"#144a2a",strokeWidth:"1.2"}),r.jsx("ellipse",{cx:"-12",cy:"7",rx:"12",ry:"5",fill:"#3f9a5c",stroke:"#144a2a",strokeWidth:"1.2"})]},`l${_}`)),Ml.map((h,_)=>r.jsx("g",{transform:`translate(${h.x} ${h.y})`,children:r.jsx("circle",{className:`b-rb${_<g?" on":""}`,r:"8",fill:"#ffe2a0",opacity:_<g?1:.28,style:{filter:"drop-shadow(0 0 7px #ffc766)"}})},_))]}),r.jsx("g",{className:"b-ropes",fill:"none",stroke:"#c9a566",strokeWidth:"2.4",opacity:".85",children:[-1,1].flatMap(h=>f.map((_,y)=>{const b=h<0?xr:gr,E=h<0?-30:1950,S=Array.from({length:21},(T,w)=>{const A=b+(E-b)*(w/20);return`${A.toFixed(0)} ${ro(f,h,y,A).toFixed(0)}`});return r.jsx("path",{d:`M ${S.join(" L ")}`},`${h}${y}`)}))}),x.map((h,_)=>r.jsx("circle",{className:"b-bulb",cx:h.x,cy:h.y,r:"4.5",fill:"#ffe2a0",opacity:_<10+n.length*4?.9:.25,style:{filter:"drop-shadow(0 0 6px #ffc766)"}},_)),d.map((h,_)=>r.jsx("ellipse",{cx:h.x,cy:h.ay+80,rx:"140",ry:"120",fill:"url(#bPool)",opacity:".35"},`p${n[_].id}`)),r.jsx("g",{className:"b-gold",opacity:"0",children:r.jsx("ellipse",{cx:"960",cy:st.y,rx:"980",ry:"500",fill:"url(#bGoldG)"})}),d.map((h,_)=>r.jsx("path",{className:"b-spark","data-id":n[_].id,d:Em(h.x,h.ay),pathLength:1,fill:"none",stroke:"#fff6cf",strokeWidth:"7",strokeLinecap:"round",strokeDasharray:"0.07 1.2",opacity:"0",style:{filter:"drop-shadow(0 0 10px #ffd37a)"}},`k${n[_].id}`)),r.jsxs("g",{className:"b-logo",children:[r.jsx("path",{className:"b-swag",d:"M 380 66 C 640 140 1280 140 1540 66",fill:"none",stroke:"#c9a566",strokeWidth:"3"}),Array.from({length:15},(h,_)=>{const y=_/14,b=380+y*1160,E=66+Math.sin(y*Math.PI)*54+4;return r.jsx("circle",{className:"b-swag",cx:b,cy:E+2,r:"5",fill:"#ffe2a0",style:{filter:"drop-shadow(0 0 6px #ffc766)"}},_)}),Am.map(h=>r.jsxs("g",{children:[r.jsx("line",{className:"b-cordL",x1:h.x,y1:Tm(h.x)+2,x2:h.x,y2:"112",stroke:"#c9a566",strokeWidth:"2"}),r.jsx("text",{className:"b-letter-glow",x:h.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"#ffd98a",filter:"url(#bBlur2)",opacity:".85",children:h.c}),r.jsx("text",{className:"b-letter",x:h.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"url(#bText)",stroke:"#8a5a22",strokeWidth:"3",children:h.c})]},h.i))]})]}),i&&r.jsxs("div",{className:"b-stand",style:{left:64,top:806,"--lit":s?1:.3},children:[r.jsxs("svg",{viewBox:"0 0 270 270","aria-hidden":!0,children:[r.jsx("ellipse",{className:"b-aura",cx:"135",cy:"125",rx:"200",ry:"170",fill:"url(#bPool)",opacity:s?1:0}),r.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"#2a1a0e",stroke:"#d9b36a",strokeWidth:"4"}),r.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"none",stroke:"#ffe2a0",strokeWidth:"2",opacity:"var(--lit)",style:{filter:"drop-shadow(0 0 8px #ffc766)"}}),[34,80,135,190,236].map((h,_)=>r.jsx("circle",{cx:h,cy:_%2?16:20,r:"4.5",fill:"#ffe2a0",opacity:".75",style:{filter:"drop-shadow(0 0 5px #ffc766)"}},_))]}),r.jsx("div",{className:"b-qrbox",children:i}),r.jsx("div",{className:"b-qrcap",children:"Сканируй, чтобы играть"})]}),d.map((h,_)=>{const y=n[_];return r.jsxs("div",{className:`b-team side${h.side<0?"L":"R"}${t.has(y.id)?" fresh":""}`,"data-id":y.id,style:{left:h.x,top:h.ay,"--tc":$i(y.hue),"--sc":p,"--nm":`${y.name.length>26?Math.round(e.fs*.84):e.fs}px`,"--nw":`${m}px`},children:[r.jsx("div",{className:"b-scale",children:r.jsx(Tu,{hue:y.hue,id:y.id})}),r.jsx("div",{className:"nm",children:r.jsx("span",{children:y.name})})]},y.id)}),o&&r.jsx("div",{className:"b-wait",children:"ждём команды…"}),l]})}const ci=3.4,Rr=.11,Cr=.8,yl=.9;function Cm(n){const e=n.reduce((a,o)=>a+o.length,0);let t=2166136261;for(const a of n.flat())for(let o=0;o<a.length;o++)t^=a.charCodeAt(o),t=Math.imul(t,16777619);const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=Array.from({length:e},(a,o)=>o);for(let a=e-1;a>0;a--){const o=Math.floor(i()*(a+1));[s[a],s[o]]=[s[o],s[a]]}return s}function fc(n){const e=n.flatMap((t,i)=>t.map((s,a)=>({name:s,gi:i,j:a})));return{people:e,order:Cm(n),N:e.length,groups:n}}function Au(n,e){const t=Math.max(1,...e.map(s=>s.length)),i=Math.min(n,4);return s=>{const a=1100+(s%i-(i-1)/2)*410;if(n<=4)return{cx:a,names:650,sigil:330,size:190,pitch:Math.max(28,Math.min(52,380/t))};const o=t<=4;return s<4?{cx:a,names:o?420:300,sigil:o?210:130,size:o?140:110,pitch:Math.max(26,Math.min(44,(o?140:250)/t))}:{cx:a,names:o?780:740,sigil:o?570:575,size:o?140:110,pitch:Math.max(26,Math.min(44,280/t))}}}const Nm=(n,e,t)=>{const i=n*Math.PI*2+e*Math.PI*6;return{x:1030+Math.cos(i)*(t>4?760:700),y:540+Math.sin(i)*230-Math.sin(e*Math.PI)*30}};function Pm(n,e,t,i){U.useEffect(()=>{if(!t||!t.length||!i)return;const{people:s,order:a,N:o}=fc(t),c=t.length,l=Au(c,t),u=s.map(f=>{const p=l(f.gi);return{x:p.cx,y:p.names+f.j*p.pitch}}),d=()=>{const f=n()+(i==="done"||i==="back"?20:0),p=o*Rr+Cr,m=Math.max(0,Math.min(1,(f-yl)/(ci+p-yl))),x=i==="intro"?0:Math.max(0,Math.min(1,(f-ci)/p));e.current.forEach((M,g)=>{if(!M)return;const h=Math.max(0,Math.min(1,(x*p-a[g]*Rr)/Cr)),_=h*h*(3-2*h),y=Nm(a[g]/o,m,c),b=u[g];M.style.transform=`translate(${y.x+(b.x-y.x)*_-b.x}px, ${y.y+(b.y-y.y)*_-b.y}px) scale(${.82+.18*_})`,M.style.opacity=String(i==="back"?0:Math.min(1,m*14)),M.classList.toggle("landed",_>.98)})};return rt.ticker.add(d),d(),()=>rt.ticker.remove(d)},[t,i])}function Lm({groups:n,pills:e}){const{people:t}=fc(n),i=n.length,s=Au(i,n),a=t.length;return r.jsxs("div",{className:`rz3 rz-B${i>4?" k8":""}`,children:[r.jsxs("div",{className:"rz-head",children:[r.jsx("b",{children:"Составы команд"}),r.jsxs("span",{children:[i," · ",a," чел."]})]}),n.map((o,c)=>{const l=s(c),u=Cn(Ar(c));return r.jsxs("div",{className:"rz-grp","data-g":c,style:{left:l.cx-190,top:l.sigil,width:380},children:[r.jsx("div",{className:"rz-sg b-sg",style:{height:l.size},children:r.jsx(Tu,{hue:u,id:`sg${c}`})}),r.jsxs("div",{className:"rz-gn",style:{color:$i(u)},children:["Команда ",c+1]})]},c)}),t.map((o,c)=>{const l=s(o.gi);return r.jsx("span",{ref:u=>{u&&(e.current[c]=u)},className:"rz-n",style:{left:l.cx-115,top:l.names+o.j*l.pitch-20,opacity:0,"--tc":$i(Cn(Ar(o.gi)))},children:o.name},c)})]})}function Im(n,e,t,i,s,a){const{groups:o,order:c,people:l,N:u}=fc(t);if(i==="back"){n.fromTo(e(s),{opacity:0},{opacity:1,duration:1.2,stagger:.05},.5).fromTo(e(".rz-veil"),{opacity:1},{opacity:0,duration:1.2,ease:"power2.inOut"},.3).fromTo(e(".rz-head, .rz-grp"),{opacity:1},{opacity:0,duration:.8,stagger:.04},.2);return}if(i==="done"){n.set(e(s),{opacity:0},0).set(e(".rz-veil, .rz-head, .rz-grp"),{opacity:1},0).fromTo(e(".rz-grp .rz-gn"),{opacity:.35,scale:.92},{opacity:1,scale:1,duration:.7,stagger:.12,ease:"back.out(2)"},.3).fromTo(e(".rz-grp .rz-sg"),{filter:"brightness(1.9)"},{filter:"brightness(1)",duration:1.2,stagger:.12},.3).to({},{duration:2.4},0);return}if(n.to(e(s),{opacity:0,duration:.8},.1).fromTo(e(".rz-veil"),{opacity:0},{opacity:1,duration:.8},.1).fromTo(e(".rz-head"),{opacity:0,y:14},{opacity:1,y:0,duration:.6},.5),i==="intro"){n.to({},{duration:4.6},0);return}n.fromTo(e(".rz-grp"),{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.1},ci-1),o.forEach((d,f)=>{const p=Math.max(...d.map((m,x)=>c[l.findIndex(M=>M.gi===f&&M.j===x)]))*Rr+Cr;n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-sg`),{filter:"brightness(1)"},{filter:"brightness(1.9)",duration:.4,yoyo:!0,repeat:1},ci+p),a==null||a(ci+p,f),n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-gn`),{scale:.9},{scale:1,duration:.5,ease:"back.out(2)"},ci+p)}),n.to({},{duration:ci+u*Rr+Cr+.8},.1)}const pc=n=>`.b-team[data-id="${CSS.escape(n)}"]`;function Dm(n,e,t,i=0){n.fromTo(e(".b-bg"),{opacity:0},{opacity:1,duration:1},i).fromTo(e(".b-moon"),{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.4,ease:"power2.out",transformOrigin:"0px 0px"},i+.2).fromTo(e(".b-ringg"),{opacity:0},{opacity:1,duration:1},i+.5).fromTo(e(".b-rb"),{opacity:0,scale:0},{opacity:s=>{var a;return(a=e(".b-rb")[s])!=null&&a.classList.contains("on")?1:.28},scale:1,duration:.4,stagger:{each:.045,from:"start"},ease:"back.out(3)",transformOrigin:"0px 0px"},i+.8).fromTo(e(".b-swag, .b-cordL"),{opacity:0},{opacity:1,duration:.8},i+1).fromTo(e(".b-letter"),{opacity:0,y:-50},{opacity:1,y:0,duration:.7,stagger:.07,ease:"back.out(1.6)"},i+1.2).fromTo(e(".b-letter-glow"),{opacity:.2},{opacity:1,duration:1,stagger:.05},i+1.9).fromTo(e(".b-stand"),{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power2.out"},i+.9),t.wait&&n.fromTo(e(".b-wait"),{opacity:0,y:10},{opacity:1,y:0,duration:.8},i+2.2),t.settled&&n.fromTo(e(".b-team:not(.fresh)"),{opacity:0},{opacity:1,duration:1.2,stagger:.06},i+.9)}function Fm(n,e,t,i,s){const a=pc(t),o=hc(i);n.set(e(a),{visibility:"visible"},s).fromTo(e(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},s).fromTo(e(".b-rb"),{scale:1},{scale:1.9,duration:.25,yoyo:!0,repeat:1,stagger:.012,transformOrigin:"0px 0px"},s).fromTo(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{strokeDashoffset:.08,opacity:1},{strokeDashoffset:-1,duration:.85,ease:"power1.inOut"},s+.15).to(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{opacity:0,duration:.2},s+.85).fromTo(e(`${a} .cordg`),{scaleY:0},{scaleY:1,duration:.45,ease:"power2.out",transformOrigin:"0px 0px"},s+.9).fromTo(e(`${a} .lbody`),{scale:.18,opacity:0,y:-10},{scale:1,opacity:1,y:0,duration:.8,ease:"back.out(1.7)",transformOrigin:"0px 0px"},s+1.2).fromTo(e(`${a} .ribs`),{scaleX:.2},{scaleX:1,duration:.7,ease:"power2.out",transformOrigin:"0px 0px"},s+1.3).fromTo(e(`${a} .glow`),{opacity:0},{opacity:1,duration:.9},s+1.4).fromTo(e(`${a} .b-lan`),{rotation:-5},{rotation:0,duration:1.6,ease:"elastic.out(1,0.35)",transformOrigin:"50% 0%"},s+1.7).fromTo(e(`${a} .nm`),{clipPath:"inset(0 100% 0 0)",opacity:0},{clipPath:"inset(0 0% 0 0)",opacity:1,duration:.8,ease:"power1.inOut"},s+1.8).to(e(".b-rb"),{opacity:c=>c<o?1:.28,duration:.5},s+.3)}function ra(n,e,t,i){const s=pc(t);n.to(e(`${s} .glow`),{opacity:.08,duration:1},i).to(e(`${s} .lbody`),{filter:"saturate(.2) brightness(.45)",y:10,duration:1.2},i).to(e(`${s} .nm`),{opacity:.38,duration:1},i)}function Um(n,e,t,i){const s=pc(t);n.to(e(`${s} .glow`),{opacity:1,duration:.8},i).to(e(`${s} .lbody`),{filter:"none",y:0,duration:.9},i).to(e(`${s} .nm`),{opacity:1,duration:.8},i)}function aa(n,e,t){n.fromTo(e(".b-stand"),{"--lit":.3},{"--lit":1,duration:1.1},t).fromTo(e(".b-aura"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:1.2,transformOrigin:"50% 50%"},t)}function Om(n,e,t){n.to(e(".b-stand"),{"--lit":.3,duration:.8},t).to(e(".b-aura"),{opacity:0,duration:.8},t)}function Bm(n,e,t,i){n.to(e(".b-rb"),{opacity:s=>s<hc(t)?1:.28,duration:.6},i)}function km(n,e,t,i=0){n.to(e(".b-team .nm"),{opacity:0,duration:.7},i+1).to(e(".b-team"),{x:s=>{var a;return(st.x-(((a=t[s])==null?void 0:a.x)??st.x))*.9},y:s=>{var a;return(st.y-(((a=t[s])==null?void 0:a.y)??st.y))*.9},scale:.15,opacity:0,duration:1.5,stagger:.06,ease:"power2.in",transformOrigin:"0px 0px"},i+1.1).to(e(".b-stand, .b-wait"),{opacity:0,y:40,duration:.9},i+1.6).to(e(".b-bulb, .b-ropes, .b-stones"),{opacity:0,duration:1},i+2.2).to(e(".b-logo"),{opacity:0,y:-80,duration:1,ease:"power2.in"},i+2.4).to(e(".b-rb"),{opacity:0,duration:.8,stagger:.02},i+2.5).to(e(".b-moon"),{scale:1.5,y:-130,opacity:0,duration:1.8,ease:"power2.in",transformOrigin:"0px 0px"},i+3).to(e(".b-ringg"),{y:100,opacity:0,duration:1.6,ease:"power2.in"},i+3.4).to(e(".b-grade"),{opacity:0,duration:1.4},i+3.6)}function jm({value:n,ink:e="#0d1a15"}){return r.jsx("div",{className:"fo-qr",children:r.jsx(Es,{value:n,quiet:!0,ink:e,title:"QR для подключения"})})}const zm=".b-team, .b-wait";function Gm({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:a,onGroupsClose:o,leaving:c,onLeft:l}){const u=U.useRef(null),d=U.useMemo(()=>n.map(C=>({id:C.id,name:C.name,hue:Cn(C.color),alive:C.alive})),[n]),f=U.useMemo(()=>Sm(d.length),[d.length]),p=U.useMemo(()=>rt.utils.selector(u),[]),m=U.useRef(new Set(d.map(C=>C.id))),[,x]=U.useState(0),M=new Set(d.filter(C=>!m.current.has(C.id)).map(C=>C.id)),g=U.useRef(new Map(d.map(C=>[C.id,C.alive]))),h=U.useRef(new Set),_=U.useRef(hc(d.length)),y=i.map(C=>C.join(",")).join("|"),b=i.length>0&&s,[E,S]=U.useState(i.length?s?"done":"back":void 0),T=U.useRef(null),w=U.useRef([]);Pm(()=>{var C;return((C=T.current)==null?void 0:C.time())??0},w,i.length?i:null,E),U.useLayoutEffect(()=>{const C=rt.timeline();return Dm(C,p,{settled:!i.length,wait:d.length===0&&!i.length}),d.filter(D=>!D.alive).forEach(D=>{const O=rt.timeline();ra(O,p,D.id,0),O.progress(1)}),()=>{C.kill()}},[]),U.useLayoutEffect(()=>{const C=d.filter(O=>!m.current.has(O.id)&&!h.current.has(O.id));C.forEach((O,j)=>{h.current.add(O.id);const q=rt.timeline({onComplete:()=>{m.current.add(O.id),h.current.delete(O.id),x($=>$+1)}});Fm(q,p,O.id,d.length,j*.35),O.alive||ra(q,p,O.id,2.6+j*.35)}),d.forEach(O=>{const j=g.current.get(O.id);if(j!==void 0&&j!==O.alive&&m.current.has(O.id)){const q=rt.timeline();O.alive?Um(q,p,O.id,0):ra(q,p,O.id,0)}g.current.set(O.id,O.alive)}),!C.length&&d.length!==m.current.size&&Bm(rt.timeline(),p,d.length,0);const D=new Set(d.map(O=>O.id));m.current.forEach(O=>{D.has(O)||m.current.delete(O)})},[d.map(C=>`${C.id}:${C.alive}`).join("|")]);const A=U.useRef(b),I=U.useRef(y),P=U.useRef(!0);return U.useLayoutEffect(()=>{if(!i.length){S(void 0),A.current=!1,I.current=y,P.current=!1;return}const C=I.current!==y,D=A.current;I.current=y,A.current=b;const O=j=>{var te;(te=T.current)==null||te.kill();const q=rt.timeline();Im(q,p,i,j,zm,oe=>{q.fromTo(p(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},oe)}),T.current=q,S(j);const $=rt.timeline();j==="back"?aa($,p,.2):aa($,p,0)};if(P.current){P.current=!1,O(b?"done":"back");return}b&&(C||!D)?O(C?"run":"done"):!b&&D&&O("back")},[y,b]),U.useEffect(()=>{i.length?aa(rt.timeline(),p,0):Om(rt.timeline(),p,0)},[i.length]),U.useEffect(()=>{if(!b)return;const C=D=>{D.key==="Escape"&&o()};return addEventListener("keydown",C),()=>removeEventListener("keydown",C)},[b,o]),U.useLayoutEffect(()=>{if(!c)return;const C=f.slots.map((O,j)=>({id:d[j].id,x:O.x,y:O.ay})),D=rt.timeline({onComplete:()=>l==null?void 0:l()});return km(D,p,C,0),()=>{D.kill()}},[c]),r.jsxs(Rm,{teams:d,layout:f,fresh:M,qr:t?null:r.jsx(jm,{value:e}),qrLit:i.length>0,litN:_.current,wait:d.length===0&&!t&&!i.length,rootRef:u,children:[i.length>0&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"rz-veil",onClick:b?o:void 0,style:{pointerEvents:b?"auto":"none"}}),r.jsx(Lm,{groups:i,pills:w})]}),i.length>0&&!b&&r.jsx("button",{type:"button",className:"lb3-grp-btn",onClick:a,children:"СОСТАВЫ КОМАНД"})]})}function Ru({rects:n,srcs:e,fs:t,panel:i}){const s=U.useRef(null);return U.useEffect(()=>{const a=s.current.getContext("2d"),o=bf({rects:n,srcs:e,panel:i},40),c=()=>{a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,1920,1080),o(a,t)};return rt.ticker.add(c),()=>rt.ticker.remove(c)},[n,e,t,i]),r.jsx("canvas",{ref:s,className:"s4-cv",width:1920,height:1080,"aria-hidden":!0})}function _r(n,e,t,i,s){const a=Math.min(i/n.w,s/n.h),o=Math.round(n.w*a),c=Math.round(n.h*a);return{x:Math.round(e-o/2),y:t,w:o,h:c}}const Hm=n=>n<60?`~${n} мин`:`~${Math.floor(n/60)} ч ${n%60?`${n%60} мин`:""}`.trim();function Vm(n){var u;const e=n.slide,t=(e.body??"").split(`
`).map(d=>d.trim()).filter(Boolean),i=e.images??[],s=e.show_rounds&&n.rounds.length?n.rounds.map((d,f)=>({n:f+1,name:d.name,count:d.count})):null,a=e.show_stats&&n.stats?n.stats:null,o=a?[[a.roundsCount,"раундов"],[a.questionsCount,"вопросов"],...a.hasMiniGame?[[1,"мини-игра"]]:[],...a.musicTracks>0?[[a.musicTracks,"треков"]]:[],[Hm(a.totalMinutes),"на игру"]]:null;if(i.length>1||i.length===1&&(s||o||t.length===0))return null;const c=i.length===1&&n.image?{src:n.image.src,w:n.image.w,h:n.image.h}:null;if(i.length===1&&!c)return null;const l=t.length===0?"rstats":c?"rimg":t.length>5?"dense":"rules";return{title:(e.title??"").trim()||"ПРАВИЛА",lines:t,rounds:s,stats:o,note:((u=e.note)==null?void 0:u.trim())||null,photo:c,layout:l}}function Cu(n,e){const t=n<=8;let i=t?84:66,s=t?9:5;const a=t?200:168;if(n>12){const m=(1060-a)/n;s=m>=44?4:3,i=Math.floor(m-s)}const o=t?790:760,c=t?76:58,l=t?60:46,u=1150-o,d=e>0?Math.min(c,Math.floor(u/e)):c,f=Math.max(14,Math.min(l,d-Math.max(6,Math.round(d*.2)),i-8)),p=n>12||d<c||f<l;return{big:t,rh:i,gap:s,y0:a,brLeft:o,step:d,berry:f,custom:p,nameFs:i>=60?27:Math.max(14,Math.floor(i*.6)),medFs:Math.min(30,Math.round(i*.43)),totFs:Math.min(44,Math.round(i*.78)),berryFs:Math.min(t?32:26,Math.round(f*.56)),colFs:Math.min(24,Math.max(13,Math.round(f*.55)))}}function Wm(n,e,t){let i=n.filter(s=>s<=e).length;return t.forEach(s=>s.forEach((a,o)=>{a!==0&&o+1>i&&(i=o+1)})),Math.min(i,n.length)}function mc(n,e,t,i,s){const a=s?new Map(s.order.map((o,c)=>[o,c])):null;return n.map((o,c)=>{const l=e.get(o.team.id)??[],u=a==null?void 0:a.get(o.team.id);return{id:o.team.id,name:o.team.name,color:i(o.team.color),place:o.place,sum:o.total,scores:t.map(d=>l[d]??0),...s?{delta:u==null?0:u-c,prevIdx:u}:{}}})}function $m(n,e,t){return[...new Set(n.map(s=>s.place))].filter(s=>s<=3).sort((s,a)=>s-a).map(s=>{var o;const a=n.filter(c=>c.place===s);return{k:s-1,place:s,sum:((o=a[0])==null?void 0:o.total)??0,names:a.map(c=>({name:c.team.name,color:e(c.team.color),hue:t(c.team.color)}))}})}function Xm(n){if(n<=0)return[];const e=Math.ceil(n/6),t=Math.ceil(n/e),i=Math.min(280,Math.floor((1800-(t-1)*20)/t)),s=i+20,a=e===1?0:e===2?380:270,o=e===1?400:e===2?240:200;return Array.from({length:n},(c,l)=>{const u=Math.floor(l/t),d=l%t,f=Math.min(t,n-u*t);return{x:(n===6?60:Math.round((1920-(f*s-20))/2))+d*s,y:o+u*a,w:i}})}function qm(n,e){return!n||!e||n===e?null:e==="finale"?"bloom":n==="lobby"&&(e==="info"||e==="intro"||e==="round_intro")?"vine":n==="info"&&e==="round_intro"?"wind":n==="round_intro"&&e==="question"?"fly":e==="scoreboard"?"petal":n==="scoreboard"&&e==="break"?"mist":null}const Nu=n=>`${String(Math.floor(Math.max(0,n)/60)).padStart(2,"0")}:${String(Math.max(0,n)%60).padStart(2,"0")}`,oa=n=>n%10===1&&n%100!==11?"балл":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"балла":"баллов";function Ym(n){if(n<=0)return{cols:1,rowH:84,fz:32};const e=n<=7?1:n<=16?2:3,t=Math.ceil(n/e),i=Math.min(84,Math.floor((800-(t-1)*10)/t));return{cols:e,rowH:i,fz:Math.min(32,Math.max(15,Math.round(i*.42)))}}function Km(n){switch(n){case"crossword":return"crossword";case"jeopardy":return"jeopardy";case"melody":return"melody";case"anagram":return"anagram";case"sprint":return"sprint";case"blitz":return"blitz";case"four_pics":return"reveal";default:return"standard"}}const Zm=n=>Math.min(112,Math.floor(1500/Math.max(1,...n.map(e=>e.length)))),Jm=n=>Math.max(0,...n.map(e=>e.length))>24;function Qm(n,e=20){if(!Jm(n))return n;const t=[];for(const i of n){let s="";for(const a of i.split(/\s+/).filter(Boolean))s&&(s+" "+a).length>e?(t.push(s),s=a):s=s?s+" "+a:a;s&&t.push(s)}return t}const e0="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function t0({v:n,onReady:e}){const t=n.lines,i=n.layout==="dense",s=n.layout==="rimg"&&!!n.photo,a=n.stats,o=U.useMemo(()=>({grow:[0],reveal:[0],bloom:[0],pulse:0}),[]),c=n.photo,l=U.useMemo(()=>c?[_r(c,1560,250,560,600)]:[],[c]),u=t.length>7?29:t.length>5?34:40,d=JSON.stringify(n),f=Ns(),{root:p}=Qd(e,(g,h)=>{g.fromTo(h(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(h(".ru-vine"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.6,ease:"power2.inOut"},.2).fromTo(h(".ru-pl"),{opacity:0,x:-24,clipPath:"inset(0 100% 0 0 round 40px)"},{opacity:1,x:0,clipPath:"inset(0 0% 0 0 round 40px)",duration:.6,stagger:i?.3:.45,ease:"power2.out"},.9);const _=.9+t.length*(i?.3:.45);g.fromTo(h(".ru-rd"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.1},.9).fromTo(h(".ru-st"),{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,stagger:.12,ease:"back.out(2)"},1.6).fromTo(h(".ru-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},_),s&&g.fromTo(o.grow,{0:0},{0:1,duration:1.1,ease:"power2.inOut"},.4).fromTo(o.reveal,{0:0},{0:1,duration:.95,ease:"power2.inOut"},1.4).fromTo(o,{pulse:0},{pulse:1.15,duration:1.1},.4)},null,[d,o]),m=[{x:60,y:30,w:1160,h:980},{x:1250,y:180,w:620,h:780}],x=t.length===0,M=s?!1:!!n.rounds;return U.useLayoutEffect(()=>{const g=p.current;if(!g)return;const h=T=>g.querySelector(T),_=h(".ru-note"),y=_?_.offsetTop-12:1060,b=h(".ru-title");if(b){b.style.fontSize=x?"170px":"";const T=h(".ru-right"),w=x&&T&&T.offsetHeight>0?T.offsetLeft:1880;let A=parseFloat(getComputedStyle(b).fontSize)||120;for(;b.offsetLeft+b.offsetWidth>w&&A>48;)A-=4,b.style.fontSize=`${A}px`}const E=h(".ru-list");if(E){E.style.setProperty("--fz",`${u}px`);let T=u;for(;E.offsetTop+E.offsetHeight>y&&T>18;)T-=1,E.style.setProperty("--fz",`${T}px`)}const S=h(".ru-right");if(S){S.style.transform="";const T=S.offsetHeight,w=y-S.offsetTop;T>w&&T>0&&(S.style.transformOrigin="0 0",S.style.transform=`scale(${Math.max(.4,w/T).toFixed(3)})`)}},[d,u,f,x,p]),r.jsxs(_n,{rects:m,n:null,rootRef:p,cls:`s5 ru ru-${n.layout}`,children:[r.jsx("h1",{className:"ru-title",style:x?{fontSize:170,top:330}:void 0,children:n.title.split("").map((g,h)=>r.jsx("span",{className:"ch",children:g===" "?" ":g},h))}),!x&&r.jsx("svg",{className:"ru-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:r.jsx("path",{className:"ru-vine",d:"M 66 190 C 40 330 96 450 60 620 S 96 880 70 1010"})}),!x&&r.jsx("ol",{className:"ru-list",style:{"--fz":`${u}px`},children:t.map((g,h)=>r.jsxs("li",{className:"ru-pl",children:[r.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:e0})}),r.jsx("span",{className:"idx",children:String(h+1).padStart(2,"0")}),r.jsx("span",{className:"t",children:g})]},h))}),r.jsxs("div",{className:`ru-right${s?" img":""}`,children:[M&&n.rounds&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"ru-h",children:"Раунды вечера"}),r.jsx("ul",{className:"ru-rounds",children:n.rounds.map((g,h)=>r.jsxs("li",{className:"ru-rd",children:[r.jsx("b",{children:g.n}),r.jsx("span",{children:g.name}),g.count>0&&r.jsxs("em",{children:[g.count," вопр."]})]},h))})]}),a&&r.jsx("div",{className:"ru-stats",children:a.map(([g,h],_)=>r.jsxs("div",{className:"ru-st",children:[r.jsx("b",{className:String(g).length>5?"sm":"",children:g}),r.jsx("span",{children:h})]},_))})]}),s&&c&&r.jsxs(r.Fragment,{children:[r.jsx(Ru,{rects:l,srcs:[c.src],fs:o}),c.caption&&r.jsx("div",{className:"ru-cap",style:{left:l[0].x,width:l[0].w,top:l[0].y+l[0].h+28},children:c.caption})]}),n.note&&r.jsx("div",{className:"ru-note",children:n.note})]})}const n0={crossword:"#ffd98a",standard:"#7ff2d8",jeopardy:"#c9b6ff",melody:"#8fc8ff",anagram:"#ffc27a"},i0={sprint:{cls:"spA",emblem:Ef},blitz:{cls:"bz bzC",mood:"calm",emblem:Sf},reveal:{cls:"rv rvA",emblem:wf}};function s0({id:n}){if(n==="crossword")return r.jsxs("svg",{className:"em em-cw",viewBox:"0 0 290 270",width:"270","aria-hidden":!0,children:[r.jsx("path",{className:"vn vh",d:"M 4 184 L 284 184"}),r.jsx("path",{className:"vn vv",d:"M 90 14 L 90 262"}),[..."РОМАН"].map((c,l)=>r.jsxs("g",{className:"ce r",transform:`translate(${14+l*50} 162)`,children:[r.jsx("rect",{width:44,height:44,rx:"6"}),r.jsx("text",{x:44/2,y:44/2+1,children:c})]},"r"+l)),[..."ГЕРОЙ"].map((c,l)=>l===3?null:r.jsxs("g",{className:"ce c",transform:`translate(64 ${12+l*50})`,children:[r.jsx("rect",{width:44,height:44,rx:"6"}),r.jsx("text",{x:44/2,y:44/2+1,children:c})]},"c"+l))]});if(n==="standard")return r.jsx("svg",{className:"em em-q",viewBox:"0 40 220 220",width:"180","aria-hidden":!0,children:r.jsx("g",{transform:"translate(110 222)",children:r.jsxs("g",{className:"qb",children:[Array.from({length:8},(i,s)=>r.jsx("g",{transform:`rotate(${s*45})`,children:r.jsx("ellipse",{cx:"0",cy:"-22",rx:"9",ry:"20"})},s)),r.jsx("circle",{r:"8"})]})})});if(n==="jeopardy")return r.jsx("svg",{className:"em em-jp",viewBox:"0 0 260 260",width:"240","aria-hidden":!0,children:r.jsxs("g",{transform:"translate(130 130)",children:[[["100",-45],["200",45],["300",135],["400",225]].map(([i,s],a)=>r.jsx("g",{transform:`rotate(${s})`,children:r.jsxs("g",{className:"jpt","data-i":a,children:[r.jsx("path",{d:"M 0 -26 C -34 -50 -38 -98 0 -112 C 38 -98 34 -50 0 -26 Z"}),r.jsx("g",{transform:"translate(0 -72)",children:r.jsx("text",{textAnchor:"middle",dominantBaseline:"middle",style:{transform:`rotate(${-s}deg)`},children:i})})]})},a)),r.jsx("circle",{r:"24",className:"jpc"})]})});if(n==="melody")return r.jsxs("svg",{className:"em em-ml",viewBox:"0 0 290 240",width:"270","aria-hidden":!0,children:[r.jsx("path",{className:"ms",d:"M 14 44 C 90 6 200 6 276 46"}),[60,145,230].map((i,s)=>r.jsx("g",{transform:`translate(${i} ${30+(s===1?-4:6)})`,children:r.jsxs("g",{className:"bell","data-i":s,children:[r.jsx("path",{className:"bs",d:"M 0 0 L 0 26"}),r.jsx("path",{className:"bc",d:"M -34 96 C -30 60 -18 34 0 30 C 18 34 30 60 34 96 C 20 90 -20 90 -34 96 Z"}),r.jsx("circle",{className:"bk",cy:"102",r:"7"})]})},s)),[[40,150],[250,120],[150,180]].map(([i,s],a)=>r.jsx("text",{className:"nt",x:i,y:s,"data-i":a,children:"♪"},a))]});const e="ЛЕТО",t=[2,0,3,1];return r.jsxs("svg",{className:"em em-an",viewBox:"0 0 270 230",width:"250","aria-hidden":!0,children:[[...e].map((i,s)=>r.jsx("path",{className:"cup",d:`M ${16+s*62} 168 C ${16+s*62+4} 196 ${16+s*62+22} 206 ${16+s*62+28} 206 C ${16+s*62+36} 206 ${16+s*62+52} 196 ${16+s*62+56} 168 C ${16+s*62+40} 178 ${16+s*62+16} 178 ${16+s*62} 168 Z`},s)),[...e].map((i,s)=>r.jsx("g",{transform:`translate(${44+s*62} 120)`,children:r.jsxs("g",{className:"sd","data-o":t[s],"data-i":s,children:[r.jsx("circle",{r:"25"}),r.jsx("text",{y:"2",children:i})]})},s))]})}function r0(n,e,t){Af(n,e);const i=.9;t==="crossword"&&n.fromTo(e(".em .vn"),{strokeDashoffset:300,opacity:1},{strokeDashoffset:0,duration:.9,stagger:.25,ease:"power2.out"},i).fromTo(e(".em .ce.r"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.3).fromTo(e(".em .ce.c"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.9),t==="standard"&&n.fromTo(e(".em .qb"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},i+.2),t==="jeopardy"&&n.fromTo(e(".em .jpt"),{scale:0,opacity:0},{scale:1,opacity:1,svgOrigin:"0 0",duration:.5,stagger:.18,ease:"back.out(2)"},i).to(e('.em .jpt[data-i="1"]'),{y:-22,duration:.6,ease:"sine.inOut",yoyo:!0,repeat:1},i+1.2),t==="melody"&&n.fromTo(e(".em .bell"),{rotation:-26,opacity:0},{rotation:0,opacity:1,svgOrigin:"0 0",duration:1.2,stagger:.25,ease:"elastic.out(1,0.35)"},i).fromTo(e(".em .nt"),{opacity:0,y:14},{opacity:1,y:-16,duration:.7,stagger:.2},i+.8),t==="anagram"&&n.fromTo(e(".em .sd"),{y:-150,opacity:0},{y:0,opacity:1,duration:.7,stagger:.16,ease:"bounce.out"},i).fromTo(e(".em .cup"),{opacity:0},{opacity:1,duration:.4,stagger:.1},i-.2)}function a0({kind:n,intro:e,onReady:t}){const i=i0[n],s=Qm(e.titleLines),a=Zm(s),o=`${n}|${JSON.stringify(e)}`,c=Ns(),{root:l}=Qd(t,(d,f)=>r0(d,f,n),null,[o]);U.useLayoutEffect(()=>{const d=l.current;if(!d)return;const f=d.querySelector(".s1-intro-main"),p=d.querySelector(".s1-intro-title"),m=d.querySelector(".s1-intro-rules");m&&Qc([...m.querySelectorAll(".t")],()=>m.offsetTop+m.offsetHeight<=1050,22);const x=m?m.offsetLeft:1880,M=()=>Math.max(0,...[...(p==null?void 0:p.querySelectorAll(".ln"))??[]].map(g=>[...g.children].reduce((h,_)=>h+_.offsetWidth,0)));f&&p&&Qc([p],()=>{const g=f.offsetLeft+f.clientWidth/2,h=i?Math.min(M(),f.clientWidth):M();return g+h/2<=x&&g-h/2>=20&&f.offsetTop+f.offsetHeight<=1050},40)},[o,c,l,i]);const u=r.jsx(Tf,{intro:s===e.titleLines?e:{...e,titleLines:s},emblem:i?i.emblem:r.jsx(s0,{id:n})});return i?r.jsx(_n,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:i.cls,moodOverride:i.mood,children:u}):r.jsx(_n,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:`rv ri ri-${n}`,children:r.jsx("div",{style:{"--acc":n0[n],"--tfs":`${a}px`},children:u})})}const o0="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",c0=["","gold","silver","bronze"];function l0({v:n,rootRef:e,reveal:t}){const{rows:i,flip:s,cols:a}=n,o=i.length,c=a.length,l=Cu(o,c),{big:u,rh:d,gap:f,y0:p,custom:m}=l,x=Array.from({length:c},(S,T)=>Math.max(0,...i.map(w=>w.scores[T]??0))),M=t!==void 0,g=S=>!M||S>=o-t,h=Ns(),_=i.map(S=>{var T;return S.name+(((T=S.secret)==null?void 0:T.delta)??"")}).join("|");U.useLayoutEffect(()=>{const S=e.current;S&&S.querySelectorAll(".bd-nm").forEach(T=>{T.style.fontSize=m?`${l.nameFs}px`:"";let w=parseFloat(getComputedStyle(T).fontSize)||27;for(;T.offsetHeight>d-4&&w>12;)w-=1,T.style.fontSize=`${w}px`})},[_,d,m,l.nameFs,h,e]);const y=[{x:200,y:20,w:1520,h:1040}],b=i.map((S,T)=>T>0&&S.place>0&&i[T-1].place===S.place?T:-1).filter(S=>S>=0),E=S=>m?S:void 0;return r.jsxs(_n,{rects:y,n:null,rootRef:e,cls:`s5 bd bd-${n.kind}${u?" big":""}${M?" bd-game":""}${M&&t>=o?" all-in":""}`,children:[r.jsxs("div",{className:"bd-title",children:[r.jsx("b",{children:n.title}),r.jsx("span",{children:n.sub})]}),r.jsxs("div",{className:"bd-colh",style:{top:p-40},children:[a.map((S,T)=>r.jsx("i",{className:T===c-1&&s?"last":"",style:{left:m?l.brLeft+T*l.step:(u?790:760)+T*(u?76:58),width:m?l.berry:u?60:46,...m?{fontSize:l.colFs}:{}},children:S},T)),r.jsx("em",{children:"Σ"})]}),i.map((S,T)=>{var A,I;const w=S.delta??0;return r.jsxs("div",{className:`bd-row${S.place>0&&S.place<=3?" pod p"+S.place:""}${M&&g(T)?" is-in":""}`,"data-i":T,style:{top:p+T*(d+f),height:d,...m?{"--rh":`${d}px`}:{}},children:[r.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:o0})}),r.jsx("span",{className:`bd-med ${c0[S.place]??""}`,style:E({fontSize:l.medFs}),children:S.place||"·"}),r.jsx("span",{className:"bd-chip",style:w===0?{visibility:"hidden",...E({fontSize:Math.min(22,Math.round(d*.55))})}:E({fontSize:Math.min(22,Math.round(d*.55))}),children:w>0?`▲ ${w}`:`▼ ${-w}`}),r.jsxs("span",{className:"bd-nm",style:{color:S.color},children:[S.name,((A=S.secret)==null?void 0:A.delta)&&" · "+S.secret.delta]}),r.jsx("span",{className:"bd-brs",style:E({left:l.brLeft,gap:l.step-l.berry}),children:Array.from({length:c},(P,C)=>{const D=S.scores[C]??0;return r.jsx("i",{className:`bd-bry${D===x[C]&&x[C]>0?" best":""}${D===0?" z":""}${s&&C===c-1?" last":""}`,style:E({width:l.berry,height:l.berry,fontSize:l.berryFs}),children:D},C)})}),r.jsx("span",{className:"bd-tot",style:E({fontSize:l.totFs}),children:s?r.jsxs(r.Fragment,{children:[r.jsx("b",{className:"a",children:S.prevSum??S.sum}),r.jsx("b",{className:"b",children:S.sum})]}):r.jsx("b",{children:(I=S.secret)!=null&&I.hidden?"?":S.sum})})]},S.id)}),b.map(S=>r.jsxs("svg",{className:`bd-knot${M&&g(S-1)?" is-in":""}`,style:{top:p+S*(d+f)-f-12,...m?{width:Math.min(70,d+4)}:{}},viewBox:"0 0 60 30","aria-hidden":!0,children:[r.jsx("path",{d:"M 6 4 C 20 4 18 26 30 26 C 42 26 40 4 54 4"}),r.jsx("circle",{cx:"30",cy:"15",r:"6"})]},S))]})}function as({hue:n,o:e=1}){const t=`hsl(${n} 55% 74%)`,i=`hsl(${n} 40% 28%)`;return r.jsxs("svg",{className:"lb-fl",viewBox:"-90 -82 180 250","aria-hidden":!0,children:[r.jsx("path",{className:"stem",d:"M 0 56 C -10 100 10 130 0 164"}),r.jsx("path",{className:"lf",d:"M 0 112 C -30 100 -50 112 -56 126 C -34 130 -14 126 0 112 Z"}),r.jsx("path",{className:"lf",d:"M 0 128 C 30 114 50 124 58 138 C 34 144 14 140 0 128 Z"}),r.jsx("g",{transform:"translate(0 0)",children:r.jsxs("g",{className:"bl",style:{transform:`scale(${e})`},children:[Array.from({length:8},(s,a)=>r.jsx("g",{transform:`rotate(${a*45})`,children:r.jsx("ellipse",{cx:"0",cy:"-36",rx:"19",ry:"38",style:{fill:t,stroke:i}})},a)),r.jsx("circle",{r:"17",className:"ct"})]})})]})}const ks=n=>Math.sin(n*91.7+13.1)*43758.5453%1,d0=[32,352,205,150,270,12,185,48,320,95,228,0],bl=(n,e)=>n.length?n[e%n.length]:d0[e%12];function u0(n,e,t,i){const s=t.state;s==="last"&&n.fromTo(e(".fl-lab, .fl-q"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6,stagger:.15},.2).fromTo(e(".fl-ans .l"),{opacity:0,scale:.25,y:40},{opacity:1,scale:1,y:0,duration:.55,stagger:.13,ease:"back.out(2)"},1.1).fromTo(e(".fl-vine"),{strokeDashoffset:1200},{strokeDashoffset:0,duration:1.6,ease:"power1.inOut"},2).fromTo(e(".fl-dawn"),{opacity:0},{opacity:1,duration:2.4,ease:"power1.in"},2.4).fromTo(e(".fl-go"),{opacity:0,x:-20},{opacity:1,x:0,duration:.6},3.4),s==="antic"&&(n.fromTo(e(".fl-bud"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.6,stagger:.07,ease:"back.out(1.6)"},.2).fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.6).fromTo(e(".fl-orb"),{x:0,y:0,opacity:0},{opacity:1,x:a=>0*a,duration:.01},.8),e(".fl-orb").forEach((a,o)=>{const c=o/30*Math.PI*2,l=520+o%5*60;n.fromTo(a,{x:Math.cos(c)*l,y:Math.sin(c)*l*.5},{x:0,y:0,duration:2.6,ease:"power2.in"},1+o%10*.08)}),n.fromTo(e(".fl-pod"),{scale:.7},{scale:1.1,duration:3,ease:"power2.in"},1).fromTo(e(".fl-pod"),{rotation:-3},{rotation:3,duration:.12,yoyo:!0,repeat:15,ease:"none"},2.6).fromTo(e(".fl-flash"),{opacity:0},{opacity:.9,duration:.5,yoyo:!0,repeat:1},4.2)),s==="medals"&&(i===void 0?[2,1,0]:[i]).forEach((o,c)=>{const l=.5+c*1.5;n.fromTo(e(`.fl-md[data-k="${o}"] .stem`),{scaleY:0},{scaleY:1,duration:.7,ease:"power2.out",transformOrigin:"50% 100%"},l).fromTo(e(`.fl-md[data-k="${o}"] .bl`),{scale:.2},{scale:1,svgOrigin:"0 0",duration:.9,ease:"back.out(1.8)"},l+.5).fromTo(e(`.fl-md[data-k="${o}"] .disc, .fl-md[data-k="${o}"] .nm, .fl-md[data-k="${o}"] .pt`),{opacity:0,y:14},{opacity:1,y:0,duration:.55,stagger:.12},l+1.1)}),s==="retro"&&t.cards.forEach((a,o)=>{if(i!==void 0&&o!==i)return;const c=i===void 0?o:0;n.fromTo(e(`.fl-rc[data-i="${o}"]`),{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:"back.out(1.5)"},.4+c*.7).fromTo(e(`.fl-rc[data-i="${o}"] .win`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.5},.8+c*.7)}),s==="winner"&&n.fromTo(e(".fl-rays"),{opacity:0,rotation:-30},{opacity:1,rotation:0,duration:2,ease:"power2.out"},.1).fromTo(e(".fl-big .stem"),{scaleY:0},{scaleY:1,duration:.8,ease:"power2.out",transformOrigin:"50% 100%"},.3).fromTo(e(".fl-big .bl"),{scale:.15},{scale:1,svgOrigin:"0 0",duration:1.6,ease:"back.out(1.5)"},.9).fromTo(e(".fl-w1"),{opacity:0,y:-14},{opacity:1,y:0,duration:.7},2).fromTo(e(".fl-w2 .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.04,ease:"back.out(1.8)"},2.3).fromTo(e(".fl-w3"),{opacity:0},{opacity:1,duration:.7},3.2).fromTo(e(".fl-pet"),{opacity:0,y:-80},{opacity:.95,y:a=>120+a%7*120,rotation:a=>a%2?160:-160,duration:3.4,stagger:.07,ease:"sine.out"},2.2),s==="party"&&(n.fromTo(e(".fl-lant"),{y:1200,opacity:0},{y:0,opacity:1,duration:3.6,stagger:.12,ease:"power2.out"},.2).fromTo(e(".fl-th .ch"),{opacity:0,y:36,rotation:-7},{opacity:1,y:0,rotation:0,duration:.6,stagger:.05,ease:"back.out(1.8)"},1).fromTo(e(".fl-pod3 > *"),{opacity:0,y:14},{opacity:1,y:0,duration:.5,stagger:.2},2.4),e(".fl-fw").forEach((a,o)=>n.fromTo(a,{scale:0,opacity:1},{scale:1,duration:1.1,ease:"power2.out"},1.2+o*.5).to(a,{opacity:0,duration:1.2},1.9+o*.5))),s==="break"&&n.fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.2).fromTo(e(".fl-clock"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:.8,ease:"back.out(1.6)"},.6)}const ca=n=>n.split("").map((e,t)=>r.jsx("span",{className:"ch",children:e===" "?" ":e},t));function h0({v:n,rootRef:e}){const t=n.state,i=t==="winner"||t==="party"||t==="medals"||t==="last",s="hues"in n?n.hues:[],a=s.join(","),o=U.useMemo(()=>Array.from({length:46},(d,f)=>({x:120+Math.abs(ks(f))*1680,d:Math.abs(ks(f+7))*3,s:.6+Math.abs(ks(f+3))*.9,h:bl(s,f),y:90+Math.abs(ks(f+11))*880})),[a]),c=Ns(),l=JSON.stringify(n);U.useLayoutEffect(()=>{const d=e.current;if(!d)return;d.querySelectorAll(".fl-md").forEach(p=>{const m=p.querySelector(".nm"),x=p.querySelector(".pt");if(!m||!x)return;m.style.fontSize="";let M=parseFloat(getComputedStyle(m).fontSize)||38;for(;m.offsetTop+m.offsetHeight+50>1070&&M>16;)M-=2,m.style.fontSize=`${M}px`;const g=m.offsetTop+m.offsetHeight+8;x.offsetTop<g&&(x.style.top=`${g}px`)});const f=d.querySelector(".fl-w2");if(f){const p=f.style.fontSize;let m=parseFloat(p)||100;const x=f.querySelector(":scope > div")?[...f.querySelectorAll(":scope > div")]:[f],M=()=>Math.max(0,...x.map(g=>[...g.querySelectorAll(":scope > .ch")].reduce((h,_)=>h+_.offsetWidth,0)));for(;(M()>f.clientWidth||f.offsetHeight>170)&&m>30;)m-=4,f.style.fontSize=`${m}px`}},[l,c,e]);const u=[{x:300,y:200,w:1400,h:700}];return r.jsxs(_n,{rects:u,n:null,rootRef:e,cls:`s5 fl fl-${t}`,moodOverride:i?"warning":void 0,children:[n.state==="last"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-dawn"}),r.jsxs("div",{className:"fl-lab",style:{left:120,width:1500,top:120},children:["Последний ответ · раунд ",n.round," · вопрос ",n.q," из ",n.of]}),r.jsx("div",{className:"fl-q",style:{left:120,width:1500,top:180},children:n.text}),r.jsx("div",{className:"fl-ans",style:{left:120,width:1500,top:380},children:n.answer.toUpperCase().split("").map((d,f)=>r.jsx("span",{className:"l",children:d},f))}),r.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:r.jsx("path",{className:"fl-vine",d:"M 220 740 C 520 790 760 700 1020 750 S 1500 800 1780 740"})}),r.jsx("div",{className:"fl-go",children:"Подводим итоги →"})]}),n.state==="antic"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:90},children:n.title??"Подводим итоги"}),r.jsx("div",{className:"fl-t2",style:{left:300,width:1500,top:190},children:n.sub??"Скоро объявим победителей"}),n.hues.map((d,f)=>{const p=f/n.hues.length*Math.PI*2-Math.PI/2;return r.jsx("div",{className:"fl-bud",style:{left:1100+Math.cos(p)*640-40,top:590+Math.sin(p)*300-40},children:r.jsx(as,{hue:d,o:.38})},f)}),r.jsx("div",{className:"fl-pod",style:{left:1010,top:490},children:r.jsx(as,{hue:46,o:.5})}),Array.from({length:30},(d,f)=>r.jsx("i",{className:"fl-orb",style:{left:1091,top:581}},f)),r.jsx("div",{className:"fl-flash"}),n.clock&&r.jsx("div",{className:"fl-clock fl-clock-sm",children:n.clock})]}),n.state==="medals"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:50},children:"Награждение"}),n.slots.map(d=>{var M;const[f,p]=[[1100,250],[560,330],[1640,420]][d.k]??[1100,250],m=["gold","silver","bronze"][d.k],x=d.names.length>1||d.names.some(g=>g.name.length>20);return r.jsxs("div",{className:"fl-md","data-k":d.k,style:{left:f-200,top:0,width:400},children:[r.jsx("div",{className:"stem",style:{left:197,top:p+90,height:720-p}}),r.jsx("div",{className:"fl-fw1",style:{left:100,top:p-100},children:r.jsx(as,{hue:((M=d.names[0])==null?void 0:M.hue)??46,o:1})}),r.jsx("div",{className:`disc ${m}`,style:{left:160,top:p-10},children:d.place}),r.jsx("div",{className:"nm",style:{top:800,color:d.names.length===1?d.names[0].color:void 0},children:d.names.length===1?d.names[0].name:d.names.map((g,h)=>r.jsx("div",{style:{color:g.color},children:g.name},h))}),r.jsxs("div",{className:"pt",style:{top:800+(x?118:70)},children:[d.sum," ",oa(d.sum)]})]},d.k)})]}),n.state==="retro"&&(()=>{const d=Xm(n.cards.length),f=n.cards.length!==6,p=[...new Set(d.map(m=>m.y))];return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:p.length>1?40:60},children:"Победители раундов"}),r.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:p.map(m=>r.jsx("path",{className:"fl-limb",d:"M 70 380 C 500 340 1400 420 1850 360",transform:m!==400?`translate(0 ${m-400})`:void 0},m))}),n.cards.map((m,x)=>{var M,g;return x>=(n.shown??n.cards.length)?null:r.jsxs("div",{className:"fl-rc","data-i":x,style:{left:d[x].x,top:d[x].y,...f&&d[x].w!==280?{width:d[x].w}:{},...p.length>2?{minHeight:230}:{}},children:[r.jsx("i",{className:"cord"}),r.jsx("b",{className:"rn",children:m.n}),r.jsx("span",{className:"rname",children:m.name}),r.jsx("span",{className:"win",style:{color:(M=m.team)==null?void 0:M.color},children:((g=m.team)==null?void 0:g.name)??"—"}),r.jsxs("em",{children:[m.pts," ",oa(m.pts)]})]},x)})]})})(),n.state==="winner"&&r.jsxs(r.Fragment,{children:[r.jsx("svg",{className:"fl-rays",viewBox:"-960 -540 1920 1080","aria-hidden":!0,children:Array.from({length:16},(d,f)=>r.jsx("path",{d:"M 0 0 L -60 -1200 L 60 -1200 Z",transform:`rotate(${f*22.5})`},f))}),r.jsx("div",{className:"fl-w1",style:{left:300,width:1500,top:60},children:n.names.length>1?"ПОБЕДИТЕЛИ":"ПОБЕДИТЕЛЬ"}),r.jsxs("div",{className:"fl-big",style:{left:770,top:150},children:[r.jsx("div",{className:"stem"}),r.jsx(as,{hue:46,o:1})]}),r.jsx("div",{className:"fl-w2",style:{left:300,width:1500,top:700,fontSize:n.names.length>1||n.names.some(d=>d.name.length>20)?64:100},children:n.names.length===1?ca(n.names[0].name):n.names.map((d,f)=>r.jsx("div",{children:ca(d.name)},f))}),r.jsxs("div",{className:"fl-w3",style:{left:300,width:1500,top:880},children:[n.sum," ",oa(n.sum)]}),o.map((d,f)=>r.jsx("i",{className:"fl-pet",style:{left:d.x,top:-40,"--h":d.h,transform:`scale(${d.s})`}},f))]}),n.state==="party"&&r.jsxs(r.Fragment,{children:[Array.from({length:5},(d,f)=>r.jsx("div",{className:"fl-fw",style:{left:260+f*350,top:180+f%2*150},children:Array.from({length:14},(p,m)=>r.jsx("i",{style:{transform:`rotate(${m*25.7}deg) translateY(-110px)`,background:$i(bl(s,f*3+m))}},m))},f)),o.slice(0,26).map((d,f)=>r.jsx("div",{className:"fl-lant",style:{left:d.x,top:d.y,transform:`scale(${d.s*.9})`},children:r.jsx(as,{hue:d.h,o:1})},f)),r.jsx("div",{className:"fl-th",style:{left:300,width:1500,top:380},children:ca("Спасибо за игру!")}),r.jsx("div",{className:"fl-pod3",style:{left:300,width:1500,top:560},children:n.top.map((d,f)=>r.jsxs("span",{style:{color:d.color},children:[r.jsx("b",{children:f+1}),d.name]},f))})]}),n.state==="break"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fl-t1",style:{left:210,width:1500,top:150},children:"Перерыв"}),r.jsx("div",{className:"fl-t2",style:{left:210,width:1500,top:270},children:n.sub}),r.jsx("div",{className:"fl-clock",children:n.clock})]})]})}const js=n=>Math.abs(Math.sin(n*91.7+13.1)*43758.5453%1),f0=()=>Array.from({length:40},(n,e)=>({y:60+js(e)*960,d:js(e+5)*.5,s:.7+js(e+9),r:js(e+3)*360}));function p0({state:n,bits:e}){return r.jsxs(r.Fragment,{children:[n==="vine"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"tr-veil"}),r.jsx("svg",{className:"tr-vine",viewBox:"0 0 1920 1080","aria-hidden":!0,children:Array.from({length:7},(t,i)=>r.jsx("path",{d:`M ${130+i*280} -20 C ${60+i*280} 260 ${230+i*280} 420 ${130+i*280} 560 S ${60+i*280} 860 ${150+i*280} 1100`},i))})]}),n==="wind"&&e.slice(0,26).map((t,i)=>r.jsx("i",{className:"tr-leaf",style:{top:t.y,transform:`scale(${t.s})`}},i)),n==="fly"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"tr-flash"}),Array.from({length:36},(t,i)=>r.jsx("i",{className:"tr-orb",style:{left:960,top:540}},i))]}),n==="petal"&&e.map((t,i)=>r.jsx("i",{className:"tr-pet",style:{top:t.y-140,"--h":i*37%360}},i)),n==="mist"&&[0,1,2,3].map(t=>r.jsx("div",{className:"tr-fog",style:{top:t*270}},t)),n==="bloom"&&r.jsxs("svg",{className:"tr-iris",viewBox:"-300 -300 600 600","aria-hidden":!0,children:[Array.from({length:8},(t,i)=>r.jsx("g",{transform:`rotate(${i*45})`,children:r.jsx("ellipse",{className:"p",cx:"0",cy:"-150",rx:"60",ry:"150"})},i)),r.jsx("circle",{r:"46",fill:"#f0c055"})]})]})}function m0(n,e,t,i){t==="vine"&&n.set(e(".tr-vine path"),{strokeDashoffset:0},0).set(e(".tr-veil"),{opacity:1},0).to(e(".tr-vine path"),{strokeDashoffset:-1400,duration:.7,stagger:.06,ease:"power2.in"},.1).to(e(".tr-veil"),{opacity:0,duration:.5},.2),t==="wind"&&n.fromTo(e(".tr-leaf"),{x:-400,opacity:0,rotation:s=>s*40},{x:2400,opacity:1,rotation:s=>s*40+540,duration:1.5,stagger:.03,ease:"power1.inOut"},0),t==="fly"&&(e(".tr-orb").forEach((s,a)=>n.fromTo(s,{x:0,y:0,opacity:1,scale:.4},{x:Math.cos(a)*(300+a%7*120),y:Math.sin(a)*(200+a%5*90),scale:1.2,duration:.9,ease:"power2.out"},0).to(s,{opacity:0,duration:.6},.8)),n.fromTo(e(".tr-flash"),{opacity:.95},{opacity:0,duration:.45},0)),t==="petal"&&n.fromTo(e(".tr-pet"),{x:-200,opacity:0},{x:s=>2100+s%4*80,opacity:1,y:s=>i[s].y+140,rotation:s=>i[s].r+500,duration:1.7,stagger:.025,ease:"sine.inOut"},0),t==="mist"&&n.set(e(".tr-fog"),{xPercent:0},0).to(e(".tr-fog"),{xPercent:110,duration:.8,stagger:.1,ease:"power2.in"},.1),t==="bloom"&&n.set(e(".tr-iris"),{scale:1,rotation:50},0).to(e(".tr-iris"),{scale:3.2,opacity:0,rotation:90,duration:.8,ease:"power2.out"},0)}function x0({kind:n,onDone:e}){const t=U.useRef(null),i=U.useMemo(f0,[]),s=U.useRef(e);return s.current=e,U.useLayoutEffect(()=>{const a=rt.utils.selector(t),o=rt.timeline({onComplete:()=>s.current()});return m0(o,a,n,i),()=>{o.kill()}},[n,i]),r.jsx("div",{ref:t,className:`s5 tr tr-ov tr-${n}`,"aria-hidden":!0,children:r.jsx(p0,{state:n,bits:i})})}const Pu=n=>{n.tl.play()};function g0({view:n}){return r.jsx("div",{className:"fo-screen",children:r.jsx(t0,{v:n,onReady:Pu})})}function _0({kind:n,intro:e}){return r.jsx("div",{className:"fo-screen",children:r.jsx(a0,{kind:n,intro:e,onReady:Pu})})}function xc({view:n,reveal:e,flipKey:t}){const i=U.useRef(null);ac(i,"in",(u,d)=>{u.fromTo(d(".bd-title"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6},.1).fromTo(d(".bd-colh"),{opacity:0},{opacity:1,duration:.5},.4)});const s=n.rows.length,a=s>0&&e>=s,o=Cu(s,n.cols.length),c=U.useRef(null),l=U.useRef(n.rows);return l.current=n.rows,U.useLayoutEffect(()=>{if(!a||!t||c.current===t||!i.current||(c.current=t,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const u=rt.utils.selector(i),d=rt.timeline({delay:.6});l.current.forEach((f,p)=>{const m=((f.prevIdx??p)-p)*(o.rh+o.gap);m&&d.fromTo(u(`.bd-row[data-i="${p}"]`),{y:m},{y:0,duration:1.3,ease:"power3.inOut",clearProps:"transform"},0)})},[a,t]),r.jsx("div",{className:"fo-screen",children:r.jsx(l0,{v:n,rootRef:i,reveal:e})})}function zi({view:n,step:e,only:t,onClick:i}){const s=U.useRef(null),a=U.useRef(n);return a.current=n,ac(s,e,(o,c)=>u0(o,c,a.current,t)),r.jsx("div",{className:"fo-screen",onClick:i,children:r.jsx(h0,{v:n,rootRef:s})})}function v0({hues:n,onDone:e}){const t=U.useRef(e);return t.current=e,U.useEffect(()=>{const i=setTimeout(()=>t.current(),5600);return()=>clearTimeout(i)},[]),r.jsx(zi,{view:{state:"antic",hues:n},step:"antic"})}function M0({num:n,paper:e,startedAt:t,seconds:i,teams:s}){const a=U.useRef(null),o=rc(t,i,!0);ac(a,"in",(f,p)=>{f.fromTo(p(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(p(".at5-sub"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},.5).fromTo(p(".at5-timer"),{clipPath:"inset(100% -40% 0 -40%)"},{clipPath:"inset(0% -40% 0 -40%)",duration:1.3,ease:"power2.out"},.2).fromTo(p(".at5-t"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.05},.8)});const c=Ym((s==null?void 0:s.length)??0),l=Ns(),u=(s??[]).map(f=>f.name).join("|");U.useLayoutEffect(()=>{var f;(f=a.current)==null||f.querySelectorAll(".at5-t .nm").forEach(p=>{p.style.fontSize="";const m=p.parentElement;let x=parseFloat(getComputedStyle(p).fontSize)||30;for(;p.offsetHeight>m.clientHeight-6&&x>12;)x-=1,p.style.fontSize=`${x}px`})},[u,l,c.rowH,c.fz]);const d=e?"Сдавайте бланки":"Отвечайте!";return r.jsx("div",{className:"fo-screen",children:r.jsxs(_n,{rects:e?[{x:560,y:160,w:800,h:880}]:[{x:60,y:30,w:600,h:1e3},{x:680,y:220,w:1200,h:830}],n:t?o.left:null,rootRef:a,cls:`s5 ru at5${e?" paper":""}`,children:[r.jsx("h1",{className:"ru-title",children:d.split("").map((f,p)=>r.jsx("span",{className:"ch",children:f===" "?" ":f},p))}),r.jsxs("div",{className:"at5-sub",children:["Раунд ",n," · ",e?"передайте бланки ведущему":"капитаны отправляют ответы с телефонов"]}),r.jsx("div",{className:"at5-timer",children:r.jsx(Rf,{n:o.left,total:i,size:e?420:380,seeds:24,stem:e?530:585})}),s&&r.jsx("ul",{className:"at5-teams",style:{gridTemplateColumns:`repeat(${c.cols}, 1fr)`,gridAutoRows:c.rowH,"--fz":`${c.fz}px`},children:s.map(f=>r.jsxs("li",{className:`at5-t${f.done?" done":""}`,children:[r.jsx("span",{className:"nm",style:{color:f.color},children:f.name}),r.jsxs("em",{children:[f.got,"/",f.total]})]},f.id))})]})})}function y0({q:n,roundName:e,qno:t,seconds:i}){const s=U.useMemo(()=>gu(n,Ze,""),[n.id,n.question_text,JSON.stringify(n.media),JSON.stringify(n.answer)]);return r.jsx("div",{className:"fo-screen",children:r.jsx(_u,{q:s,roundName:e,qno:t,startedAt:null,seconds:i,reveal:!1,calm:!0,from:"D"})})}function b0({on:n,phase:e}){const t=U.useRef(e),[i,s]=U.useState(null);U.useLayoutEffect(()=>{const o=n?qm(t.current,e):null;t.current=e,o&&(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches||s(c=>({kind:o,n:((c==null?void 0:c.n)??0)+1})))},[n,e]);const a=U.useCallback(()=>s(null),[]);return!n||!i?null:r.jsx(x0,{kind:i.kind,onDone:a},i.n)}function w0({teams:n,paper:e}){const t=Hp(n.length);if(t.mode==="invite")return r.jsxs("div",{className:"bk-teams is-invite",children:[r.jsx("div",{className:"bk-teams-head",children:r.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"})}),r.jsx("p",{className:"bk-invite-big",children:"Ждём первую команду"}),r.jsx("p",{className:"bk-invite-sub",children:e?"Ведущий впишет названия — они появятся на этой странице":"Отсканируйте код слева — название вашей команды появится здесь"})]});const i=n.length,s=i<=4?1:i<=16?2:3,a=Math.ceil(i/s),o=600,c=8,l=Math.max(52,Math.min(s===1?150:120,Math.floor((o-c*(a-1))/a))),u=i>s*8?n.slice(0,s*8-1):n,d=i-u.length;return r.jsxs("div",{className:`bk-teams is-${t.mode} bk-tcards`,style:{"--cols":s,"--per":a,"--ch":l},children:[r.jsxs("div",{className:"bk-teams-head",children:[r.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"}),r.jsx("b",{children:n.length})]}),r.jsxs("ol",{className:"bk-teams-grid bk-tc-grid",style:{gridTemplateColumns:`repeat(${s}, minmax(0, 1fr))`,gridAutoFlow:"row",gridTemplateRows:"none",gap:`${c}px 14px`,alignContent:"start"},children:[u.map(f=>r.jsx("li",{className:"bk-tc-item",children:r.jsx(Qi,{scene:!0,name:f.name,ch:l,color:f.color,icon:f.icon,away:!f.alive})},f.id)),d>0&&r.jsxs("li",{className:"bk-tc-item bk-tc-more",children:["+",d," ещё"]})]})]})}function S0(){return r.jsx("div",{className:"bk-ribbon","aria-hidden":"true"})}function E0({paper:n}){return n?r.jsxs("div",{className:`bk-invite${n?" is-paper":""}`,children:[r.jsx("p",{className:"bk-invite-title",children:"Добро пожаловать!"}),r.jsx("p",{className:"bk-invite-text",children:"Бланки — на столах. Впишите название команды и передайте ведущему."})]}):null}function T0({lit:n,children:e}){return r.jsxs("div",{className:`bk-qr${n?" is-lit":""}`,children:[r.jsx("div",{className:"bk-qr-card"}),r.jsx("div",{className:"bk-qr-tile",children:e})]})}function A0({theme:n,teams:e,playerUrl:t,showQr:i,lit:s}){return n==="ny_book"?r.jsxs(r.Fragment,{children:[r.jsxs(Os,{where:pl,children:[r.jsx(S0,{}),r.jsx(w0,{teams:e,paper:!i}),r.jsx(E0,{paper:!i})]}),i&&r.jsx(Os,{where:ml,children:r.jsx(T0,{lit:s,children:r.jsx(Es,{value:t,quiet:!0,ink:"#2a1a12",title:"QR для подключения",className:"ny-qr-svg"})})})]}):r.jsxs(r.Fragment,{children:[e.length>0&&r.jsx(Os,{where:pl,children:r.jsx(Vp,{teams:e})}),i&&r.jsx(Os,{where:ml,children:r.jsx(Wp,{lit:s,children:r.jsx(Es,{value:t,quiet:!0,ink:"#0b1735",title:"QR для подключения",className:"ny-qr-svg"})})})]})}const R0={1:["#f6d56a","#b8861b","#7b5410"],2:["#eef2f6","#9aa7b4","#5b6671"],3:["#ecae7a","#a8612c","#6b3a17"]};function gc({place:n}){const[e,t,i]=R0[n],s=`fm${n}`;let a="";for(let o=0;o<10;o++){const c=o*Math.PI/5-Math.PI/2,l=o%2?7:17;a+=`${o?"L":"M"}${(50+Math.cos(c)*l).toFixed(1)} ${(54+Math.sin(c)*l).toFixed(1)}`}return r.jsxs("svg",{className:`fin-medal m${n}`,viewBox:"0 0 100 124","aria-hidden":"true",children:[r.jsx("defs",{children:r.jsxs("radialGradient",{id:s,cx:"35%",cy:"30%",children:[r.jsx("stop",{offset:"0",stopColor:e}),r.jsx("stop",{offset:".6",stopColor:t}),r.jsx("stop",{offset:"1",stopColor:i})]})}),r.jsx("path",{d:"M30 56 L18 120 L40 108 L50 123 L60 108 L82 120 L70 56Z",fill:"#b3263a",stroke:"#7a1626",strokeWidth:"2"}),r.jsx("circle",{cx:"50",cy:"48",r:"40",fill:`url(#${s})`,stroke:i,strokeWidth:"3"}),r.jsx("circle",{cx:"50",cy:"48",r:"31",fill:"none",stroke:"rgba(255,255,255,.55)",strokeWidth:"2"}),r.jsx("path",{d:`${a}Z`,transform:"translate(0 -6)",fill:"rgba(255,255,255,.92)"})]})}function _i(n){if(!Number.isFinite(n))return"0";const e=Math.round(n*100)/100;return String(Object.is(e,-0)?0:e)}function C0(n){if(n==null||!Number.isFinite(n))return null;const e=Math.round(n*100)/100;return e===0?{text:"0",kind:"zero"}:e>0?{text:`+${_i(e)}`,kind:"up"}:{text:`−${_i(-e)}`,kind:"dn"}}const N0=n=>n<=5?"l":n<=10?"m":"s";function P0(n){return{cols:2,perCol:Math.max(1,Math.ceil(n/2))}}function L0(n){const e=n.slice(0,3),t=n.slice(3),i=e.length===3?[e[1],e[0],e[2]]:e.length===2?[e[1],e[0]]:e;return{podium:e,rest:t,podiumOrder:i,size:N0(n.length),list:P0(t.length)}}function Lu({name:n,icon:e,color:t,hi:i=.56,lo:s=.26,className:a=""}){const{text:o,onFit:c}=Cf(n,()=>Nf*eu({w:window.innerWidth,h:window.innerHeight})),l=an([o,i,s],{onFit:c,range:()=>{var d,f;const u=((f=(d=l.current)==null?void 0:d.parentElement)==null?void 0:f.clientHeight)??0;return{min:Math.max(9,u*s),max:Math.max(12,u*i)}}});return U.useLayoutEffect(()=>{const u=l.current,d=u==null?void 0:u.closest(".bkr-line");if(!u||!d)return;const f=()=>d.toggleAttribute("data-two",u.offsetHeight>parseFloat(getComputedStyle(u).lineHeight)*1.5);f();const p=new ResizeObserver(f);return p.observe(u),()=>p.disconnect()},[n]),r.jsxs("span",{className:`bkr-who${a?" "+a:""}`,children:[e&&r.jsx(mi,{className:"bkr-mark",icon:e,color:t}),r.jsx("span",{className:"bkr-nmbox",children:r.jsx("span",{className:"bkr-nm",ref:l,children:o})})]})}function I0({place:n,children:e}){return r.jsx("span",{className:`bkr-seal s${n}`,children:e})}function Iu({delta:n}){const e=C0(n);return e?r.jsx("span",{className:`bkr-chip ${e.kind}`,children:e.text}):r.jsx("span",{className:"bkr-chip none","aria-hidden":"true"})}function D0({kicker:n,title:e}){return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"bkr-kicker",children:n}),r.jsx("h2",{className:"bkr-h1",children:e})]})}function F0({rows:n,plan:e,revealedFrom:t,total:i,delta:s,label:a}){return n.length===0?null:r.jsxs("div",{className:"bkr-rest",style:{"--rows":e.perCol,"--cols":e.cols},children:[a&&r.jsx("div",{className:"bkr-rest-label",children:a}),r.jsx("div",{className:"bkr-listbox",children:r.jsx("div",{className:"bkr-list",children:n.map((o,c)=>r.jsx("div",{className:`bkr-row ${t(c)?"is-in":"is-veiled"}`,children:r.jsxs("div",{className:"bkr-line",children:[r.jsx("span",{className:"bkr-place",children:o.place}),r.jsx(Lu,{name:o.team.name,icon:o.team.icon,color:o.team.color,hi:.6,lo:.3}),r.jsx("span",{className:"bkr-score",children:_i(i(o))}),s&&r.jsx(Iu,{delta:s(o)})]})},o.team.id))})})]})}function U0({rows:n,revealed:e,total:t,delta:i,actions:s}){const a=L0(n),o=n.length,c=u=>n.indexOf(u),l=u=>u>=o-e;return r.jsxs("div",{className:"host-screen bkr-screen bkr-interim","data-size":a.size,"data-teams":o,children:[r.jsx(D0,{kicker:"ПОЛОЖЕНИЕ КОМАНД",title:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),r.jsx("div",{className:"bkr-podium",children:a.podiumOrder.map(u=>r.jsxs("div",{className:`bkr-pod p${u.place} ${l(c(u))?"is-in":"is-veiled"}${c(u)===0?" is-lead":""}`,children:[r.jsx(gc,{place:Math.min(3,Math.max(1,u.place))}),r.jsx(Lu,{name:u.team.name,icon:u.team.icon,color:u.team.color,hi:.55,lo:.26,className:"bkr-pod-who"}),r.jsxs("span",{className:"bkr-pod-sum",children:[r.jsx(I0,{place:u.place,children:_i(t(u))}),r.jsx(Iu,{delta:i(u)})]})]},u.team.id))}),r.jsx(F0,{rows:a.rest,plan:a.list,revealedFrom:u=>l(u+3),total:t,delta:i,label:a.rest.length>0&&a.size!=="s"?"ОСТАЛЬНЫЕ КОМАНДЫ":void 0}),r.jsx("div",{className:"host-actions",children:s})]})}function O0({value:n,ms:e}){const[t,i]=U.useState(n),s=U.useRef(n);return U.useEffect(()=>{var d;const a=s.current,o=typeof window<"u"&&((d=window.matchMedia)==null?void 0:d.call(window,"(prefers-reduced-motion: reduce)").matches);if(n==null||a==null||o||a===n){s.current=n,i(n);return}const c=performance.now();let l=0;const u=()=>{const f=Math.min(1,(performance.now()-c)/e),p=f>=1?n:Math.round(a+(n-a)*(1-Math.pow(1-f,2)));s.current=p,i(p),f<1&&(l=requestAnimationFrame(u))};return l=requestAnimationFrame(u),()=>cancelAnimationFrame(l)},[n,e]),r.jsx(r.Fragment,{children:t==null?"?":_i(t)})}function B0({name:n}){const e=an([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.12),max:Math.max(12,t*.6)}}});return U.useLayoutEffect(()=>{const t=e.current,i=t==null?void 0:t.closest(".bkf-row");if(!t||!i)return;const s=()=>i.toggleAttribute("data-two",t.offsetHeight>parseFloat(getComputedStyle(t).lineHeight)*1.5);s();const a=new ResizeObserver(s);return a.observe(t),()=>a.disconnect()},[n]),r.jsx("span",{className:"bkf-nmbox",children:r.jsx("span",{className:"bkf-nm",ref:e,children:n})})}function k0({name:n}){const e=an([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.1),max:Math.max(12,t*.6)}}});return r.jsx("span",{className:"bkf-tnbox",children:r.jsx("span",{className:"bkf-tnm",ref:e,children:n})})}const j0=Array.from({length:10},(n,e)=>e);function z0({team:n,r:e}){return r.jsxs("div",{className:"bkf-row","data-tone":e.tone,"data-drum":e.drum?"1":void 0,style:{"--slot":e.slot,"--f":e.frac},children:[r.jsx("span",{className:"bkf-rk",children:e.rank??"·"}),r.jsxs("div",{className:"bkf-fill",children:[r.jsxs("span",{className:"bkf-art","aria-hidden":"true",children:[r.jsx("span",{className:"bkf-capl"}),r.jsx("span",{className:"bkf-mid",children:j0.map(t=>r.jsx("i",{},t))}),r.jsx("span",{className:"bkf-capr"})]}),r.jsx(mi,{className:"bkf-mark",icon:n.icon,color:n.color}),r.jsx(B0,{name:n.name}),e.delta&&r.jsxs("span",{className:`bkf-delta ${e.delta.kind}`,children:[e.delta.text,e.delta.sub&&r.jsx("small",{children:e.delta.sub})]},e.delta.key),r.jsx("span",{className:"bkf-sc",children:r.jsx(O0,{value:e.score,ms:nf.grow})})]})]})}function G0({text:n}){const e=an([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(14,t*.3),max:Math.max(20,t*.8)}}});return r.jsx("div",{className:"bkf-labelbox",children:r.jsx("h2",{className:"bkf-label",ref:e,children:n||" "})})}function H0({plan:n,step:e,teams:t,onDone:i,actions:s}){const a=U.useMemo(()=>new Map(t.map(d=>[d.id,d])),[t]),o=Du(n,e,i),c=n.teamIds.length,l=n.steps[Math.min(e,n.steps.length-1)].kind==="race"||o.table,u=c<=6?"l":c<=8?"m":"s";return r.jsxs("div",{className:"host-screen bkr-screen bkf-screen","data-teams":c,"data-size":u,"data-table":o.table?"1":void 0,"data-flash":o.flash?"1":void 0,children:[r.jsx("span",{className:"bkf-vig","data-on":o.vig?"1":void 0,"aria-hidden":"true"}),o.flash&&r.jsx("span",{className:"bkf-flash","aria-hidden":"true"}),l&&r.jsx(G0,{text:o.label}),r.jsx("div",{className:"bkf-pips","aria-hidden":"true",children:o.pips.map((d,f)=>r.jsx("span",{className:`bkf-pip ${d.state}`,children:d.state==="secret"?"?":d.label},f))}),r.jsxs("div",{className:"bkf-stage",style:{"--n":c},children:[r.jsx("div",{className:"bkf-rows","data-hidden":o.table?"1":void 0,children:n.teamIds.map(d=>{const f=a.get(d);return f?r.jsx(z0,{team:f,r:o.rows[d]},d):null})}),r.jsx("div",{className:"bkf-tblwrap","data-on":o.table?"1":void 0,children:r.jsxs("table",{className:"bkf-table",style:{"--n":c+1},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{className:"n",children:"КОМАНДА"}),n.table.cols.map(d=>r.jsxs("th",{children:["Р",d.num]},d.idx)),r.jsx("th",{className:"t",children:"ИТОГО"})]})}),r.jsx("tbody",{children:n.table.rows.map(d=>{const f=a.get(d.id);return r.jsxs("tr",{className:n.place.get(d.id)===1?"w":void 0,children:[r.jsx("td",{className:"n",children:r.jsxs("span",{className:"bkf-tn",children:[f&&r.jsx(mi,{className:"bkf-tmark",icon:f.icon,color:f.color}),r.jsx(k0,{name:(f==null?void 0:f.name)??""})]})}),d.parts.map((p,m)=>r.jsx("td",{className:d.best[m]?"best":void 0,children:_i(p)},m)),r.jsx("td",{className:"t",children:_i(d.total)})]},d.id)})})]})})]}),r.jsx("div",{className:"host-actions",children:s})]})}function Du(n,e,t){const[i,s]=U.useState(()=>Xr(n,e)),a=U.useRef(t);return a.current=t,U.useLayoutEffect(()=>{const o=tf(n,e);s(Xr(n,e));const c=o.frames.map(l=>window.setTimeout(()=>s(l),l.at));return c.push(window.setTimeout(()=>a.current(e),o.durationMs)),()=>c.forEach(l=>window.clearTimeout(l))},[n,e]),n.teamIds.every(o=>i.rows[o])?i:Xr(n,e)}function V0(n){const e=Math.max(1,Math.floor(n));return e===1?{cols:1,ch:120,fs:32,cell:560}:e===2?{cols:2,ch:110,fs:30,cell:430}:e===3?{cols:3,ch:96,fs:26,cell:296}:e===4?{cols:2,ch:92,fs:26,cell:430}:e<=6?{cols:3,ch:84,fs:25,cell:0}:e<=8?{cols:4,ch:76,fs:22,cell:0}:e===9?{cols:3,ch:66,fs:21,cell:0}:e<=12?{cols:4,ch:62,fs:20,cell:0}:e<=18?{cols:6,ch:50,fs:19,cell:0,tight:!0}:{cols:6,ch:44,fs:17,cell:0,tight:!0}}function W0(n){const e=n%10,t=n%100;return e===1&&t!==11?"команда":e>=2&&e<=4&&(t<12||t>14)?"команды":"команд"}function $0({groups:n,onClose:e}){const t=n.reduce((a,o)=>a+o.length,0),i=V0(n.length),s=U.useRef(null);return U.useEffect(()=>{const a=s.current,o=a==null?void 0:a.firstElementChild;if(!a||!o)return;const c=Math.max(.5,11/i.fs),l=()=>{let d=1;for(o.style.setProperty("--gm-k","1");a.scrollHeight>a.clientHeight+2&&d>c+.001;)d=Math.max(c,d-.04),o.style.setProperty("--gm-k",d.toFixed(2));a.dataset.over=a.scrollHeight>a.clientHeight+2?"1":"0"};l();const u=typeof ResizeObserver<"u"?new ResizeObserver(l):null;return u==null||u.observe(a),window.addEventListener("resize",l),()=>{u==null||u.disconnect(),window.removeEventListener("resize",l)}},[n,i.fs]),r.jsxs(Pf,{theme:"ny_book",kind:"grp",load:"l",onClose:e,children:[r.jsxs("div",{className:"bk-gm-head",children:[r.jsxs("div",{className:"bk-gm-titles",children:[r.jsx("h2",{className:"bk-gm-title",children:"СОСТАВЫ КОМАНД"}),r.jsxs("span",{className:"bk-gm-sum",children:[n.length," ",W0(n.length)," · ",t," чел."]})]}),r.jsx("button",{className:"bk-gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),r.jsx("div",{className:"bk-gm-scroll",ref:s,children:r.jsx("div",{className:"bk-gm-grid","data-count":n.length,style:{"--gm-cols":i.cols,"--gm-fs":i.fs,"--gm-cw":i.cell?`calc(${i.cell} * var(--u))`:"1fr",...i.tight?{"--gm-gy":8,"--gm-in":4,"--gm-pb":6}:{}},children:n.map((a,o)=>r.jsxs("div",{className:"bk-gm-team",children:[r.jsx(Qi,{name:`Команда ${o+1}`,ch:i.ch,color:Ar(o)}),a.length?r.jsx("p",{className:"bk-gm-players",children:a.map((c,l)=>r.jsx("span",{className:"bk-gm-p",children:Lf(c,!0)},l))}):r.jsx("p",{className:"bk-gm-players is-empty",children:"состав пока пуст"})]},o))})})]})}function X0(n){const e=Math.max(0,Math.floor(n));return e===0?{cols:1,ch:0,timer:330,title:150,width:0}:e===1?{cols:1,ch:190,timer:300,title:140,width:760}:e===2?{cols:2,ch:170,timer:300,title:140,width:1400}:e===3?{cols:3,ch:160,timer:290,title:130,width:1500}:e===4?{cols:2,ch:150,timer:270,title:130,width:1300}:e<=6?{cols:3,ch:140,timer:250,title:120,width:1500}:e<=8?{cols:3,ch:124,timer:230,title:110,width:1500}:e<=12?{cols:3,ch:100,timer:200,title:100,width:1500}:e<=16?{cols:4,ch:100,timer:180,title:90,width:1500}:e<=20?{cols:4,ch:90,timer:150,title:80,width:1560}:e<=24?{cols:4,ch:80,timer:130,title:70,width:1560}:{cols:6,ch:56,timer:120,title:66,width:1560}}function wl({lines:n,size:e="lg"}){const t=U.useMemo(()=>n.map(l=>If(l)),[n]),[i,s]=e==="lg"?[30,132]:[30,64],[a,o]=U.useState(0);U.useEffect(()=>{const l=[window.setTimeout(()=>o(1),400),window.setTimeout(()=>o(2),1600)];return()=>l.forEach(clearTimeout)},[]);const c=an([t.join("|"),e,a],{range:()=>{const l=eu({w:window.innerWidth,h:window.innerHeight});return{min:i*l,max:s*l}}});return r.jsxs("div",{className:`bk-rt bk-rt-${e}`,children:[r.jsx("div",{className:"bk-rt-box",children:r.jsx("div",{ref:c,className:"bk-rt-h",role:"heading","aria-level":1,lang:"ru",children:t.map((l,u)=>r.jsxs("span",{className:"bk-rt-line",children:[l,r.jsx("br",{})]},u))})}),r.jsxs("div",{className:"bk-rt-rule","aria-hidden":"true",children:[r.jsx("i",{}),r.jsx("b",{children:"❖"}),r.jsx("i",{})]})]})}const Fu="qp-fx-enabled",q0=4e3,Y0={classic:520,potter:700};function K0(){try{const n=localStorage.getItem(Fu);return n===null?!0:n==="1"}catch{return!0}}function Z0(n){try{localStorage.setItem(Fu,n?"1":"0")}catch{}}function J0(){return typeof location<"u"&&location.href.includes("nofx=1")}function Q0({theme:n,trigger:e,hud:t}){const[i,s]=U.useState(K0),a=U.useRef(null),o=U.useRef(0),[c,l]=U.useState(null);U.useEffect(()=>(document.documentElement.classList.toggle("fx-force-motion",i),()=>{document.documentElement.classList.remove("fx-force-motion")}),[i]),U.useEffect(()=>{const d=a.current===null;if(a.current=e,d||!i||n==="new_year"||J0())return;const f=Date.now();f-o.current<q0||(o.current=f,l(f))},[e]),U.useEffect(()=>{if(c===null)return;const d=(Y0[n]??300)+50,f=setTimeout(()=>l(null),d);return()=>clearTimeout(f)},[c,n]);const u=n==="classic"||n==="potter";return r.jsxs(r.Fragment,{children:[u&&r.jsx("button",{type:"button",className:"fx-toggle","aria-pressed":i,title:i?"Эффекты перехода включены — выключить":"Эффекты перехода выключены — включить",onClick:()=>s(d=>{const f=!d;return Z0(f),f}),children:"✨"}),c!==null&&n==="classic"&&r.jsx(tx,{},c),c!==null&&n==="potter"&&r.jsx(nx,{},c),n==="classic"&&t&&r.jsx(ex,{label:t},t)]})}function ex({label:n}){const[e,t]=U.useState(()=>90+Math.floor(Math.random()*10));return U.useEffect(()=>{const i=setInterval(()=>t(90+Math.floor(Math.random()*10)),1400);return()=>clearInterval(i)},[]),r.jsxs("div",{className:"fx-hud","aria-hidden":"true",children:["SYS://",n," · SIG ",e,"%"]})}function tx(){return r.jsxs("div",{className:"fx-flash fx-cyber","aria-hidden":"true",children:[r.jsx("span",{className:"fx-beam"}),r.jsx("span",{className:"fx-rgb"})]})}function nx(){const n=Array.from({length:22},(e,t)=>t);return r.jsx("div",{className:"fx-flash fx-potter","aria-hidden":"true",children:n.map(e=>r.jsx("span",{className:"fx-mote",style:{"--a":`${Math.round(e/n.length*360)}deg`,"--d":`${40+e%5*16}px`,animationDelay:`${e%4*.015}s`}},e))})}const Sl=["🥇","🥈","🥉"];function oo({theme:n,place:e}){return n==="classic"?r.jsx(ix,{place:e}):n==="potter"?r.jsx(rx,{place:e}):n==="new_year"?r.jsx(sx,{place:e}):n==="ny_book"?r.jsx(gc,{place:e>=1&&e<=3?e:3}):r.jsx("span",{className:"award-emoji",children:Sl[e-1]??Sl[2]})}function ix({place:n}){return r.jsxs("div",{className:`award-hex p${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"ah-orbit"}),r.jsx("span",{className:"ah-face",children:r.jsx("b",{children:n})})]})}function sx({place:n}){return r.jsxs("div",{className:`award-bauble p${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"ab-cap"}),r.jsxs("span",{className:"ab-ball",children:[r.jsx("span",{className:"ab-shine"}),r.jsx("b",{children:n})]})]})}function rx({place:n}){return r.jsxs("div",{className:`award-merlin p${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"am-ribbon"}),r.jsxs("span",{className:"am-disc",children:[r.jsx("span",{className:"am-shine"}),r.jsx("b",{children:n})]})]})}function la({rules:n,delay:e,minScale:t=.5}){const i=an([n.join("|")],{items:".rule-item",minScale:t});return r.jsxs("div",{className:"rules-frame","data-count":n.length,children:[r.jsx("div",{className:"rules-frame-label",children:"ПРАВИЛА"}),r.jsx("div",{className:"rules-fit",children:r.jsx("div",{className:"rules-body",ref:i,children:n.map((s,a)=>r.jsxs("div",{className:"rule-item",style:{animationDelay:`${e(a)}s`},children:[r.jsx("span",{className:"idx",children:String(a+1).padStart(2,"0")}),s]},a))})})]})}function da({path:n}){const[e]=U.useState(()=>Xn(n)),t=U.useRef(null);return U.useEffect(()=>{const i=t.current;return i?Er(i,"правила раунда"):void 0},[]),r.jsx("audio",{ref:t,autoPlay:!0,src:e})}const ax=25e3,ox=3,ei=new Map;function cx(){const n=globalThis;return n.OfflineAudioContext??n.webkitOfflineAudioContext??null}async function lx(n){var o;const e=cx();if(!e)return{ok:!1,reason:"unsupported"};let t;const i=new AbortController,s=setTimeout(()=>i.abort(),ax);try{const c=await fetch(n,{signal:i.signal});if(!c.ok)return{ok:!1,reason:"network"};const l=Number(c.headers.get("content-length"));if(l&&qr({bytes:l})){try{await((o=c.body)==null?void 0:o.cancel())}catch{}return{ok:!1,reason:"too_big"}}t=await c.arrayBuffer()}catch{return{ok:!1,reason:"network"}}finally{clearTimeout(s)}const a=qr({bytes:t.byteLength});if(a)return{ok:!1,reason:a};try{const c=await new e(2,1,44100).decodeAudioData(t),l=qr({durationSec:c.duration});if(l)return{ok:!1,reason:l};const u=[];for(let f=0;f<c.numberOfChannels;f++)u.push(c.getChannelData(f));const d=sf(rf(u),c.sampleRate);return{ok:!0,url:URL.createObjectURL(new Blob([d],{type:"audio/wav"}))}}catch{return{ok:!1,reason:"decode"}}}function Uu(n,e){const t=ei.get(n);if(t)return t;const i=lx(e);for(ei.set(n,i),i.then(s=>{s.ok||ei.delete(n)});ei.size>ox;){const s=ei.keys().next().value,a=ei.get(s);ei.delete(s),a==null||a.then(o=>{o.ok&&URL.revokeObjectURL(o.url)})}return i}const dx=15e3;async function ux(n){const e=n.prepare??Uu;let t;const i=new Promise(o=>{t=setTimeout(()=>o({ok:!1,reason:"network"}),n.waitMs??dx)});let s;try{s=await Promise.race([e(n.path,n.src),i])}finally{clearTimeout(t)}if(n.isCancelled())return;if(!s.ok){n.report({state:"failed",reason:s.reason});return}const a=Zt();a.src=s.url,n.onAudio(a),n.report({state:"ok"}),a.play().then(()=>{if(n.isCancelled())try{a.pause(),a.src=""}catch{}}).catch(()=>{})}const El=/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i;function zs(n,e=0){const t=[];return e===0&&n.rules_audio&&t.push(n.rules_audio),n.mechanic==="melody_duel"||n.mechanic==="maze"||n.questions.filter(i=>!i.hidden).forEach((i,s)=>{if(s<e)return;const a=i.media;if(a){a.voice&&t.push(a.voice);for(const o of a.question??[])El.test(o)&&t.push(o);for(const o of a.answer??[])El.test(o)&&t.push(o)}}),t}function hx(n,e,t){const i=n.rounds,s=Math.min(Math.max(e,0),Math.max(i.length-1,0)),a=[];i[s]&&a.push(...zs(i[s],t));for(let o=s+1;o<i.length;o++)a.push(...zs(i[o]));for(let o=0;o<s;o++)a.push(...zs(i[o]));return i[s]&&t>0&&a.push(...zs(i[s],0)),[...new Set(a)]}const fx=2e3,px=1500;function mx(){const n=_s.status(),e=to.get(),t={state:of(n.done,n.failed,n.total),done:n.done,failed:n.failed,total:n.total};return e.count>0&&(t.stalls=e.count,t.maxStallSec=Math.round(e.maxMs/100)/10),t}function xx(n,e){var g,h,_,y,b;const t=(e==null?void 0:e.pack_id)??null,i=(e==null?void 0:e.round_number)??0,s=(e==null?void 0:e.question_index)??0,a=U.useMemo(()=>n&&t?hx(n,i,s):[],[n,t,i,s]);U.useEffect(()=>{_s.setList(a)},[a]),U.useEffect(()=>{const E=()=>{document.hidden||_s.kick()};return document.addEventListener("visibilitychange",E),()=>document.removeEventListener("visibilitychange",E)},[]);const o=U.useRef(Math.random().toString(36).slice(2,8)),c=U.useRef(e);c.current=e;const l=U.useRef(0),u=U.useRef(null),d=U.useRef(null),f=U.useRef(!1);U.useEffect(()=>{const E=()=>{var D;d.current=null;const A=c.current;if(!A||f.current)return;const I=mx(),P=Fs(I),C=(D=A.melody)==null?void 0:D.voice;(I.total===0?!C:(C==null?void 0:C.by)===o.current&&Fs(C)===P)||(f.current=!0,l.current=Date.now(),uu(A,O=>{const j=O.voice;if(!af(j,o.current,mt()))return null;if(I.total===0){if(!j)return null;const q={...O};return delete q.voice,q}return j&&j.by===o.current&&Fs(j)===P?null:{...O,voice:{...I,retry:j==null?void 0:j.retry,by:o.current,at:Xh()}}}).catch(()=>{}).finally(()=>{f.current=!1}))},S=()=>{if(d.current!=null)return;const A=Math.max(px,l.current+fx-Date.now());d.current=window.setTimeout(E,A)};u.current=S;const T=_s.subscribe(S),w=to.subscribe(S);return S(),()=>{T(),w(),u.current=null,d.current!=null&&(clearTimeout(d.current),d.current=null)}},[]);const p=`${((h=(g=e==null?void 0:e.melody)==null?void 0:g.voice)==null?void 0:h.by)??""}|${Fs((_=e==null?void 0:e.melody)==null?void 0:_.voice)}`;U.useEffect(()=>{var E;(E=u.current)==null||E.call(u)},[p]);const m=e==null?void 0:e.game_id;U.useEffect(()=>{to.reset()},[m]);const x=(b=(y=e==null?void 0:e.melody)==null?void 0:y.voice)==null?void 0:b.retry,M=U.useRef(x);U.useEffect(()=>{x!==M.current&&(M.current=x,x!=null&&_s.retryFailed())},[x])}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="185",gx=0,Tl=1,_x=2,vr=1,vx=2,Ms=3,Zn=0,Ht=1,Tn=2,Nn=0,Gi=1,vi=2,Al=3,Rl=4,Mx=5,li=100,yx=101,bx=102,wx=103,Sx=104,Ex=200,Tx=201,Ax=202,Rx=203,co=204,lo=205,Cx=206,Nx=207,Px=208,Lx=209,Ix=210,Dx=211,Fx=212,Ux=213,Ox=214,uo=0,ho=1,fo=2,qi=3,po=4,mo=5,xo=6,go=7,Ou=0,Bx=1,kx=2,xn=0,Bu=1,ku=2,ju=3,zu=4,Gu=5,Hu=6,Vu=7,Wu=300,Mi=301,Yi=302,ua=303,ha=304,kr=306,_o=1e3,An=1001,vo=1002,Pt=1003,jx=1004,Gs=1005,Ft=1006,fa=1007,hi=1008,Xt=1009,$u=1010,Xu=1011,As=1012,vc=1013,vn=1014,pn=1015,Ln=1016,Mc=1017,yc=1018,Rs=1020,qu=35902,Yu=35899,Ku=1021,Zu=1022,rn=1023,In=1026,fi=1027,Ju=1028,bc=1029,yi=1030,wc=1031,Sc=1033,Mr=33776,yr=33777,br=33778,wr=33779,Mo=35840,yo=35841,bo=35842,wo=35843,So=36196,Eo=37492,To=37496,Ao=37488,Ro=37489,Nr=37490,Co=37491,No=37808,Po=37809,Lo=37810,Io=37811,Do=37812,Fo=37813,Uo=37814,Oo=37815,Bo=37816,ko=37817,jo=37818,zo=37819,Go=37820,Ho=37821,Vo=36492,Wo=36494,$o=36495,Xo=36283,qo=36284,Pr=36285,Yo=36286,zx=3200,Ko=0,Gx=1,$n="",Kt="srgb",Lr="srgb-linear",Ir="linear",at="srgb",Ti=7680,Cl=519,Hx=512,Vx=513,Wx=514,Ec=515,$x=516,Xx=517,Tc=518,qx=519,Nl=35044,Pl="300 es",mn=2e3,Cs=2001;function Yx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kx(){const n=Dr("canvas");return n.style.display="block",n}const Ll={};function Il(...n){const e="THREE."+n.shift();console.log(e,...n)}function Qu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Qu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Qu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){const e=n.join(" ");e in Ll||(Ll[e]=!0,ze(...n))}function Zx(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Jx={[uo]:ho,[fo]:xo,[po]:go,[qi]:mo,[ho]:uo,[xo]:fo,[go]:po,[mo]:qi};class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pa=Math.PI/180,Zo=180/Math.PI;function Ps(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Qx(n,e){return(n%e+e)%e}function ma(n,e,t){return(1-t)*n+t*e}function os(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Oc=class Oc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*s+e.x,this.y=a*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;let tt=Oc;class ts{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,o,c){let l=i[s+0],u=i[s+1],d=i[s+2],f=i[s+3],p=a[o+0],m=a[o+1],x=a[o+2],M=a[o+3];if(f!==M||l!==p||u!==m||d!==x){let g=l*p+u*m+d*x+f*M;g<0&&(p=-p,m=-m,x=-x,M=-M,g=-g);let h=1-c;if(g<.9995){const _=Math.acos(g),y=Math.sin(_);h=Math.sin(h*_)/y,c=Math.sin(c*_)/y,l=l*h+p*c,u=u*h+m*c,d=d*h+x*c,f=f*h+M*c}else{l=l*h+p*c,u=u*h+m*c,d=d*h+x*c,f=f*h+M*c;const _=1/Math.sqrt(l*l+u*u+d*d+f*f);l*=_,u*=_,d*=_,f*=_}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,a,o){const c=i[s],l=i[s+1],u=i[s+2],d=i[s+3],f=a[o],p=a[o+1],m=a[o+2],x=a[o+3];return e[t]=c*x+d*f+l*m-u*p,e[t+1]=l*x+d*p+u*f-c*m,e[t+2]=u*x+d*m+c*p-l*f,e[t+3]=d*x-c*f-l*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,o=e._order,c=Math.cos,l=Math.sin,u=c(i/2),d=c(s/2),f=c(a/2),p=l(i/2),m=l(s/2),x=l(a/2);switch(o){case"XYZ":this._x=p*d*f+u*m*x,this._y=u*m*f-p*d*x,this._z=u*d*x+p*m*f,this._w=u*d*f-p*m*x;break;case"YXZ":this._x=p*d*f+u*m*x,this._y=u*m*f-p*d*x,this._z=u*d*x-p*m*f,this._w=u*d*f+p*m*x;break;case"ZXY":this._x=p*d*f-u*m*x,this._y=u*m*f+p*d*x,this._z=u*d*x+p*m*f,this._w=u*d*f-p*m*x;break;case"ZYX":this._x=p*d*f-u*m*x,this._y=u*m*f+p*d*x,this._z=u*d*x-p*m*f,this._w=u*d*f+p*m*x;break;case"YZX":this._x=p*d*f+u*m*x,this._y=u*m*f+p*d*x,this._z=u*d*x-p*m*f,this._w=u*d*f-p*m*x;break;case"XZY":this._x=p*d*f-u*m*x,this._y=u*m*f-p*d*x,this._z=u*d*x+p*m*f,this._w=u*d*f+p*m*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],o=t[1],c=t[5],l=t[9],u=t[2],d=t[6],f=t[10],p=i+c+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-l)*m,this._y=(a-u)*m,this._z=(o-s)*m}else if(i>c&&i>f){const m=2*Math.sqrt(1+i-c-f);this._w=(d-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(a+u)/m}else if(c>f){const m=2*Math.sqrt(1+c-i-f);this._w=(a-u)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+f-i-c);this._w=(o-s)/m,this._x=(a+u)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,o=e._w,c=t._x,l=t._y,u=t._z,d=t._w;return this._x=i*d+o*c+s*u-a*l,this._y=s*d+o*l+a*c-i*u,this._z=a*d+o*u+i*l-s*c,this._w=o*d-i*c-s*l-a*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,a=-a,o=-o,c=-c);let l=1-t;if(c<.9995){const u=Math.acos(c),d=Math.sin(u);l=Math.sin(l*u)/d,t=Math.sin(t*u)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bc=class Bc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,o=e.y,c=e.z,l=e.w,u=2*(o*s-c*i),d=2*(c*t-a*s),f=2*(a*i-o*t);return this.x=t+l*u+o*f-c*d,this.y=i+l*d+c*u-a*f,this.z=s+l*f+a*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-a*c,this.y=a*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;let K=Bc;const xa=new K,Dl=new ts,kc=class kc{constructor(e,t,i,s,a,o,c,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,c,l,u)}set(e,t,i,s,a,o,c,l,u){const d=this.elements;return d[0]=e,d[1]=s,d[2]=c,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,o=i[0],c=i[3],l=i[6],u=i[1],d=i[4],f=i[7],p=i[2],m=i[5],x=i[8],M=s[0],g=s[3],h=s[6],_=s[1],y=s[4],b=s[7],E=s[2],S=s[5],T=s[8];return a[0]=o*M+c*_+l*E,a[3]=o*g+c*y+l*S,a[6]=o*h+c*b+l*T,a[1]=u*M+d*_+f*E,a[4]=u*g+d*y+f*S,a[7]=u*h+d*b+f*T,a[2]=p*M+m*_+x*E,a[5]=p*g+m*y+x*S,a[8]=p*h+m*b+x*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],c=e[5],l=e[6],u=e[7],d=e[8];return t*o*d-t*c*u-i*a*d+i*c*l+s*a*u-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],c=e[5],l=e[6],u=e[7],d=e[8],f=d*o-c*u,p=c*l-d*a,m=u*a-o*l,x=t*f+i*p+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(s*u-d*i)*M,e[2]=(c*i-s*o)*M,e[3]=p*M,e[4]=(d*t-s*l)*M,e[5]=(s*a-c*t)*M,e[6]=m*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,o,c){const l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*o+u*c)+o+e,-s*u,s*l,-s*(-u*o+l*c)+c+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ga.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;let He=kc;const ga=new He,Fl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){const n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===at&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Hi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Hi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Ir,toXYZ:Fl,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Fl,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}const Qe=eg();function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ai;class tg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ai===void 0&&(Ai=Dr("canvas")),Ai.width=e.width,Ai.height=e.height;const s=Ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ai}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Pn(a[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pn(t[i]/255)*255):t[i]=Pn(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ng=0;class Ac{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?a.push(_a(s[o].image)):a.push(_a(s[o]))}else a=_a(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function _a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let ig=0;const va=new K;class Ut extends wi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=An,s=An,a=Ft,o=hi,c=rn,l=Xt,u=Ut.DEFAULT_ANISOTROPY,d=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ps(),this.name="",this.source=new Ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _o:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _o:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Wu;Ut.DEFAULT_ANISOTROPY=1;const jc=class jc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,u=l[0],d=l[4],f=l[8],p=l[1],m=l[5],x=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(d-p)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(u+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,b=(m+1)/2,E=(h+1)/2,S=(d+p)/4,T=(f+M)/4,w=(x+g)/4;return y>b&&y>E?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=S/i,a=T/i):b>E?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=S/s,a=w/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=T/a,s=w/a),this.set(i,s,a,t),this}let _=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(p-d)*(p-d));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(f-M)/_,this.z=(p-d)/_,this.w=Math.acos((u+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;let gt=jc;class sg extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},a=new Ut(s),o=i.count;for(let c=0;c<o;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ac(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends sg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class eh extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rg extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Or=class Or{constructor(e,t,i,s,a,o,c,l,u,d,f,p,m,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,c,l,u,d,f,p,m,x,M,g)}set(e,t,i,s,a,o,c,l,u,d,f,p,m,x,M,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=a,h[5]=o,h[9]=c,h[13]=l,h[2]=u,h[6]=d,h[10]=f,h[14]=p,h[3]=m,h[7]=x,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Or().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),a=1/Ri.setFromMatrixColumn(e,1).length(),o=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const p=o*d,m=o*f,x=c*d,M=c*f;t[0]=l*d,t[4]=-l*f,t[8]=u,t[1]=m+x*u,t[5]=p-M*u,t[9]=-c*l,t[2]=M-p*u,t[6]=x+m*u,t[10]=o*l}else if(e.order==="YXZ"){const p=l*d,m=l*f,x=u*d,M=u*f;t[0]=p+M*c,t[4]=x*c-m,t[8]=o*u,t[1]=o*f,t[5]=o*d,t[9]=-c,t[2]=m*c-x,t[6]=M+p*c,t[10]=o*l}else if(e.order==="ZXY"){const p=l*d,m=l*f,x=u*d,M=u*f;t[0]=p-M*c,t[4]=-o*f,t[8]=x+m*c,t[1]=m+x*c,t[5]=o*d,t[9]=M-p*c,t[2]=-o*u,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){const p=o*d,m=o*f,x=c*d,M=c*f;t[0]=l*d,t[4]=x*u-m,t[8]=p*u+M,t[1]=l*f,t[5]=M*u+p,t[9]=m*u-x,t[2]=-u,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,m=o*u,x=c*l,M=c*u;t[0]=l*d,t[4]=M-p*f,t[8]=x*f+m,t[1]=f,t[5]=o*d,t[9]=-c*d,t[2]=-u*d,t[6]=m*f+x,t[10]=p-M*f}else if(e.order==="XZY"){const p=o*l,m=o*u,x=c*l,M=c*u;t[0]=l*d,t[4]=-f,t[8]=u*d,t[1]=p*f+M,t[5]=o*d,t[9]=m*f-x,t[2]=x*f-m,t[6]=c*d,t[10]=M*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,og)}lookAt(e,t,i){const s=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Bn.crossVectors(i,Wt),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Bn.crossVectors(i,Wt)),Bn.normalize(),Hs.crossVectors(Wt,Bn),s[0]=Bn.x,s[4]=Hs.x,s[8]=Wt.x,s[1]=Bn.y,s[5]=Hs.y,s[9]=Wt.y,s[2]=Bn.z,s[6]=Hs.z,s[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,o=i[0],c=i[4],l=i[8],u=i[12],d=i[1],f=i[5],p=i[9],m=i[13],x=i[2],M=i[6],g=i[10],h=i[14],_=i[3],y=i[7],b=i[11],E=i[15],S=s[0],T=s[4],w=s[8],A=s[12],I=s[1],P=s[5],C=s[9],D=s[13],O=s[2],j=s[6],q=s[10],$=s[14],te=s[3],oe=s[7],pe=s[11],ge=s[15];return a[0]=o*S+c*I+l*O+u*te,a[4]=o*T+c*P+l*j+u*oe,a[8]=o*w+c*C+l*q+u*pe,a[12]=o*A+c*D+l*$+u*ge,a[1]=d*S+f*I+p*O+m*te,a[5]=d*T+f*P+p*j+m*oe,a[9]=d*w+f*C+p*q+m*pe,a[13]=d*A+f*D+p*$+m*ge,a[2]=x*S+M*I+g*O+h*te,a[6]=x*T+M*P+g*j+h*oe,a[10]=x*w+M*C+g*q+h*pe,a[14]=x*A+M*D+g*$+h*ge,a[3]=_*S+y*I+b*O+E*te,a[7]=_*T+y*P+b*j+E*oe,a[11]=_*w+y*C+b*q+E*pe,a[15]=_*A+y*D+b*$+E*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],o=e[1],c=e[5],l=e[9],u=e[13],d=e[2],f=e[6],p=e[10],m=e[14],x=e[3],M=e[7],g=e[11],h=e[15],_=l*m-u*p,y=c*m-u*f,b=c*p-l*f,E=o*m-u*d,S=o*p-l*d,T=o*f-c*d;return t*(M*_-g*y+h*b)-i*(x*_-g*E+h*S)+s*(x*y-M*E+h*T)-a*(x*b-M*S+g*T)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10];return t*(o*d-c*u)-i*(a*d-c*l)+s*(a*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],c=e[5],l=e[6],u=e[7],d=e[8],f=e[9],p=e[10],m=e[11],x=e[12],M=e[13],g=e[14],h=e[15],_=t*c-i*o,y=t*l-s*o,b=t*u-a*o,E=i*l-s*c,S=i*u-a*c,T=s*u-a*l,w=d*M-f*x,A=d*g-p*x,I=d*h-m*x,P=f*g-p*M,C=f*h-m*M,D=p*h-m*g,O=_*D-y*C+b*P+E*I-S*A+T*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/O;return e[0]=(c*D-l*C+u*P)*j,e[1]=(s*C-i*D-a*P)*j,e[2]=(M*T-g*S+h*E)*j,e[3]=(p*S-f*T-m*E)*j,e[4]=(l*I-o*D-u*A)*j,e[5]=(t*D-s*I+a*A)*j,e[6]=(g*b-x*T-h*y)*j,e[7]=(d*T-p*b+m*y)*j,e[8]=(o*C-c*I+u*w)*j,e[9]=(i*I-t*C-a*w)*j,e[10]=(x*S-M*b+h*_)*j,e[11]=(f*b-d*S-m*_)*j,e[12]=(c*A-o*P-l*w)*j,e[13]=(t*P-i*A+s*w)*j,e[14]=(M*y-x*E-g*_)*j,e[15]=(d*E-f*y+p*_)*j,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,o=e.x,c=e.y,l=e.z,u=a*o,d=a*c;return this.set(u*o+i,u*c-s*l,u*l+s*c,0,u*c+s*l,d*c+i,d*l-s*o,0,u*l-s*c,d*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,o){return this.set(1,i,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,o=t._y,c=t._z,l=t._w,u=a+a,d=o+o,f=c+c,p=a*u,m=a*d,x=a*f,M=o*d,g=o*f,h=c*f,_=l*u,y=l*d,b=l*f,E=i.x,S=i.y,T=i.z;return s[0]=(1-(M+h))*E,s[1]=(m+b)*E,s[2]=(x-y)*E,s[3]=0,s[4]=(m-b)*S,s[5]=(1-(p+h))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(x+y)*T,s[9]=(g-_)*T,s[10]=(1-(p+M))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let o=Ri.set(s[0],s[1],s[2]).length();const c=Ri.set(s[4],s[5],s[6]).length(),l=Ri.set(s[8],s[9],s[10]).length();a<0&&(o=-o),en.copy(this);const u=1/o,d=1/c,f=1/l;return en.elements[0]*=u,en.elements[1]*=u,en.elements[2]*=u,en.elements[4]*=d,en.elements[5]*=d,en.elements[6]*=d,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,t.setFromRotationMatrix(en),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,a,o,c=mn,l=!1){const u=this.elements,d=2*a/(t-e),f=2*a/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s);let x,M;if(l)x=a/(o-a),M=o*a/(o-a);else if(c===mn)x=-(o+a)/(o-a),M=-2*o*a/(o-a);else if(c===Cs)x=-o/(o-a),M=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=d,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,a,o,c=mn,l=!1){const u=this.elements,d=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s);let x,M;if(l)x=1/(o-a),M=o/(o-a);else if(c===mn)x=-2/(o-a),M=-(o+a)/(o-a);else if(c===Cs)x=-1/(o-a),M=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=d,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=f,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Or.prototype.isMatrix4=!0;let _t=Or;const Ri=new K,en=new _t,ag=new K(0,0,0),og=new K(1,1,1),Bn=new K,Hs=new K,Wt=new K,Ol=new _t,Bl=new ts;class Jn{constructor(e=0,t=0,i=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],o=s[4],c=s[8],l=s[1],u=s[5],d=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-d,m),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cg=0;const kl=new K,Ci=new ts,yn=new _t,Vs=new K,cs=new K,lg=new K,dg=new ts,jl=new K(1,0,0),zl=new K(0,1,0),Gl=new K(0,0,1),Hl={type:"added"},ug={type:"removed"},Ni={type:"childadded",child:null},Ma={type:"childremoved",child:null};class kt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new K,t=new Jn,i=new ts,s=new K(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new He}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vs.copy(e):Vs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(cs,Vs,this.up):yn.lookAt(Vs,cs,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(yn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const f=l[u];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,u=this.material.length;l<u;l++)c.push(a(e.materials,this.material[l]));s.material=c}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];s.animations.push(a(e.animations,l))}}if(t){const c=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),x=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(c){const l=[];for(const u in c){const d=c[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}kt.DEFAULT_UP=new K(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pi extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hg={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,o=null;const c=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),h=this._getHandJoint(u,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,x=.005;u.inputState.pinching&&p>m+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function ba(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Qx(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=ba(o,a,e+1/3),this.g=ba(o,a,e),this.b=ba(o,a,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function i(a){a!==void 0&&parseFloat(a)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=nh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Qe.workingToColorSpace(Dt.copy(this),e),Math.round(et(Dt.r*255,0,255))*65536+Math.round(et(Dt.g*255,0,255))*256+Math.round(et(Dt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Dt.copy(this),t);const i=Dt.r,s=Dt.g,a=Dt.b,o=Math.max(i,s,a),c=Math.min(i,s,a);let l,u;const d=(c+o)/2;if(c===o)l=0,u=0;else{const f=o-c;switch(u=d<=.5?f/(o+c):f/(2-o-c),o){case i:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-i)/f+2;break;case a:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Kt){Qe.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,i=Dt.g,s=Dt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Ws);const i=ma(kn.h,Ws.h,t),s=ma(kn.s,Ws.s,t),a=ma(kn.l,Ws.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Je;Je.NAMES=nh;class jr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new jr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ih extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const tn=new K,bn=new K,wa=new K,wn=new K,Pi=new K,Li=new K,Vl=new K,Sa=new K,Ea=new K,Ta=new K,Aa=new gt,Ra=new gt,Ca=new gt;class sn{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),tn.subVectors(e,t),s.cross(tn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){tn.subVectors(s,t),bn.subVectors(i,t),wa.subVectors(e,t);const o=tn.dot(tn),c=tn.dot(bn),l=tn.dot(wa),u=bn.dot(bn),d=bn.dot(wa),f=o*u-c*c;if(f===0)return a.set(0,0,0),null;const p=1/f,m=(u*l-c*d)*p,x=(o*d-c*l)*p;return a.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,i,s,a,o,c,l){return this.getBarycoord(e,t,i,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(c,wn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,o){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,i),Ca.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Aa,a.x),o.addScaledVector(Ra,a.y),o.addScaledVector(Ca,a.z),o}static isFrontFacing(e,t,i,s){return tn.subVectors(i,t),bn.subVectors(e,t),tn.cross(bn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),tn.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return sn.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let o,c;Pi.subVectors(s,i),Li.subVectors(a,i),Sa.subVectors(e,i);const l=Pi.dot(Sa),u=Li.dot(Sa);if(l<=0&&u<=0)return t.copy(i);Ea.subVectors(e,s);const d=Pi.dot(Ea),f=Li.dot(Ea);if(d>=0&&f<=d)return t.copy(s);const p=l*f-d*u;if(p<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Pi,o);Ta.subVectors(e,a);const m=Pi.dot(Ta),x=Li.dot(Ta);if(x>=0&&m<=x)return t.copy(a);const M=m*u-l*x;if(M<=0&&u>=0&&x<=0)return c=u/(u-x),t.copy(i).addScaledVector(Li,c);const g=d*x-m*f;if(g<=0&&f-d>=0&&m-x>=0)return Vl.subVectors(a,s),c=(f-d)/(f-d+(m-x)),t.copy(s).addScaledVector(Vl,c);const h=1/(g+M+p);return o=M*h,c=p*h,t.copy(i).addScaledVector(Pi,o).addScaledVector(Li,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ls{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=a.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,nn):nn.fromBufferAttribute(a,o),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$s.copy(i.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Xs.subVectors(this.max,ls),Ii.subVectors(e.a,ls),Di.subVectors(e.b,ls),Fi.subVectors(e.c,ls),jn.subVectors(Di,Ii),zn.subVectors(Fi,Di),ti.subVectors(Ii,Fi);let t=[0,-jn.z,jn.y,0,-zn.z,zn.y,0,-ti.z,ti.y,jn.z,0,-jn.x,zn.z,0,-zn.x,ti.z,0,-ti.x,-jn.y,jn.x,0,-zn.y,zn.x,0,-ti.y,ti.x,0];return!Na(t,Ii,Di,Fi,Xs)||(t=[1,0,0,0,1,0,0,0,1],!Na(t,Ii,Di,Fi,Xs))?!1:(qs.crossVectors(jn,zn),t=[qs.x,qs.y,qs.z],Na(t,Ii,Di,Fi,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sn=[new K,new K,new K,new K,new K,new K,new K,new K],nn=new K,$s=new Ls,Ii=new K,Di=new K,Fi=new K,jn=new K,zn=new K,ti=new K,ls=new K,Xs=new K,qs=new K,ni=new K;function Na(n,e,t,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){ni.fromArray(n,a);const c=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=e.dot(ni),u=t.dot(ni),d=i.dot(ni);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>c)return!1}return!0}const St=new K,Ys=new tt;let fg=0;class jt extends wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nl,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=os(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=os(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=os(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),a=zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class sh extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class rh extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ct extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const pg=new Ls,ds=new K,Pa=new K;class zr{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):pg.setFromPoints(e).getCenter(i);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Pa)),this.expandByPoint(ds.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mg=0;const Yt=new _t,La=new kt,Ui=new K,$t=new Ls,us=new Ls,At=new K;class Ot extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yx(e)?rh:sh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new He().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,i){return Yt.makeTranslation(e,t,i),this.applyMatrix4(Yt),this}scale(e,t,i){return Yt.makeScale(e,t,i),this.applyMatrix4(Yt),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];$t.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const c=t[a];us.setFromBufferAttribute(c),this.morphTargetsRelative?(At.addVectors($t.min,us.min),$t.expandByPoint(At),At.addVectors($t.max,us.max),$t.expandByPoint(At)):($t.expandByPoint(us.min),$t.expandByPoint(us.max))}$t.getCenter(i);let s=0;for(let a=0,o=e.count;a<o;a++)At.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(At));if(t)for(let a=0,o=t.length;a<o;a++){const c=t[a],l=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++)At.fromBufferAttribute(c,u),l&&(Ui.fromBufferAttribute(e,u),At.add(Ui)),s=Math.max(s,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const c=[],l=[];for(let w=0;w<i.count;w++)c[w]=new K,l[w]=new K;const u=new K,d=new K,f=new K,p=new tt,m=new tt,x=new tt,M=new K,g=new K;function h(w,A,I){u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),p.fromBufferAttribute(a,w),m.fromBufferAttribute(a,A),x.fromBufferAttribute(a,I),d.sub(u),f.sub(u),m.sub(p),x.sub(p);const P=1/(m.x*x.y-x.x*m.y);isFinite(P)&&(M.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(P),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(P),c[w].add(M),c[A].add(M),c[I].add(M),l[w].add(g),l[A].add(g),l[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,A=_.length;w<A;++w){const I=_[w],P=I.start,C=I.count;for(let D=P,O=P+C;D<O;D+=3)h(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new K,b=new K,E=new K,S=new K;function T(w){E.fromBufferAttribute(s,w),S.copy(E);const A=c[w];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),b.crossVectors(S,A);const P=b.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,P)}for(let w=0,A=_.length;w<A;++w){const I=_[w],P=I.start,C=I.count;for(let D=P,O=P+C;D<O;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new K,a=new K,o=new K,c=new K,l=new K,u=new K,d=new K,f=new K;if(e)for(let p=0,m=e.count;p<m;p+=3){const x=e.getX(p+0),M=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,g),c.add(d),l.add(d),u.add(d),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,a),f.subVectors(s,a),d.cross(f),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(c,l){const u=c.array,d=c.itemSize,f=c.normalized,p=new u.constructor(l.length*d);let m=0,x=0;for(let M=0,g=l.length;M<g;M++){c.isInterleavedBufferAttribute?m=l[M]*c.data.stride+c.offset:m=l[M]*d;for(let h=0;h<d;h++)p[x++]=u[m++]}return new jt(p,d,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,s=this.attributes;for(const c in s){const l=s[c],u=e(l,i);t.setAttribute(c,u)}const a=this.morphAttributes;for(const c in a){const l=[],u=a[c];for(let d=0,f=u.length;d<f;d++){const p=u[d],m=e(p,i);l.push(m)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,l=o.length;c<l;c++){const u=o[c];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let f=0,p=u.length;f<p;f++){const m=u[f];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const d=s[u];this.setAttribute(u,d.clone(t))}const a=e.morphAttributes;for(const u in a){const d=[],f=a[u];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,d=o.length;u<d;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let xg=0;class ns extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Gi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=lo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==co&&(i.blendSrc=this.blendSrc),this.blendDst!==lo&&(i.blendDst=this.blendDst),this.blendEquation!==li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const c in a){const l=a[c];delete l.metadata,o.push(l)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const En=new K,Ia=new K,Ks=new K,Gn=new K,Da=new K,Zs=new K,Fa=new K;class ah{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ia.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Ia);const a=e.distanceTo(t)*.5,o=-this.direction.dot(Ks),c=Gn.dot(this.direction),l=-Gn.dot(Ks),u=Gn.lengthSq(),d=Math.abs(1-o*o);let f,p,m,x;if(d>0)if(f=o*l-c,p=o*c-l,x=a*d,f>=0)if(p>=-x)if(p<=x){const M=1/d;f*=M,p*=M,m=f*(f+o*p+2*c)+p*(o*f+p+2*l)+u}else p=a,f=Math.max(0,-(o*p+c)),m=-f*f+p*(p+2*l)+u;else p=-a,f=Math.max(0,-(o*p+c)),m=-f*f+p*(p+2*l)+u;else p<=-x?(f=Math.max(0,-(-o*a+c)),p=f>0?-a:Math.min(Math.max(-a,-l),a),m=-f*f+p*(p+2*l)+u):p<=x?(f=0,p=Math.min(Math.max(-a,-l),a),m=p*(p+2*l)+u):(f=Math.max(0,-(o*a+c)),p=f>0?a:Math.min(Math.max(-a,-l),a),m=-f*f+p*(p+2*l)+u);else p=o>0?-a:a,f=Math.max(0,-(o*p+c)),m=-f*f+p*(p+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ia).addScaledVector(Ks,p),m}intersectSphere(e,t){En.subVectors(e.center,this.origin);const i=En.dot(this.direction),s=En.dot(En)-i*i,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,o,c,l;const u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),d>=0?(a=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(a=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),f>=0?(c=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(c=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,i,s,a){Da.subVectors(t,e),Zs.subVectors(i,e),Fa.crossVectors(Da,Zs);let o=this.direction.dot(Fa),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Gn.subVectors(this.origin,e);const l=c*this.direction.dot(Zs.crossVectors(Gn,Zs));if(l<0)return null;const u=c*this.direction.dot(Da.cross(Gn));if(u<0||l+u>o)return null;const d=-c*Gn.dot(Fa);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kn extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wl=new _t,ii=new ah,Js=new zr,$l=new K,Qs=new K,er=new K,tr=new K,Ua=new K,nr=new K,Xl=new K,ir=new K;class xt extends kt{constructor(e=new Ot,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(a&&c){nr.set(0,0,0);for(let l=0,u=a.length;l<u;l++){const d=c[l],f=a[l];d!==0&&(Ua.fromBufferAttribute(f,e),o?nr.addScaledVector(Ua,d):nr.addScaledVector(Ua.sub(t),d))}t.add(nr)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere),Js.applyMatrix4(a),ii.copy(e.ray).recast(e.near),!(Js.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Js,$l)===null||ii.origin.distanceToSquared($l)>(e.far-e.near)**2))&&(Wl.copy(a).invert(),ii.copy(e.ray).applyMatrix4(Wl),!(i.boundingBox!==null&&ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,i){let s;const a=this.geometry,o=this.material,c=a.index,l=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,p=a.groups,m=a.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,M=p.length;x<M;x++){const g=p[x],h=o[g.materialIndex],_=Math.max(g.start,m.start),y=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let b=_,E=y;b<E;b+=3){const S=c.getX(b),T=c.getX(b+1),w=c.getX(b+2);s=sr(this,h,e,i,u,d,f,S,T,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=x,h=M;g<h;g+=3){const _=c.getX(g),y=c.getX(g+1),b=c.getX(g+2);s=sr(this,o,e,i,u,d,f,_,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=p.length;x<M;x++){const g=p[x],h=o[g.materialIndex],_=Math.max(g.start,m.start),y=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=_,E=y;b<E;b+=3){const S=b,T=b+1,w=b+2;s=sr(this,h,e,i,u,d,f,S,T,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=x,h=M;g<h;g+=3){const _=g,y=g+1,b=g+2;s=sr(this,o,e,i,u,d,f,_,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function gg(n,e,t,i,s,a,o,c){let l;if(e.side===Ht?l=i.intersectTriangle(o,a,s,!0,c):l=i.intersectTriangle(s,a,o,e.side===Zn,c),l===null)return null;ir.copy(c),ir.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(ir);return u<t.near||u>t.far?null:{distance:u,point:ir.clone(),object:n}}function sr(n,e,t,i,s,a,o,c,l,u){n.getVertexPosition(c,Qs),n.getVertexPosition(l,er),n.getVertexPosition(u,tr);const d=gg(n,e,t,i,Qs,er,tr,Xl);if(d){const f=new K;sn.getBarycoord(Xl,Qs,er,tr,f),s&&(d.uv=sn.getInterpolatedAttribute(s,c,l,u,f,new tt)),a&&(d.uv1=sn.getInterpolatedAttribute(a,c,l,u,f,new tt)),o&&(d.normal=sn.getInterpolatedAttribute(o,c,l,u,f,new K),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a:c,b:l,c:u,normal:new K,materialIndex:0};sn.getNormal(Qs,er,tr,p.normal),d.face=p,d.barycoord=f}return d}class _g extends Ut{constructor(e=null,t=1,i=1,s,a,o,c,l,u=Pt,d=Pt,f,p){super(null,o,c,l,u,d,s,a,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oa=new K,vg=new K,Mg=new He;class oi{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Oa.subVectors(i,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Oa),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mg.getNormalMatrix(e),s=this.coplanarPoint(Oa).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new zr,yg=new tt(.5,.5),rr=new K;class Rc{constructor(e=new oi,t=new oi,i=new oi,s=new oi,a=new oi,o=new oi){this.planes=[e,t,i,s,a,o]}set(e,t,i,s,a,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(a),c[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mn,i=!1){const s=this.planes,a=e.elements,o=a[0],c=a[1],l=a[2],u=a[3],d=a[4],f=a[5],p=a[6],m=a[7],x=a[8],M=a[9],g=a[10],h=a[11],_=a[12],y=a[13],b=a[14],E=a[15];if(s[0].setComponents(u-o,m-d,h-x,E-_).normalize(),s[1].setComponents(u+o,m+d,h+x,E+_).normalize(),s[2].setComponents(u+c,m+f,h+M,E+y).normalize(),s[3].setComponents(u-c,m-f,h-M,E-y).normalize(),i)s[4].setComponents(l,p,g,b).normalize(),s[5].setComponents(u-l,m-p,h-g,E-b).normalize();else if(s[4].setComponents(u-l,m-p,h-g,E-b).normalize(),t===mn)s[5].setComponents(u+l,m+p,h+g,E+b).normalize();else if(t===Cs)s[5].setComponents(l,p,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);const t=yg.distanceTo(e.center);return si.radius=.7071067811865476+t,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gr extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ql=new _t,Jo=new ah,ar=new zr,or=new K;class Cc extends kt{constructor(e=new Ot,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(s),ar.radius+=a,e.ray.intersectsSphere(ar)===!1)return;ql.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(ql);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,M=m;x<M;x++){const g=u.getX(x);or.fromBufferAttribute(f,g),Yl(or,g,l,s,e,t,this)}}else{const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=p,M=m;x<M;x++)or.fromBufferAttribute(f,x),Yl(or,x,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Yl(n,e,t,i,s,a,o){const c=Jo.distanceSqToPoint(n);if(c<t){const l=new K;Jo.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;a.push({distance:u,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class oh extends Ut{constructor(e=[],t=Mi,i,s,a,o,c,l,u,d){super(e,t,i,s,a,o,c,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ch extends Ut{constructor(e,t,i,s,a,o,c,l,u){super(e,t,i,s,a,o,c,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ki extends Ut{constructor(e,t,i=vn,s,a,o,c=Pt,l=Pt,u,d=In,f=1){if(d!==In&&d!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:f};super(p,s,a,o,c,l,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ac(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bg extends Ki{constructor(e,t=vn,i=Mi,s,a,o=Pt,c=Pt,l,u=In){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,a,o,c,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lh extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bi extends Ot{constructor(e=1,t=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const c=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],u=[],d=[],f=[];let p=0,m=0;x("z","y","x",-1,-1,i,t,e,o,a,0),x("z","y","x",1,-1,i,t,-e,o,a,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,a,4),x("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function x(M,g,h,_,y,b,E,S,T,w,A){const I=b/T,P=E/w,C=b/2,D=E/2,O=S/2,j=T+1,q=w+1;let $=0,te=0;const oe=new K;for(let pe=0;pe<q;pe++){const ge=pe*P-D;for(let ye=0;ye<j;ye++){const Ue=ye*I-C;oe[M]=Ue*_,oe[g]=ge*y,oe[h]=O,u.push(oe.x,oe.y,oe.z),oe[M]=0,oe[g]=0,oe[h]=S>0?1:-1,d.push(oe.x,oe.y,oe.z),f.push(ye/T),f.push(1-pe/w),$+=1}}for(let pe=0;pe<w;pe++)for(let ge=0;ge<T;ge++){const ye=p+ge+j*pe,Ue=p+ge+j*(pe+1),be=p+(ge+1)+j*(pe+1),ke=p+(ge+1)+j*pe;l.push(ye,Ue,ke),l.push(Ue,be,ke),te+=6}c.addGroup(m,te,A),m+=te,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wi extends Ot{constructor(e=1,t=1,i=1,s=32,a=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:l};const u=this;s=Math.floor(s),a=Math.floor(a);const d=[],f=[],p=[],m=[];let x=0;const M=[],g=i/2;let h=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(p,3)),this.setAttribute("uv",new Ct(m,2));function _(){const b=new K,E=new K;let S=0;const T=(t-e)/i;for(let w=0;w<=a;w++){const A=[],I=w/a,P=I*(t-e)+e;for(let C=0;C<=s;C++){const D=C/s,O=D*l+c,j=Math.sin(O),q=Math.cos(O);E.x=P*j,E.y=-I*i+g,E.z=P*q,f.push(E.x,E.y,E.z),b.set(j,T,q).normalize(),p.push(b.x,b.y,b.z),m.push(D,1-I),A.push(x++)}M.push(A)}for(let w=0;w<s;w++)for(let A=0;A<a;A++){const I=M[A][w],P=M[A+1][w],C=M[A+1][w+1],D=M[A][w+1];(e>0||A!==0)&&(d.push(I,P,D),S+=3),(t>0||A!==a-1)&&(d.push(P,C,D),S+=3)}u.addGroup(h,S,0),h+=S}function y(b){const E=x,S=new tt,T=new K;let w=0;const A=b===!0?e:t,I=b===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*I,0),p.push(0,I,0),m.push(.5,.5),x++;const P=x;for(let C=0;C<=s;C++){const O=C/s*l+c,j=Math.cos(O),q=Math.sin(O);T.x=A*q,T.y=g*I,T.z=A*j,f.push(T.x,T.y,T.z),p.push(0,I,0),S.x=j*.5+.5,S.y=q*.5*I+.5,m.push(S.x,S.y),x++}for(let C=0;C<s;C++){const D=E+C,O=P+C;b===!0?d.push(O,O+1,D):d.push(O+1,O,D),w+=3}u.addGroup(h,w,b===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nc extends Wi{constructor(e=1,t=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(0,e,t,i,s,a,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c}}static fromJSON(e){return new Nc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class is extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),u=c+1,d=l+1,f=e/c,p=t/l,m=[],x=[],M=[],g=[];for(let h=0;h<d;h++){const _=h*p-o;for(let y=0;y<u;y++){const b=y*f-a;x.push(b,-_,0),M.push(0,0,1),g.push(y/c),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<c;_++){const y=_+u*h,b=_+u*(h+1),E=_+1+u*(h+1),S=_+1+u*h;m.push(y,b,S),m.push(b,E,S)}this.setIndex(m),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(M,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fr extends Ot{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+c,Math.PI);let u=0;const d=[],f=new K,p=new K,m=[],x=[],M=[],g=[];for(let h=0;h<=i;h++){const _=[],y=h/i,b=o+y*c,E=e*Math.cos(b),S=Math.sqrt(e*e-E*E);let T=0;h===0&&o===0?T=.5/t:h===i&&l===Math.PI&&(T=-.5/t);for(let w=0;w<=t;w++){const A=w/t,I=s+A*a;f.x=-S*Math.cos(I),f.y=E,f.z=S*Math.sin(I),x.push(f.x,f.y,f.z),p.copy(f).normalize(),M.push(p.x,p.y,p.z),g.push(A+T,1-y),_.push(u++)}d.push(_)}for(let h=0;h<i;h++)for(let _=0;_<t;_++){const y=d[h][_+1],b=d[h][_],E=d[h+1][_],S=d[h+1][_+1];(h!==0||o>0)&&m.push(y,b,S),(h!==i-1||l<Math.PI)&&m.push(b,E,S)}this.setIndex(m),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(M,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pc extends Ot{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:o,thetaLength:c},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],d=[],f=[],p=new K,m=new K,x=new K;for(let M=0;M<=i;M++){const g=o+M/i*c;for(let h=0;h<=s;h++){const _=h/s*a;m.x=(e+t*Math.cos(g))*Math.cos(_),m.y=(e+t*Math.cos(g))*Math.sin(_),m.z=t*Math.sin(g),u.push(m.x,m.y,m.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),x.subVectors(m,p).normalize(),d.push(x.x,x.y,x.z),f.push(h/s),f.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){const h=(s+1)*M+g-1,_=(s+1)*(M-1)+g-1,y=(s+1)*(M-1)+g,b=(s+1)*M+g;l.push(h,_,b),l.push(_,y,b)}this.setIndex(l),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Zi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Kl(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kl(s[0])){const a=[];for(let o=0,c=s.length;o<c;o++)a[o]=s[o].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Bt(n){const e={};for(let t=0;t<n.length;t++){const i=Zi(n[t]);for(const s in i)e[s]=i[s]}return e}function Kl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Sg={clone:Zi,merge:Bt};var Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ag extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ri extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rg extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cg extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uh extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ba=new _t,Zl=new K,Jl=new K;class Ng{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zl),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),Ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Cs||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const cr=new K,lr=new ts,dn=new K;class hh extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cr,lr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cr,lr,dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(cr,lr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cr,lr,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new K,Ql=new tt,ed=new tt;class Gt extends hh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,Ql,ed),t.subVectors(ed,Ql)}setViewOffset(e,t,i,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;a+=o.offsetX*s/l,t-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Pg extends Ng{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}}class xi extends uh{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class fh extends hh{constructor(e=-1,t=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,o=a+u*this.view.width,c-=d*this.view.offsetY,l=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ph extends uh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Oi=-90,Bi=1;class Lg extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gt(Oi,Bi,e,t);s.layers=this.layers,this.add(s);const a=new Gt(Oi,Bi,e,t);a.layers=this.layers,this.add(a);const o=new Gt(Oi,Bi,e,t);o.layers=this.layers,this.add(o);const c=new Gt(Oi,Bi,e,t);c.layers=this.layers,this.add(c);const l=new Gt(Oi,Bi,e,t);l.layers=this.layers,this.add(l);const u=new Gt(Oi,Bi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,o,c,l]=t;for(const u of t)this.remove(u);if(e===mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,c,l,u,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,p,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Ig extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const zc=class zc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};zc.prototype.isMatrix2=!0;let td=zc;function nd(n,e,t,i){const s=Dg(i);switch(t){case Ku:return n*e;case Ju:return n*e/s.components*s.byteLength;case bc:return n*e/s.components*s.byteLength;case yi:return n*e*2/s.components*s.byteLength;case wc:return n*e*2/s.components*s.byteLength;case Zu:return n*e*3/s.components*s.byteLength;case rn:return n*e*4/s.components*s.byteLength;case Sc:return n*e*4/s.components*s.byteLength;case Mr:case yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case br:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:case wo:return Math.max(n,16)*Math.max(e,8)/4;case Mo:case bo:return Math.max(n,8)*Math.max(e,8)/2;case So:case Eo:case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:case Nr:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Wo:case $o:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xo:case qo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pr:case Yo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(n){switch(n){case Xt:case $u:return{byteLength:1,components:1};case As:case Xu:case Ln:return{byteLength:2,components:1};case Mc:case yc:return{byteLength:2,components:4};case vn:case vc:case pn:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mh(){let n=null,e=!1,t=null,i=null;function s(a,o){t(a,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Fg(n){const e=new WeakMap;function t(c,l){const u=c.array,d=c.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,u,d),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){const d=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,d);else{f.sort((m,x)=>m.start-x.start);let p=0;for(let m=1;m<f.length;m++){const x=f[p],M=f[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++p,f[p]=M)}f.length=p+1;for(let m=0,x=f.length;m<x;m++){const M=f[m];n.bufferSubData(u,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:a,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r_=`#define PI 3.141592653589793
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
} // validated`,a_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o_=`vec3 transformedNormal = objectNormal;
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
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h_="gl_FragColor = linearToOutputTexel( gl_FragColor );",f_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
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
#endif`,D_=`uniform sampler2D dfgLUT;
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
}`,F_=`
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,k_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rv=`#ifdef USE_NORMALMAP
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
#endif`,av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yv=`float getShadowMask() {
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`#include <common>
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
}`,Hv=`#if DEPTH_PACKING == 3200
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
}`,Vv=`#define DISTANCE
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
}`,Wv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#define LAMBERT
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
}`,Qv=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,rM=`#define PHONG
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
}`,aM=`#define STANDARD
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
}`,oM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,lM=`#define TOON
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
}`,dM=`uniform float size;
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
}`,uM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,fM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Ug,alphahash_pars_fragment:Og,alphamap_fragment:Bg,alphamap_pars_fragment:kg,alphatest_fragment:jg,alphatest_pars_fragment:zg,aomap_fragment:Gg,aomap_pars_fragment:Hg,batching_pars_vertex:Vg,batching_vertex:Wg,begin_vertex:$g,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:e_,color_fragment:t_,color_pars_fragment:n_,color_pars_vertex:i_,color_vertex:s_,common:r_,cube_uv_reflection_fragment:a_,defaultnormal_vertex:o_,displacementmap_pars_vertex:c_,displacementmap_vertex:l_,emissivemap_fragment:d_,emissivemap_pars_fragment:u_,colorspace_fragment:h_,colorspace_pars_fragment:f_,envmap_fragment:p_,envmap_common_pars_fragment:m_,envmap_pars_fragment:x_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:R_,envmap_vertex:__,fog_vertex:v_,fog_pars_vertex:M_,fog_fragment:y_,fog_pars_fragment:b_,gradientmap_pars_fragment:w_,lightmap_pars_fragment:S_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:T_,lights_pars_begin:A_,lights_toon_fragment:C_,lights_toon_pars_fragment:N_,lights_phong_fragment:P_,lights_phong_pars_fragment:L_,lights_physical_fragment:I_,lights_physical_pars_fragment:D_,lights_fragment_begin:F_,lights_fragment_maps:U_,lights_fragment_end:O_,lightprobes_pars_fragment:B_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:j_,logdepthbuf_pars_vertex:z_,logdepthbuf_vertex:G_,map_fragment:H_,map_pars_fragment:V_,map_particle_fragment:W_,map_particle_pars_fragment:$_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:K_,morphnormal_vertex:Z_,morphtarget_pars_vertex:J_,morphtarget_vertex:Q_,normal_fragment_begin:ev,normal_fragment_maps:tv,normal_pars_fragment:nv,normal_pars_vertex:iv,normal_vertex:sv,normalmap_pars_fragment:rv,clearcoat_normal_fragment_begin:av,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:cv,iridescence_pars_fragment:lv,opaque_fragment:dv,packing:uv,premultiplied_alpha_fragment:hv,project_vertex:fv,dithering_fragment:pv,dithering_pars_fragment:mv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:gv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:vv,shadowmap_vertex:Mv,shadowmask_pars_fragment:yv,skinbase_vertex:bv,skinning_pars_vertex:wv,skinning_vertex:Sv,skinnormal_vertex:Ev,specularmap_fragment:Tv,specularmap_pars_fragment:Av,tonemapping_fragment:Rv,tonemapping_pars_fragment:Cv,transmission_fragment:Nv,transmission_pars_fragment:Pv,uv_pars_fragment:Lv,uv_pars_vertex:Iv,uv_vertex:Dv,worldpos_vertex:Fv,background_vert:Uv,background_frag:Ov,backgroundCube_vert:Bv,backgroundCube_frag:kv,cube_vert:jv,cube_frag:zv,depth_vert:Gv,depth_frag:Hv,distance_vert:Vv,distance_frag:Wv,equirect_vert:$v,equirect_frag:Xv,linedashed_vert:qv,linedashed_frag:Yv,meshbasic_vert:Kv,meshbasic_frag:Zv,meshlambert_vert:Jv,meshlambert_frag:Qv,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:sM,meshphong_frag:rM,meshphysical_vert:aM,meshphysical_frag:oM,meshtoon_vert:cM,meshtoon_frag:lM,points_vert:dM,points_frag:uM,shadow_vert:hM,shadow_frag:fM,sprite_vert:pM,sprite_frag:mM},Se={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},fn={basic:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([Se.points,Se.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([Se.common,Se.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([Se.sprite,Se.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Bt([Se.common,Se.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Bt([Se.lights,Se.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};fn.physical={uniforms:Bt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const dr={r:0,b:0,g:0},xM=new _t,xh=new He;xh.set(-1,0,0,0,1,0,0,0,1);function gM(n,e,t,i,s,a){const o=new Je(0);let c=s===!0?0:1,l,u,d=null,f=0,p=null;function m(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const b=_.backgroundBlurriness>0;y=e.get(y,b)}return y}function x(_){let y=!1;const b=m(_);b===null?g(o,c):b&&b.isColor&&(g(b,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(_,y){const b=m(y);b&&(b.isCubeTexture||b.mapping===kr)?(u===void 0&&(u=new xt(new bi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Zi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(xh),u.material.toneMapped=Qe.getTransfer(b.colorSpace)!==at,(d!==b||f!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new xt(new is(2,2),new Mn({name:"BackgroundMaterial",uniforms:Zi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=b,f=b.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(dr,dh(n)),t.buffers.color.setClear(dr.r,dr.g,dr.b,y,a)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(o,c)},render:x,addToRenderList:M,dispose:h}}function _M(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let a=s,o=!1;function c(P,C,D,O,j){let q=!1;const $=f(P,O,D,C);a!==$&&(a=$,u(a.object)),q=m(P,O,D,j),q&&x(P,O,D,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,b(P,C,D,O),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function u(P){return n.bindVertexArray(P)}function d(P){return n.deleteVertexArray(P)}function f(P,C,D,O){const j=O.wireframe===!0;let q=i[C.id];q===void 0&&(q={},i[C.id]=q);const $=P.isInstancedMesh===!0?P.id:0;let te=q[$];te===void 0&&(te={},q[$]=te);let oe=te[D.id];oe===void 0&&(oe={},te[D.id]=oe);let pe=oe[j];return pe===void 0&&(pe=p(l()),oe[j]=pe),pe}function p(P){const C=[],D=[],O=[];for(let j=0;j<t;j++)C[j]=0,D[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:O,object:P,attributes:{},index:null}}function m(P,C,D,O){const j=a.attributes,q=C.attributes;let $=0;const te=D.getAttributes();for(const oe in te)if(te[oe].location>=0){const ge=j[oe];let ye=q[oe];if(ye===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),ge===void 0||ge.attribute!==ye||ye&&ge.data!==ye.data)return!0;$++}return a.attributesNum!==$||a.index!==O}function x(P,C,D,O){const j={},q=C.attributes;let $=0;const te=D.getAttributes();for(const oe in te)if(te[oe].location>=0){let ge=q[oe];ge===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));const ye={};ye.attribute=ge,ge&&ge.data&&(ye.data=ge.data),j[oe]=ye,$++}a.attributes=j,a.attributesNum=$,a.index=O}function M(){const P=a.newAttributes;for(let C=0,D=P.length;C<D;C++)P[C]=0}function g(P){h(P,0)}function h(P,C){const D=a.newAttributes,O=a.enabledAttributes,j=a.attributeDivisors;D[P]=1,O[P]===0&&(n.enableVertexAttribArray(P),O[P]=1),j[P]!==C&&(n.vertexAttribDivisor(P,C),j[P]=C)}function _(){const P=a.newAttributes,C=a.enabledAttributes;for(let D=0,O=C.length;D<O;D++)C[D]!==P[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function y(P,C,D,O,j,q,$){$===!0?n.vertexAttribIPointer(P,C,D,j,q):n.vertexAttribPointer(P,C,D,O,j,q)}function b(P,C,D,O){M();const j=O.attributes,q=D.getAttributes(),$=C.defaultAttributeValues;for(const te in q){const oe=q[te];if(oe.location>=0){let pe=j[te];if(pe===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),pe!==void 0){const ge=pe.normalized,ye=pe.itemSize,Ue=e.get(pe);if(Ue===void 0)continue;const be=Ue.buffer,ke=Ue.type,re=Ue.bytesPerElement,V=ke===n.INT||ke===n.UNSIGNED_INT||pe.gpuType===vc;if(pe.isInterleavedBufferAttribute){const ie=pe.data,fe=ie.stride,Pe=pe.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<oe.locationSize;Re++)h(oe.location+Re,ie.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<oe.locationSize;Re++)g(oe.location+Re);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Re=0;Re<oe.locationSize;Re++)y(oe.location+Re,ye/oe.locationSize,ke,ge,fe*re,(Pe+ye/oe.locationSize*Re)*re,V)}else{if(pe.isInstancedBufferAttribute){for(let ie=0;ie<oe.locationSize;ie++)h(oe.location+ie,pe.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ie=0;ie<oe.locationSize;ie++)g(oe.location+ie);n.bindBuffer(n.ARRAY_BUFFER,be);for(let ie=0;ie<oe.locationSize;ie++)y(oe.location+ie,ye/oe.locationSize,ke,ge,ye*re,ye/oe.locationSize*ie*re,V)}}else if($!==void 0){const ge=$[te];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(oe.location,ge);break;case 3:n.vertexAttrib3fv(oe.location,ge);break;case 4:n.vertexAttrib4fv(oe.location,ge);break;default:n.vertexAttrib1fv(oe.location,ge)}}}}_()}function E(){A();for(const P in i){const C=i[P];for(const D in C){const O=C[D];for(const j in O){const q=O[j];for(const $ in q)d(q[$].object),delete q[$];delete O[j]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;const C=i[P.id];for(const D in C){const O=C[D];for(const j in O){const q=O[j];for(const $ in q)d(q[$].object),delete q[$];delete O[j]}}delete i[P.id]}function T(P){for(const C in i){const D=i[C];for(const O in D){const j=D[O];if(j[P.id]===void 0)continue;const q=j[P.id];for(const $ in q)d(q[$].object),delete q[$];delete j[P.id]}}}function w(P){for(const C in i){const D=i[C],O=P.isInstancedMesh===!0?P.id:0,j=D[O];if(j!==void 0){for(const q in j){const $=j[q];for(const te in $)d($[te].object),delete $[te];delete j[q]}delete D[O],Object.keys(D).length===0&&delete i[C]}}}function A(){I(),o=!0,a!==s&&(a=s,u(a.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:A,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:g,disableUnusedAttributes:_}}function vM(n,e,t){let i;function s(l){i=l}function a(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function c(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];t.update(p,i,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=c}function MM(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==rn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(T){const w=T===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Xt&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==pn&&!w)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=l(u);d!==u&&(ze("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:E,samples:S}}function yM(n){const e=this;let t=null,i=0,s=!1,a=!1;const o=new oi,c=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,m){const x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,h=n.get(f);if(!s||x===null||x.length===0||a&&!g)a?d(null):u();else{const _=a?0:i,y=_*4;let b=h.clippingState||null;l.value=b,b=d(x,p,y,m);for(let E=0;E!==y;++E)b[E]=t[E];h.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,p,m,x){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=l.value,x!==!0||g===null){const h=m+M*4,_=p.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<h)&&(g=new Float32Array(h));for(let y=0,b=m;y!==M;++y,b+=4)o.copy(f[y]).applyMatrix4(_,c),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}const Yn=4,id=[.125,.215,.35,.446,.526,.582],di=20,bM=256,hs=new fh,sd=new Je;let ka=null,ja=0,za=0,Ga=!1;const wM=new K;class rd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:o=256,position:c=wM}=a;ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,ja,za),this._renderer.xr.enabled=Ga,e.scissorTest=!1,ki(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:Ln,format:rn,colorSpace:Lr,depthBuffer:!1},s=ad(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=SM(a)),this._blurMaterial=TM(a,e,t),this._ggxMaterial=EM(a,e,t)}return s}_compileMaterial(e){const t=new xt(new Ot,e);this._renderer.compile(t,hs)}_sceneToCubeUV(e,t,i,s,a){const l=new Gt(90,1,t,i),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(sd),f.toneMapping=xn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new bi,new Kn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let h=!1;const _=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,h=!0):(g.color.copy(sd),h=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(l.up.set(0,u[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[y],a.y,a.z)):b===1?(l.up.set(0,0,u[y]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[y],a.z)):(l.up.set(0,u[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[y]));const E=this._cubeSize;ki(s,b*E,y>2?E:0,E,E),f.setRenderTarget(s),h&&f.render(M,l),f.render(e,l)}f.toneMapping=m,f.autoClear=p,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Mi||e.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());const a=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const c=a.uniforms;c.envMap.value=e;const l=this._cubeSize;ki(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,u=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),f=Math.sqrt(u*u-d*d),p=0+u*1.25,m=f*p,{_lodMax:x}=this,M=this._sizeLods[i],g=3*M*(i>x-Yn?i-x+Yn:0),h=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=x-t,ki(a,g,h,3*M,2*M),s.setRenderTarget(a),s.render(c,hs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=x-i,ki(e,g,h,3*M,2*M),s.setRenderTarget(e),s.render(c,hs)}_blur(e,t,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",a),this._halfBlur(o,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,o,c){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");const d=3,f=this._lodMeshes[s];f.material=u;const p=u.uniforms,m=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*di-1),M=a/x,g=isFinite(a)?1+Math.floor(d*M):di;g>di&&ze(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${di}`);const h=[];let _=0;for(let T=0;T<di;++T){const w=T/M,A=Math.exp(-w*w/2);h.push(A),T===0?_+=A:T<g&&(_+=2*A)}for(let T=0;T<h.length;T++)h[T]=h[T]/_;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=h,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:y}=this;p.dTheta.value=x,p.mipInt.value=y-i;const b=this._sizeLods[s],E=3*b*(s>y-Yn?s-y+Yn:0),S=4*(this._cubeSize-b);ki(t,E,S,3*b,2*b),l.setRenderTarget(t),l.render(f,hs)}}function SM(n){const e=[],t=[],i=[];let s=n;const a=n-Yn+1+id.length;for(let o=0;o<a;o++){const c=Math.pow(2,s);e.push(c);let l=1/c;o>n-Yn?l=id[o-n+Yn-1]:o===0&&(l=0),t.push(l);const u=1/(c-2),d=-u,f=1+u,p=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,x=6,M=3,g=2,h=1,_=new Float32Array(M*x*m),y=new Float32Array(g*x*m),b=new Float32Array(h*x*m);for(let S=0;S<m;S++){const T=S%3*2/3-1,w=S>2?0:-1,A=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];_.set(A,M*x*S),y.set(p,g*x*S);const I=[S,S,S,S,S,S];b.set(I,h*x*S)}const E=new Ot;E.setAttribute("position",new jt(_,M)),E.setAttribute("uv",new jt(y,g)),E.setAttribute("faceIndex",new jt(b,h)),i.push(new xt(E,null)),s>Yn&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function ad(n,e,t){const i=new gn(n,e,t);return i.texture.mapping=kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ki(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function EM(n,e,t){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function TM(n,e,t){const i=new Float32Array(di),s=new K(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function od(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hr(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function cd(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hr(),fragmentShader:`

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
	`}class gh extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),a=new Mn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Nn});a.uniforms.tEquirect.value=t;const o=new xt(s,a),c=t.minFilter;return t.minFilter===hi&&(t.minFilter=Ft),new Lg(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(a)}}function AM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?o(p):a(p)}function a(p){if(p&&p.isTexture){const m=p.mapping;if(m===ua||m===ha)if(e.has(p)){const x=e.get(p).texture;return c(x,p.mapping)}else{const x=p.image;if(x&&x.height>0){const M=new gh(x.height);return M.fromEquirectangularTexture(n,p),e.set(p,M),p.addEventListener("dispose",u),c(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const m=p.mapping,x=m===ua||m===ha,M=m===Mi||m===Yi;if(x||M){let g=t.get(p);const h=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new rd(n)),g=x?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{const _=p.image;return x&&_&&_.height>0||M&&_&&l(_)?(i===null&&(i=new rd(n)),g=x?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",d),g.texture):null}}}return p}function c(p,m){return m===ua?p.mapping=Mi:m===ha&&(p.mapping=Yi),p}function l(p){let m=0;const x=6;for(let M=0;M<x;M++)p[M]!==void 0&&m++;return m===x}function u(p){const m=p.target;m.removeEventListener("dispose",u);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function d(p){const m=p.target;m.removeEventListener("dispose",d);const x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function RM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function CM(n,e,t,i){const s={},a=new WeakMap;function o(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];const m=a.get(p);m&&(e.remove(m),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)e.update(p[m],n.ARRAY_BUFFER)}function u(f){const p=[],m=f.index,x=f.attributes.position;let M=0;if(x===void 0)return;if(m!==null){const _=m.array;M=m.version;for(let y=0,b=_.length;y<b;y+=3){const E=_[y+0],S=_[y+1],T=_[y+2];p.push(E,S,S,T,T,E)}}else{const _=x.array;M=x.version;for(let y=0,b=_.length/3-1;y<b;y+=3){const E=y+0,S=y+1,T=y+2;p.push(E,S,S,T,T,E)}}const g=new(x.count>=65535?rh:sh)(p,1);g.version=M;const h=a.get(f);h&&e.remove(h),a.set(f,g)}function d(f){const p=a.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&u(f)}else u(f);return a.get(f)}return{get:c,update:l,getWireframeAttribute:d}}function NM(n,e,t){let i;function s(f){i=f}let a,o;function c(f){a=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,a,f*o),t.update(p,i,1)}function u(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,a,f*o,m),t.update(p,i,m))}function d(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,f,0,m);let M=0;for(let g=0;g<m;g++)M+=p[g];t.update(M,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function PM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(a/3);break;case n.LINES:t.lines+=c*(a/2);break;case n.LINE_STRIP:t.lines+=c*(a-1);break;case n.LINE_LOOP:t.lines+=c*a;break;case n.POINTS:t.points+=c*a;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function LM(n,e,t){const i=new WeakMap,s=new gt;function a(o,c,l){const u=o.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=d!==void 0?d.length:0;let p=i.get(c);if(p===void 0||p.count!==f){let A=function(){T.dispose(),i.delete(c),c.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();const m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],h=c.morphAttributes.normal||[],_=c.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),M===!0&&(y=3);let b=c.attributes.position.count*y,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*E*4*f),T=new eh(S,b,E,f);T.type=pn,T.needsUpdate=!0;const w=y*4;for(let I=0;I<f;I++){const P=g[I],C=h[I],D=_[I],O=b*E*4*I;for(let j=0;j<P.count;j++){const q=j*w;m===!0&&(s.fromBufferAttribute(P,j),S[O+q+0]=s.x,S[O+q+1]=s.y,S[O+q+2]=s.z,S[O+q+3]=0),x===!0&&(s.fromBufferAttribute(C,j),S[O+q+4]=s.x,S[O+q+5]=s.y,S[O+q+6]=s.z,S[O+q+7]=0),M===!0&&(s.fromBufferAttribute(D,j),S[O+q+8]=s.x,S[O+q+9]=s.y,S[O+q+10]=s.z,S[O+q+11]=D.itemSize===4?s.w:1)}}p={count:f,texture:T,size:new tt(b,E)},i.set(c,p),c.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<u.length;M++)m+=u[M];const x=c.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:a}}function IM(n,e,t,i,s){let a=new WeakMap;function o(u){const d=s.render.frame,f=u.geometry,p=e.get(u,f);if(a.get(p)!==d&&(e.update(p),a.set(p,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),a.get(u)!==d&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),a.set(u,d))),u.isSkinnedMesh){const m=u.skeleton;a.get(m)!==d&&(m.update(),a.set(m,d))}return p}function c(){a=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:c}}const DM={[Bu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[zu]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[Gu]:"CUSTOM_TONE_MAPPING"};function FM(n,e,t,i,s,a){const o=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,depthTexture:s?new Ki(e,t):void 0}),c=new gn(e,t,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Ot;l.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ct([0,2,0,0,2,0],2));const u=new Ag({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(l,u),f=new fh(-1,1,1,-1,0,1);let p=null,m=null,x=!1,M,g=null,h=[],_=!1;this.setSize=function(y,b){o.setSize(y,b),c.setSize(y,b);for(let E=0;E<h.length;E++){const S=h[E];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){h=y,_=h.length>0&&h[0].isRenderPass===!0;const b=o.width,E=o.height;for(let S=0;S<h.length;S++){const T=h[S];T.setSize&&T.setSize(b,E)}},this.begin=function(y,b){if(x||y.toneMapping===xn&&h.length===0)return!1;if(g=b,b!==null){const E=b.width,S=b.height;(o.width!==E||o.height!==S)&&this.setSize(E,S)}return _===!1&&y.setRenderTarget(o),M=y.toneMapping,y.toneMapping=xn,!0},this.hasRenderPass=function(){return _},this.end=function(y,b){y.toneMapping=M,x=!0;let E=o,S=c;for(let T=0;T<h.length;T++){const w=h[T];if(w.enabled!==!1&&(w.render(y,S,E,b),w.needsSwap!==!1)){const A=E;E=S,S=A}}if(p!==y.outputColorSpace||m!==y.toneMapping){p=y.outputColorSpace,m=y.toneMapping,u.defines={},Qe.getTransfer(p)===at&&(u.defines.SRGB_TRANSFER="");const T=DM[m];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(g),y.render(d,f),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),l.dispose(),u.dispose()}}const _h=new Ut,Qo=new Ki(1,1),vh=new eh,Mh=new rg,yh=new oh,ld=[],dd=[],ud=new Float32Array(16),hd=new Float32Array(9),fd=new Float32Array(4);function ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=ld[s];if(a===void 0&&(a=new Float32Array(s),ld[s]=a),e!==0){i.toArray(a,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(a,c)}return a}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vr(n,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function UM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function BM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function kM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function jM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),Tt(t,i)}}function zM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),Tt(t,i)}}function GM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,i))return;ud.set(i),n.uniformMatrix4fv(this.addr,!1,ud),Tt(t,i)}}function HM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function VM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function WM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function $M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function XM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function YM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function KM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function ZM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Qo.compareFunction=t.isReversedDepthBuffer()?Tc:Ec,a=Qo):a=_h,t.setTexture2D(e||a,s)}function JM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mh,s)}function QM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yh,s)}function ey(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vh,s)}function ty(n){switch(n){case 5126:return UM;case 35664:return OM;case 35665:return BM;case 35666:return kM;case 35674:return jM;case 35675:return zM;case 35676:return GM;case 5124:case 35670:return HM;case 35667:case 35671:return VM;case 35668:case 35672:return WM;case 35669:case 35673:return $M;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return ey}}function ny(n,e){n.uniform1fv(this.addr,e)}function iy(n,e){const t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function sy(n,e){const t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function ry(n,e){const t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function ay(n,e){const t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function oy(n,e){const t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cy(n,e){const t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ly(n,e){n.uniform1iv(this.addr,e)}function dy(n,e){n.uniform2iv(this.addr,e)}function uy(n,e){n.uniform3iv(this.addr,e)}function hy(n,e){n.uniform4iv(this.addr,e)}function fy(n,e){n.uniform1uiv(this.addr,e)}function py(n,e){n.uniform2uiv(this.addr,e)}function my(n,e){n.uniform3uiv(this.addr,e)}function xy(n,e){n.uniform4uiv(this.addr,e)}function gy(n,e,t){const i=this.cache,s=e.length,a=Vr(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));let o;this.type===n.SAMPLER_2D_SHADOW?o=Qo:o=_h;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,a[c])}function _y(n,e,t){const i=this.cache,s=e.length,a=Vr(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mh,a[o])}function vy(n,e,t){const i=this.cache,s=e.length,a=Vr(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yh,a[o])}function My(n,e,t){const i=this.cache,s=e.length,a=Vr(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vh,a[o])}function yy(n){switch(n){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return dy;case 35668:case 35672:return uy;case 35669:case 35673:return hy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}class by{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ty(t.type)}}class wy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yy(t.type)}}class Sy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const c=s[a];c.setValue(e,t[c.id],i)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function pd(n,e){n.seq.push(e),n.map[e.id]=e}function Ey(n,e,t){const i=n.name,s=i.length;for(Ha.lastIndex=0;;){const a=Ha.exec(i),o=Ha.lastIndex;let c=a[1];const l=a[2]==="]",u=a[3];if(l&&(c=c|0),u===void 0||u==="["&&o+2===s){pd(t,u===void 0?new by(c,n,e):new wy(c,n,e));break}else{let f=t.map[c];f===void 0&&(f=new Sy(c),pd(t,f)),t=f}}}class Sr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);Ey(c,l,this)}const s=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,o=t.length;a!==o;++a){const c=t[a],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function md(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ty=37297;let Ay=0;function Ry(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const xd=new He;function Cy(n){Qe._getMatrix(xd,Qe.workingColorSpace,n);const e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Ir:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Ry(n.getShaderSource(e),c)}else return a}function Ny(n,e){const t=Cy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Py={[Bu]:"Linear",[ku]:"Reinhard",[ju]:"Cineon",[zu]:"ACESFilmic",[Hu]:"AgX",[Vu]:"Neutral",[Gu]:"Custom"};function Ly(n,e){const t=Py[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ur=new K;function Iy(){Qe.getLuminanceCoefficients(ur);const n=ur.x.toFixed(4),e=ur.y.toFixed(4),t=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Fy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Uy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),o=a.name;let c=1;a.type===n.FLOAT_MAT2&&(c=2),a.type===n.FLOAT_MAT3&&(c=3),a.type===n.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function ys(n){return n!==""}function _d(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(n){return n.replace(Oy,ky)}const By=new Map;function ky(n,e){let t=Xe[e];if(t===void 0){const i=By.get(e);if(i!==void 0)t=Xe[i],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ec(t)}const jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(n){return n.replace(jy,zy)}function zy(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function yd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Gy={[vr]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Hy(n){return Gy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vy={[Mi]:"ENVMAP_TYPE_CUBE",[Yi]:"ENVMAP_TYPE_CUBE",[kr]:"ENVMAP_TYPE_CUBE_UV"};function Wy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Vy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const $y={[Yi]:"ENVMAP_MODE_REFRACTION"};function Xy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$y[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qy={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[Bx]:"ENVMAP_BLENDING_MIX",[kx]:"ENVMAP_BLENDING_ADD"};function Yy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ky(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Zy(n,e,t,i){const s=n.getContext(),a=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=Hy(t),u=Wy(t),d=Xy(t),f=Yy(t),p=Ky(t),m=Dy(t),x=Fy(a),M=s.createProgram();let g,h,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ys).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ys).join(`
`),h.length>0&&(h+=`
`)):(g=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),h=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xn?"#define TONE_MAPPING":"",t.toneMapping!==xn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==xn?Ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),Iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),o=ec(o),o=_d(o,t),o=vd(o,t),c=ec(c),c=_d(c,t),c=vd(c,t),o=Md(o),c=Md(c),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=_+g+o,b=_+h+c,E=md(s,s.VERTEX_SHADER,y),S=md(s,s.FRAGMENT_SHADER,b);s.attachShader(M,E),s.attachShader(M,S),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function T(P){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(S)||"",j=C.trim(),q=D.trim(),$=O.trim();let te=!0,oe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,E,S);else{const pe=gd(s,E,"vertex"),ge=gd(s,S,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+pe+`
`+ge)}else j!==""?ze("WebGLProgram: Program Info Log:",j):(q===""||$==="")&&(oe=!1);oe&&(P.diagnostics={runnable:te,programLog:j,vertexShader:{log:q,prefix:g},fragmentShader:{log:$,prefix:h}})}s.deleteShader(E),s.deleteShader(S),w=new Sr(s,M),A=Uy(s,M)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(M,Ty)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ay++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=S,this}let Jy=0;class Qy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new e1(e),t.set(e,i)),i}}class e1{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}}function t1(n){return n===yi||n===Nr||n===Pr}function n1(n,e,t,i,s,a){const o=new th,c=new Qy,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer;let p=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function M(w,A,I,P,C,D){const O=P.fog,j=C.geometry,q=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,$=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,te=e.get(w.envMap||q,$),oe=te&&te.mapping===kr?te.image.height:null,pe=m[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&ze("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ge=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=ge!==void 0?ge.length:0;let Ue=0;j.morphAttributes.position!==void 0&&(Ue=1),j.morphAttributes.normal!==void 0&&(Ue=2),j.morphAttributes.color!==void 0&&(Ue=3);let be,ke,re,V;if(pe){const Le=fn[pe];be=Le.vertexShader,ke=Le.fragmentShader}else{be=w.vertexShader,ke=w.fragmentShader;const Le=c.getVertexShaderStage(w),vt=c.getFragmentShaderStage(w);c.update(w,Le,vt),re=Le.id,V=vt.id}const ie=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Pe=C.isInstancedMesh===!0,Re=C.isBatchedMesh===!0,Ye=!!w.map,Ge=!!w.matcap,Ke=!!te,$e=!!w.aoMap,Ve=!!w.lightMap,ot=!!w.bumpMap&&w.wireframe===!1,ht=!!w.normalMap,ve=!!w.displacementMap,xe=!!w.emissiveMap,je=!!w.metalnessMap,ae=!!w.roughnessMap,N=w.anisotropy>0,ee=w.clearcoat>0,Y=w.dispersion>0,R=w.iridescence>0,v=w.sheen>0,F=w.transmission>0,B=N&&!!w.anisotropyMap,z=ee&&!!w.clearcoatMap,Z=ee&&!!w.clearcoatNormalMap,W=ee&&!!w.clearcoatRoughnessMap,k=R&&!!w.iridescenceMap,H=R&&!!w.iridescenceThicknessMap,se=v&&!!w.sheenColorMap,ue=v&&!!w.sheenRoughnessMap,ce=!!w.specularMap,le=!!w.specularColorMap,me=!!w.specularIntensityMap,we=F&&!!w.transmissionMap,De=F&&!!w.thicknessMap,G=!!w.gradientMap,Me=!!w.alphaMap,de=w.alphaTest>0,_e=!!w.alphaHash,Ae=!!w.extensions;let he=xn;w.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(he=n.toneMapping);const Fe={shaderID:pe,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:ke,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:V,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Re,batchingColor:Re&&C._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&C.instanceColor!==null,instancingMorph:Pe&&C.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Ye,matcap:Ge,envMap:Ke,envMapMode:Ke&&te.mapping,envMapCubeUVHeight:oe,aoMap:$e,lightMap:Ve,bumpMap:ot,normalMap:ht,displacementMap:ve,emissiveMap:xe,normalMapObjectSpace:ht&&w.normalMapType===Gx,normalMapTangentSpace:ht&&w.normalMapType===Ko,packedNormalMap:ht&&w.normalMapType===Ko&&t1(w.normalMap.format),metalnessMap:je,roughnessMap:ae,anisotropy:N,anisotropyMap:B,clearcoat:ee,clearcoatMap:z,clearcoatNormalMap:Z,clearcoatRoughnessMap:W,dispersion:Y,iridescence:R,iridescenceMap:k,iridescenceThicknessMap:H,sheen:v,sheenColorMap:se,sheenRoughnessMap:ue,specularMap:ce,specularColorMap:le,specularIntensityMap:me,transmission:F,transmissionMap:we,thicknessMap:De,gradientMap:G,opaque:w.transparent===!1&&w.blending===Gi&&w.alphaToCoverage===!1,alphaMap:Me,alphaTest:de,alphaHash:_e,combine:w.combine,mapUv:Ye&&x(w.map.channel),aoMapUv:$e&&x(w.aoMap.channel),lightMapUv:Ve&&x(w.lightMap.channel),bumpMapUv:ot&&x(w.bumpMap.channel),normalMapUv:ht&&x(w.normalMap.channel),displacementMapUv:ve&&x(w.displacementMap.channel),emissiveMapUv:xe&&x(w.emissiveMap.channel),metalnessMapUv:je&&x(w.metalnessMap.channel),roughnessMapUv:ae&&x(w.roughnessMap.channel),anisotropyMapUv:B&&x(w.anisotropyMap.channel),clearcoatMapUv:z&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:H&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ue&&x(w.sheenRoughnessMap.channel),specularMapUv:ce&&x(w.specularMap.channel),specularColorMapUv:le&&x(w.specularColorMap.channel),specularIntensityMapUv:me&&x(w.specularIntensityMap.channel),transmissionMapUv:we&&x(w.transmissionMap.channel),thicknessMapUv:De&&x(w.thicknessMap.channel),alphaMapUv:Me&&x(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ht||N),vertexNormals:!!j.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!j.attributes.uv&&(Ye||Me),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||j.attributes.normal===void 0&&ht===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ue,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Ye&&w.map.isVideoTexture===!0&&Qe.getTransfer(w.map.colorSpace)===at,decodeVideoTextureEmissive:xe&&w.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(w.emissiveMap.colorSpace)===at,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Tn,flipSided:w.side===Ht,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ae&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&w.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function g(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)A.push(I),A.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(h(A,w),_(A,w),A.push(n.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function h(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function _(w,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function y(w){const A=m[w.type];let I;if(A){const P=fn[A];I=Sg.clone(P.uniforms)}else I=w.uniforms;return I}function b(w,A){let I=d.get(A);return I!==void 0?++I.usedTimes:(I=new Zy(n,A,w,s),u.push(I),d.set(A,I)),I}function E(w){if(--w.usedTimes===0){const A=u.indexOf(w);u[A]=u[u.length-1],u.pop(),d.delete(w.cacheKey),w.destroy()}}function S(w){c.remove(w)}function T(){c.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:E,releaseShaderCache:S,programs:u,dispose:T}}function i1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function s1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wd(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function c(p,m,x,M,g,h){let _=n[e];return _===void 0?(_={id:p.id,object:p,geometry:m,material:x,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:g,group:h},n[e]=_):(_.id=p.id,_.object=p,_.geometry=m,_.material=x,_.materialVariant=o(p),_.groupOrder=M,_.renderOrder=p.renderOrder,_.z=g,_.group=h),e++,_}function l(p,m,x,M,g,h){const _=c(p,m,x,M,g,h);x.transmission>0?i.push(_):x.transparent===!0?s.push(_):t.push(_)}function u(p,m,x,M,g,h){const _=c(p,m,x,M,g,h);x.transmission>0?i.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function d(p,m,x){t.length>1&&t.sort(p||s1),i.length>1&&i.sort(m||bd),s.length>1&&s.sort(m||bd),x&&(t.reverse(),i.reverse(),s.reverse())}function f(){for(let p=e,m=n.length;p<m;p++){const x=n[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:u,finish:f,sort:d}}function r1(){let n=new WeakMap;function e(i,s){const a=n.get(i);let o;return a===void 0?(o=new wd,n.set(i,[o])):s>=a.length?(o=new wd,a.push(o)):o=a[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function a1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Je};break;case"SpotLight":t={position:new K,direction:new K,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function o1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let c1=0;function l1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d1(n){const e=new a1,t=o1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const s=new K,a=new _t,o=new _t;function c(u){let d=0,f=0,p=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let m=0,x=0,M=0,g=0,h=0,_=0,y=0,b=0,E=0,S=0,T=0;u.sort(l1);for(let A=0,I=u.length;A<I;A++){const P=u[A],C=P.color,D=P.intensity,O=P.distance;let j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yi?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=C.r*D,f+=C.g*D,p+=C.b*D;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],D);T++}else if(P.isDirectionalLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=P.shadow.matrix,_++}i.directional[m]=q,m++}else if(P.isSpotLight){const q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(C).multiplyScalar(D),q.distance=O,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[M]=q;const $=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,$.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[M]=$.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.spotShadow[M]=te,i.spotShadowMap[M]=j,b++}M++}else if(P.isRectAreaLight){const q=e.get(P);q.color.copy(C).multiplyScalar(D),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=q,g++}else if(P.isPointLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,i.pointShadow[x]=te,i.pointShadowMap[x]=j,i.pointShadowMatrix[x]=P.shadow.matrix,y++}i.point[x]=q,x++}else if(P.isHemisphereLight){const q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(D),q.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[h]=q,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;const w=i.hash;(w.directionalLength!==m||w.pointLength!==x||w.spotLength!==M||w.rectAreaLength!==g||w.hemiLength!==h||w.numDirectionalShadows!==_||w.numPointShadows!==y||w.numSpotShadows!==b||w.numSpotMaps!==E||w.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=g,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,w.directionalLength=m,w.pointLength=x,w.spotLength=M,w.rectAreaLength=g,w.hemiLength=h,w.numDirectionalShadows=_,w.numPointShadows=y,w.numSpotShadows=b,w.numSpotMaps=E,w.numLightProbes=T,i.version=c1++)}function l(u,d){let f=0,p=0,m=0,x=0,M=0;const g=d.matrixWorldInverse;for(let h=0,_=u.length;h<_;h++){const y=u[h];if(y.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),a.copy(y.matrixWorld),a.premultiply(g),o.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){const b=i.hemi[M];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),M++}}}return{setup:c,setupView:l,state:i}}function Sd(n){const e=new d1(n),t=[],i=[],s=[];function a(p){f.camera=p,t.length=0,i.length=0,s.length=0}function o(p){t.push(p)}function c(p){i.push(p)}function l(p){s.push(p)}function u(){e.setup(t)}function d(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:u,setupLightsView:d,pushLight:o,pushShadow:c,pushLightProbeGrid:l}}function u1(n){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let c;return o===void 0?(c=new Sd(n),e.set(s,[c])):a>=o.length?(c=new Sd(n),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`,p1=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],m1=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ed=new _t,fs=new K,Va=new K;function x1(n,e,t){let i=new Rc;const s=new tt,a=new tt,o=new gt,c=new Rg,l=new Cg,u={},d=t.maxTextureSize,f={[Zn]:Ht,[Ht]:Zn,[Tn]:Tn},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:h1,fragmentShader:f1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ot;x.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new xt(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let h=this.type;this.render=function(S,T,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===vx&&(ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=vr);const A=n.getRenderTarget(),I=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Nn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const D=h!==this.type;D&&T.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(j=>j.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,j=S.length;O<j;O++){const q=S[O],$=q.shadow;if($===void 0){ze("WebGLShadowMap:",q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const te=$.getFrameExtents();s.multiply(te),a.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/te.x),s.x=a.x*te.x,$.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/te.y),s.y=a.y*te.y,$.mapSize.y=a.y));const oe=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=oe,$.map===null||D===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ms){if(q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gn(s.x,s.y,{format:yi,type:Ln,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),$.map.texture.name=q.name+".shadowMap",$.map.depthTexture=new Ki(s.x,s.y,pn),$.map.depthTexture.name=q.name+".shadowMapDepth",$.map.depthTexture.format=In,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt}else q.isPointLight?($.map=new gh(s.x),$.map.depthTexture=new bg(s.x,vn)):($.map=new gn(s.x,s.y),$.map.depthTexture=new Ki(s.x,s.y,vn)),$.map.depthTexture.name=q.name+".shadowMap",$.map.depthTexture.format=In,this.type===vr?($.map.depthTexture.compareFunction=oe?Tc:Ec,$.map.depthTexture.minFilter=Ft,$.map.depthTexture.magFilter=Ft):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt);$.camera.updateProjectionMatrix()}const pe=$.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<pe;ge++){if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,ge),n.clear();else{ge===0&&(n.setRenderTarget($.map),n.clear());const ye=$.getViewport(ge);o.set(a.x*ye.x,a.y*ye.y,a.x*ye.z,a.y*ye.w),C.viewport(o)}if(q.isPointLight){const ye=$.camera,Ue=$.matrix,be=q.distance||ye.far;be!==ye.far&&(ye.far=be,ye.updateProjectionMatrix()),fs.setFromMatrixPosition(q.matrixWorld),ye.position.copy(fs),Va.copy(ye.position),Va.add(p1[ge]),ye.up.copy(m1[ge]),ye.lookAt(Va),ye.updateMatrixWorld(),Ue.makeTranslation(-fs.x,-fs.y,-fs.z),Ed.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ed,ye.coordinateSystem,ye.reversedDepth)}else $.updateMatrices(q);i=$.getFrustum(),b(T,w,$.camera,q,this.type)}$.isPointLightShadow!==!0&&this.type===Ms&&_($,w),$.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(A,I,P)};function _(S,T){const w=e.update(M);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gn(s.x,s.y,{format:yi,type:Ln})),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,w,p,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,w,m,M,null)}function y(S,T,w,A){let I=null;const P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)I=P;else if(I=w.isPointLight===!0?l:c,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const C=I.uuid,D=T.uuid;let O=u[C];O===void 0&&(O={},u[C]=O);let j=O[D];j===void 0&&(j=I.clone(),O[D]=j,T.addEventListener("dispose",E)),I=j}if(I.visible=T.visible,I.wireframe=T.wireframe,A===Ms?I.side=T.shadowSide!==null?T.shadowSide:T.side:I.side=T.shadowSide!==null?T.shadowSide:f[T.side],I.alphaMap=T.alphaMap,I.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,I.map=T.map,I.clipShadows=T.clipShadows,I.clippingPlanes=T.clippingPlanes,I.clipIntersection=T.clipIntersection,I.displacementMap=T.displacementMap,I.displacementScale=T.displacementScale,I.displacementBias=T.displacementBias,I.wireframeLinewidth=T.wireframeLinewidth,I.linewidth=T.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const C=n.properties.get(I);C.light=w}return I}function b(S,T,w,A,I){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ms)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const D=e.update(S),O=S.material;if(Array.isArray(O)){const j=D.groups;for(let q=0,$=j.length;q<$;q++){const te=j[q],oe=O[te.materialIndex];if(oe&&oe.visible){const pe=y(S,oe,A,I);S.onBeforeShadow(n,S,T,w,D,pe,te),n.renderBufferDirect(w,null,D,pe,S,te),S.onAfterShadow(n,S,T,w,D,pe,te)}}}else if(O.visible){const j=y(S,O,A,I);S.onBeforeShadow(n,S,T,w,D,j,null),n.renderBufferDirect(w,null,D,j,S,null),S.onAfterShadow(n,S,T,w,D,j,null)}}const C=S.children;for(let D=0,O=C.length;D<O;D++)b(C[D],T,w,A,I)}function E(S){S.target.removeEventListener("dispose",E);for(const w in u){const A=u[w],I=S.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function g1(n,e){function t(){let G=!1;const Me=new gt;let de=null;const _e=new gt(0,0,0,0);return{setMask:function(Ae){de!==Ae&&!G&&(n.colorMask(Ae,Ae,Ae,Ae),de=Ae)},setLocked:function(Ae){G=Ae},setClear:function(Ae,he,Fe,Le,vt){vt===!0&&(Ae*=Le,he*=Le,Fe*=Le),Me.set(Ae,he,Fe,Le),_e.equals(Me)===!1&&(n.clearColor(Ae,he,Fe,Le),_e.copy(Me))},reset:function(){G=!1,de=null,_e.set(-1,0,0,0)}}}function i(){let G=!1,Me=!1,de=null,_e=null,Ae=null;return{setReversed:function(he){if(Me!==he){const Fe=e.get("EXT_clip_control");he?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Me=he;const Le=Ae;Ae=null,this.setClear(Le)}},getReversed:function(){return Me},setTest:function(he){he?ie(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(he){de!==he&&!G&&(n.depthMask(he),de=he)},setFunc:function(he){if(Me&&(he=Jx[he]),_e!==he){switch(he){case uo:n.depthFunc(n.NEVER);break;case ho:n.depthFunc(n.ALWAYS);break;case fo:n.depthFunc(n.LESS);break;case qi:n.depthFunc(n.LEQUAL);break;case po:n.depthFunc(n.EQUAL);break;case mo:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=he}},setLocked:function(he){G=he},setClear:function(he){Ae!==he&&(Ae=he,Me&&(he=1-he),n.clearDepth(he))},reset:function(){G=!1,de=null,_e=null,Ae=null,Me=!1}}}function s(){let G=!1,Me=null,de=null,_e=null,Ae=null,he=null,Fe=null,Le=null,vt=null;return{setTest:function(ft){G||(ft?ie(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(ft){Me!==ft&&!G&&(n.stencilMask(ft),Me=ft)},setFunc:function(ft,on,cn){(de!==ft||_e!==on||Ae!==cn)&&(n.stencilFunc(ft,on,cn),de=ft,_e=on,Ae=cn)},setOp:function(ft,on,cn){(he!==ft||Fe!==on||Le!==cn)&&(n.stencilOp(ft,on,cn),he=ft,Fe=on,Le=cn)},setLocked:function(ft){G=ft},setClear:function(ft){vt!==ft&&(n.clearStencil(ft),vt=ft)},reset:function(){G=!1,Me=null,de=null,_e=null,Ae=null,he=null,Fe=null,Le=null,vt=null}}}const a=new t,o=new i,c=new s,l=new WeakMap,u=new WeakMap;let d={},f={},p={},m=new WeakMap,x=[],M=null,g=!1,h=null,_=null,y=null,b=null,E=null,S=null,T=null,w=new Je(0,0,0),A=0,I=!1,P=null,C=null,D=null,O=null,j=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,te=0;const oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(oe)[1]),$=te>=1):oe.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),$=te>=2);let pe=null,ge={};const ye=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),be=new gt().fromArray(ye),ke=new gt().fromArray(Ue);function re(G,Me,de,_e){const Ae=new Uint8Array(4),he=n.createTexture();n.bindTexture(G,he),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<de;Fe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(Me+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return he}const V={};V[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ie(n.DEPTH_TEST),o.setFunc(qi),ot(!1),ht(Tl),ie(n.CULL_FACE),$e(Nn);function ie(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function fe(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function Pe(G,Me){return p[G]!==Me?(n.bindFramebuffer(G,Me),p[G]=Me,G===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Me),G===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Re(G,Me){let de=x,_e=!1;if(G){de=m.get(Me),de===void 0&&(de=[],m.set(Me,de));const Ae=G.textures;if(de.length!==Ae.length||de[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Fe=Ae.length;he<Fe;he++)de[he]=n.COLOR_ATTACHMENT0+he;de.length=Ae.length,_e=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,_e=!0);_e&&n.drawBuffers(de)}function Ye(G){return M!==G?(n.useProgram(G),M=G,!0):!1}const Ge={[li]:n.FUNC_ADD,[yx]:n.FUNC_SUBTRACT,[bx]:n.FUNC_REVERSE_SUBTRACT};Ge[wx]=n.MIN,Ge[Sx]=n.MAX;const Ke={[Ex]:n.ZERO,[Tx]:n.ONE,[Ax]:n.SRC_COLOR,[co]:n.SRC_ALPHA,[Ix]:n.SRC_ALPHA_SATURATE,[Px]:n.DST_COLOR,[Cx]:n.DST_ALPHA,[Rx]:n.ONE_MINUS_SRC_COLOR,[lo]:n.ONE_MINUS_SRC_ALPHA,[Lx]:n.ONE_MINUS_DST_COLOR,[Nx]:n.ONE_MINUS_DST_ALPHA,[Dx]:n.CONSTANT_COLOR,[Fx]:n.ONE_MINUS_CONSTANT_COLOR,[Ux]:n.CONSTANT_ALPHA,[Ox]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(G,Me,de,_e,Ae,he,Fe,Le,vt,ft){if(G===Nn){g===!0&&(fe(n.BLEND),g=!1);return}if(g===!1&&(ie(n.BLEND),g=!0),G!==Mx){if(G!==h||ft!==I){if((_!==li||E!==li)&&(n.blendEquation(n.FUNC_ADD),_=li,E=li),ft)switch(G){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFunc(n.ONE,n.ONE);break;case Al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",G);break}else switch(G){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Al:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",G);break}y=null,b=null,S=null,T=null,w.set(0,0,0),A=0,h=G,I=ft}return}Ae=Ae||Me,he=he||de,Fe=Fe||_e,(Me!==_||Ae!==E)&&(n.blendEquationSeparate(Ge[Me],Ge[Ae]),_=Me,E=Ae),(de!==y||_e!==b||he!==S||Fe!==T)&&(n.blendFuncSeparate(Ke[de],Ke[_e],Ke[he],Ke[Fe]),y=de,b=_e,S=he,T=Fe),(Le.equals(w)===!1||vt!==A)&&(n.blendColor(Le.r,Le.g,Le.b,vt),w.copy(Le),A=vt),h=G,I=!1}function Ve(G,Me){G.side===Tn?fe(n.CULL_FACE):ie(n.CULL_FACE);let de=G.side===Ht;Me&&(de=!de),ot(de),G.blending===Gi&&G.transparent===!1?$e(Nn):$e(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),a.setMask(G.colorWrite);const _e=G.stencilWrite;c.setTest(_e),_e&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(G){P!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),P=G)}function ht(G){G!==gx?(ie(n.CULL_FACE),G!==C&&(G===Tl?n.cullFace(n.BACK):G===_x?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),C=G}function ve(G){G!==D&&($&&n.lineWidth(G),D=G)}function xe(G,Me,de){G?(ie(n.POLYGON_OFFSET_FILL),(O!==Me||j!==de)&&(O=Me,j=de,o.getReversed()&&(Me=-Me),n.polygonOffset(Me,de))):fe(n.POLYGON_OFFSET_FILL)}function je(G){G?ie(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function ae(G){G===void 0&&(G=n.TEXTURE0+q-1),pe!==G&&(n.activeTexture(G),pe=G)}function N(G,Me,de){de===void 0&&(pe===null?de=n.TEXTURE0+q-1:de=pe);let _e=ge[de];_e===void 0&&(_e={type:void 0,texture:void 0},ge[de]=_e),(_e.type!==G||_e.texture!==Me)&&(pe!==de&&(n.activeTexture(de),pe=de),n.bindTexture(G,Me||V[G]),_e.type=G,_e.texture=Me)}function ee(){const G=ge[pe];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Y(){try{n.compressedTexImage2D(...arguments)}catch(G){it("WebGLState:",G)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(G){it("WebGLState:",G)}}function v(){try{n.texSubImage2D(...arguments)}catch(G){it("WebGLState:",G)}}function F(){try{n.texSubImage3D(...arguments)}catch(G){it("WebGLState:",G)}}function B(){try{n.compressedTexSubImage2D(...arguments)}catch(G){it("WebGLState:",G)}}function z(){try{n.compressedTexSubImage3D(...arguments)}catch(G){it("WebGLState:",G)}}function Z(){try{n.texStorage2D(...arguments)}catch(G){it("WebGLState:",G)}}function W(){try{n.texStorage3D(...arguments)}catch(G){it("WebGLState:",G)}}function k(){try{n.texImage2D(...arguments)}catch(G){it("WebGLState:",G)}}function H(){try{n.texImage3D(...arguments)}catch(G){it("WebGLState:",G)}}function se(G){return f[G]!==void 0?f[G]:n.getParameter(G)}function ue(G,Me){f[G]!==Me&&(n.pixelStorei(G,Me),f[G]=Me)}function ce(G){be.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),be.copy(G))}function le(G){ke.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ke.copy(G))}function me(G,Me){let de=u.get(Me);de===void 0&&(de=new WeakMap,u.set(Me,de));let _e=de.get(G);_e===void 0&&(_e=n.getUniformBlockIndex(Me,G.name),de.set(G,_e))}function we(G,Me){const _e=u.get(Me).get(G);l.get(Me)!==_e&&(n.uniformBlockBinding(Me,_e,G.__bindingPointIndex),l.set(Me,_e))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},pe=null,ge={},p={},m=new WeakMap,x=[],M=null,g=!1,h=null,_=null,y=null,b=null,E=null,S=null,T=null,w=new Je(0,0,0),A=0,I=!1,P=null,C=null,D=null,O=null,j=null,be.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:ie,disable:fe,bindFramebuffer:Pe,drawBuffers:Re,useProgram:Ye,setBlending:$e,setMaterial:Ve,setFlipSided:ot,setCullFace:ht,setLineWidth:ve,setPolygonOffset:xe,setScissorTest:je,activeTexture:ae,bindTexture:N,unbindTexture:ee,compressedTexImage2D:Y,compressedTexImage3D:R,texImage2D:k,texImage3D:H,pixelStorei:ue,getParameter:se,updateUBOMapping:me,uniformBlockBinding:we,texStorage2D:Z,texStorage3D:W,texSubImage2D:v,texSubImage3D:F,compressedTexSubImage2D:B,compressedTexSubImage3D:z,scissor:ce,viewport:le,reset:De}}function _1(n,e,t,i,s,a,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new tt,d=new WeakMap,f=new Set;let p;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(R,v){return x?new OffscreenCanvas(R,v):Dr("canvas")}function g(R,v,F){let B=1;const z=Y(R);if((z.width>F||z.height>F)&&(B=F/Math.max(z.width,z.height)),B<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(B*z.width),W=Math.floor(B*z.height);p===void 0&&(p=M(Z,W));const k=v?M(Z,W):p;return k.width=Z,k.height=W,k.getContext("2d").drawImage(R,0,0,Z,W),ze("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+Z+"x"+W+")."),k}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),R;return R}function h(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,v,F,B,z,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W;B&&(W=e.get("EXT_texture_norm16"),W||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=v;if(v===n.RED&&(F===n.FLOAT&&(k=n.R32F),F===n.HALF_FLOAT&&(k=n.R16F),F===n.UNSIGNED_BYTE&&(k=n.R8),F===n.UNSIGNED_SHORT&&W&&(k=W.R16_EXT),F===n.SHORT&&W&&(k=W.R16_SNORM_EXT)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(k=n.R8UI),F===n.UNSIGNED_SHORT&&(k=n.R16UI),F===n.UNSIGNED_INT&&(k=n.R32UI),F===n.BYTE&&(k=n.R8I),F===n.SHORT&&(k=n.R16I),F===n.INT&&(k=n.R32I)),v===n.RG&&(F===n.FLOAT&&(k=n.RG32F),F===n.HALF_FLOAT&&(k=n.RG16F),F===n.UNSIGNED_BYTE&&(k=n.RG8),F===n.UNSIGNED_SHORT&&W&&(k=W.RG16_EXT),F===n.SHORT&&W&&(k=W.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(k=n.RG8UI),F===n.UNSIGNED_SHORT&&(k=n.RG16UI),F===n.UNSIGNED_INT&&(k=n.RG32UI),F===n.BYTE&&(k=n.RG8I),F===n.SHORT&&(k=n.RG16I),F===n.INT&&(k=n.RG32I)),v===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(k=n.RGB8UI),F===n.UNSIGNED_SHORT&&(k=n.RGB16UI),F===n.UNSIGNED_INT&&(k=n.RGB32UI),F===n.BYTE&&(k=n.RGB8I),F===n.SHORT&&(k=n.RGB16I),F===n.INT&&(k=n.RGB32I)),v===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),F===n.UNSIGNED_INT&&(k=n.RGBA32UI),F===n.BYTE&&(k=n.RGBA8I),F===n.SHORT&&(k=n.RGBA16I),F===n.INT&&(k=n.RGBA32I)),v===n.RGB&&(F===n.UNSIGNED_SHORT&&W&&(k=W.RGB16_EXT),F===n.SHORT&&W&&(k=W.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),v===n.RGBA){const H=Z?Ir:Qe.getTransfer(z);F===n.FLOAT&&(k=n.RGBA32F),F===n.HALF_FLOAT&&(k=n.RGBA16F),F===n.UNSIGNED_BYTE&&(k=H===at?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&W&&(k=W.RGBA16_EXT),F===n.SHORT&&W&&(k=W.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function E(R,v){let F;return R?v===null||v===vn||v===Rs?F=n.DEPTH24_STENCIL8:v===pn?F=n.DEPTH32F_STENCIL8:v===As&&(F=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vn||v===Rs?F=n.DEPTH_COMPONENT24:v===pn?F=n.DEPTH_COMPONENT32F:v===As&&(F=n.DEPTH_COMPONENT16),F}function S(R,v){return h(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Ft?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function T(R){const v=R.target;v.removeEventListener("dispose",T),A(v),v.isVideoTexture&&d.delete(v),v.isHTMLTexture&&f.delete(v)}function w(R){const v=R.target;v.removeEventListener("dispose",w),P(v)}function A(R){const v=i.get(R);if(v.__webglInit===void 0)return;const F=R.source,B=m.get(F);if(B){const z=B[v.__cacheKey];z.usedTimes--,z.usedTimes===0&&I(R),Object.keys(B).length===0&&m.delete(F)}i.remove(R)}function I(R){const v=i.get(R);n.deleteTexture(v.__webglTexture);const F=R.source,B=m.get(F);delete B[v.__cacheKey],o.memory.textures--}function P(R){const v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(v.__webglFramebuffer[B]))for(let z=0;z<v.__webglFramebuffer[B].length;z++)n.deleteFramebuffer(v.__webglFramebuffer[B][z]);else n.deleteFramebuffer(v.__webglFramebuffer[B]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[B])}else{if(Array.isArray(v.__webglFramebuffer))for(let B=0;B<v.__webglFramebuffer.length;B++)n.deleteFramebuffer(v.__webglFramebuffer[B]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let B=0;B<v.__webglColorRenderbuffer.length;B++)v.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[B]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=R.textures;for(let B=0,z=F.length;B<z;B++){const Z=i.get(F[B]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(F[B])}i.remove(R)}let C=0;function D(){C=0}function O(){return C}function j(R){C=R}function q(){const R=C;return R>=s.maxTextures&&ze("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function $(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function te(R,v){const F=i.get(R);if(R.isVideoTexture&&N(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){const B=R.image;if(B===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(F,R,v);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function oe(R,v){const F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){fe(F,R,v);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function pe(R,v){const F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){fe(F,R,v);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function ge(R,v){const F=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){Pe(F,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}const ye={[_o]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[vo]:n.MIRRORED_REPEAT},Ue={[Pt]:n.NEAREST,[jx]:n.NEAREST_MIPMAP_NEAREST,[Gs]:n.NEAREST_MIPMAP_LINEAR,[Ft]:n.LINEAR,[fa]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},be={[Hx]:n.NEVER,[qx]:n.ALWAYS,[Vx]:n.LESS,[Ec]:n.LEQUAL,[Wx]:n.EQUAL,[Tc]:n.GEQUAL,[$x]:n.GREATER,[Xx]:n.NOTEQUAL};function ke(R,v){if(v.type===pn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ft||v.magFilter===fa||v.magFilter===Gs||v.magFilter===hi||v.minFilter===Ft||v.minFilter===fa||v.minFilter===Gs||v.minFilter===hi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ye[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ye[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ye[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ue[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ue[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==Gs&&v.minFilter!==hi||v.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function re(R,v){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",T));const B=v.source;let z=m.get(B);z===void 0&&(z={},m.set(B,z));const Z=$(v);if(Z!==R.__cacheKey){z[Z]===void 0&&(z[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),z[Z].usedTimes++;const W=z[R.__cacheKey];W!==void 0&&(z[R.__cacheKey].usedTimes--,W.usedTimes===0&&I(v)),R.__cacheKey=Z,R.__webglTexture=z[Z].texture}return F}function V(R,v,F){return Math.floor(Math.floor(R/F)/v)}function ie(R,v,F,B){const Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,F,B,v.data);else{Z.sort((ue,ce)=>ue.start-ce.start);let W=0;for(let ue=1;ue<Z.length;ue++){const ce=Z[W],le=Z[ue],me=ce.start+ce.count,we=V(le.start,v.width,4),De=V(ce.start,v.width,4);le.start<=me+1&&we===De&&V(le.start+le.count-1,v.width,4)===we?ce.count=Math.max(ce.count,le.start+le.count-ce.start):(++W,Z[W]=le)}Z.length=W+1;const k=t.getParameter(n.UNPACK_ROW_LENGTH),H=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ue=0,ce=Z.length;ue<ce;ue++){const le=Z[ue],me=Math.floor(le.start/4),we=Math.ceil(le.count/4),De=me%v.width,G=Math.floor(me/v.width),Me=we,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,De),t.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,De,G,Me,de,F,B,v.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function fe(R,v,F){let B=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(B=n.TEXTURE_3D);const z=re(R,v),Z=v.source;t.bindTexture(B,R.__webglTexture,n.TEXTURE0+F);const W=i.get(Z);if(Z.version!==W.__version||z===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const de=Qe.getPrimaries(Qe.workingColorSpace),_e=v.colorSpace===$n?null:Qe.getPrimaries(v.colorSpace),Ae=v.colorSpace===$n||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let H=g(v.image,!1,s.maxTextureSize);H=ee(v,H);const se=a.convert(v.format,v.colorSpace),ue=a.convert(v.type);let ce=b(v.internalFormat,se,ue,v.normalized,v.colorSpace,v.isVideoTexture);ke(B,v);let le;const me=v.mipmaps,we=v.isVideoTexture!==!0,De=W.__version===void 0||z===!0,G=Z.dataReady,Me=S(v,H);if(v.isDepthTexture)ce=E(v.format===fi,v.type),De&&(we?t.texStorage2D(n.TEXTURE_2D,1,ce,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,ce,H.width,H.height,0,se,ue,null));else if(v.isDataTexture)if(me.length>0){we&&De&&t.texStorage2D(n.TEXTURE_2D,Me,ce,me[0].width,me[0].height);for(let de=0,_e=me.length;de<_e;de++)le=me[de],we?G&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,le.width,le.height,se,ue,le.data):t.texImage2D(n.TEXTURE_2D,de,ce,le.width,le.height,0,se,ue,le.data);v.generateMipmaps=!1}else we?(De&&t.texStorage2D(n.TEXTURE_2D,Me,ce,H.width,H.height),G&&ie(v,H,se,ue)):t.texImage2D(n.TEXTURE_2D,0,ce,H.width,H.height,0,se,ue,H.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){we&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ce,me[0].width,me[0].height,H.depth);for(let de=0,_e=me.length;de<_e;de++)if(le=me[de],v.format!==rn)if(se!==null)if(we){if(G)if(v.layerUpdates.size>0){const Ae=nd(le.width,le.height,v.format,v.type);for(const he of v.layerUpdates){const Fe=le.data.subarray(he*Ae/le.data.BYTES_PER_ELEMENT,(he+1)*Ae/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,he,le.width,le.height,1,se,Fe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,le.width,le.height,H.depth,se,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ce,le.width,le.height,H.depth,0,le.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,le.width,le.height,H.depth,se,ue,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ce,le.width,le.height,H.depth,0,se,ue,le.data)}else{we&&De&&t.texStorage2D(n.TEXTURE_2D,Me,ce,me[0].width,me[0].height);for(let de=0,_e=me.length;de<_e;de++)le=me[de],v.format!==rn?se!==null?we?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,le.width,le.height,se,le.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ce,le.width,le.height,0,le.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?G&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,le.width,le.height,se,ue,le.data):t.texImage2D(n.TEXTURE_2D,de,ce,le.width,le.height,0,se,ue,le.data)}else if(v.isDataArrayTexture)if(we){if(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ce,H.width,H.height,H.depth),G)if(v.layerUpdates.size>0){const de=nd(H.width,H.height,v.format,v.type);for(const _e of v.layerUpdates){const Ae=H.data.subarray(_e*de/H.data.BYTES_PER_ELEMENT,(_e+1)*de/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,H.width,H.height,1,se,ue,Ae)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,se,ue,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,H.width,H.height,H.depth,0,se,ue,H.data);else if(v.isData3DTexture)we?(De&&t.texStorage3D(n.TEXTURE_3D,Me,ce,H.width,H.height,H.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,se,ue,H.data)):t.texImage3D(n.TEXTURE_3D,0,ce,H.width,H.height,H.depth,0,se,ue,H.data);else if(v.isFramebufferTexture){if(De)if(we)t.texStorage2D(n.TEXTURE_2D,Me,ce,H.width,H.height);else{let de=H.width,_e=H.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,ce,de,_e,0,se,ue,null),de>>=1,_e>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),H.parentNode!==de){de.appendChild(H),f.add(v),de.onpaint=_e=>{const Ae=_e.changedElements;for(const he of f)Ae.includes(he.image)&&(he.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,H);else{const Ae=n.RGBA,he=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,he,Fe,H)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(we&&De){const de=Y(me[0]);t.texStorage2D(n.TEXTURE_2D,Me,ce,de.width,de.height)}for(let de=0,_e=me.length;de<_e;de++)le=me[de],we?G&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se,ue,le):t.texImage2D(n.TEXTURE_2D,de,ce,se,ue,le);v.generateMipmaps=!1}else if(we){if(De){const de=Y(H);t.texStorage2D(n.TEXTURE_2D,Me,ce,de.width,de.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,ue,H)}else t.texImage2D(n.TEXTURE_2D,0,ce,se,ue,H);h(v)&&_(B),W.__version=Z.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Pe(R,v,F){if(v.image.length!==6)return;const B=re(R,v),z=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+F);const Z=i.get(z);if(z.version!==Z.__version||B===!0){t.activeTexture(n.TEXTURE0+F);const W=Qe.getPrimaries(Qe.workingColorSpace),k=v.colorSpace===$n?null:Qe.getPrimaries(v.colorSpace),H=v.colorSpace===$n||W===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const se=v.isCompressedTexture||v.image[0].isCompressedTexture,ue=v.image[0]&&v.image[0].isDataTexture,ce=[];for(let he=0;he<6;he++)!se&&!ue?ce[he]=g(v.image[he],!0,s.maxCubemapSize):ce[he]=ue?v.image[he].image:v.image[he],ce[he]=ee(v,ce[he]);const le=ce[0],me=a.convert(v.format,v.colorSpace),we=a.convert(v.type),De=b(v.internalFormat,me,we,v.normalized,v.colorSpace),G=v.isVideoTexture!==!0,Me=Z.__version===void 0||B===!0,de=z.dataReady;let _e=S(v,le);ke(n.TEXTURE_CUBE_MAP,v);let Ae;if(se){G&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,De,le.width,le.height);for(let he=0;he<6;he++){Ae=ce[he].mipmaps;for(let Fe=0;Fe<Ae.length;Fe++){const Le=Ae[Fe];v.format!==rn?me!==null?G?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Le.width,Le.height,me,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,De,Le.width,Le.height,0,Le.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Le.width,Le.height,me,we,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,De,Le.width,Le.height,0,me,we,Le.data)}}}else{if(Ae=v.mipmaps,G&&Me){Ae.length>0&&_e++;const he=Y(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,De,he.width,he.height)}for(let he=0;he<6;he++)if(ue){G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ce[he].width,ce[he].height,me,we,ce[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,De,ce[he].width,ce[he].height,0,me,we,ce[he].data);for(let Fe=0;Fe<Ae.length;Fe++){const vt=Ae[Fe].image[he].image;G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,vt.width,vt.height,me,we,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,De,vt.width,vt.height,0,me,we,vt.data)}}else{G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,me,we,ce[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,De,me,we,ce[he]);for(let Fe=0;Fe<Ae.length;Fe++){const Le=Ae[Fe];G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,me,we,Le.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,De,me,we,Le.image[he])}}}h(v)&&_(n.TEXTURE_CUBE_MAP),Z.__version=z.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Re(R,v,F,B,z,Z){const W=a.convert(F.format,F.colorSpace),k=a.convert(F.type),H=b(F.internalFormat,W,k,F.normalized,F.colorSpace),se=i.get(v),ue=i.get(F);if(ue.__renderTarget=v,!se.__hasExternalTextures){const ce=Math.max(1,v.width>>Z),le=Math.max(1,v.height>>Z);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,Z,H,ce,le,v.depth,0,W,k,null):t.texImage2D(z,Z,H,ce,le,0,W,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ae(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,z,ue.__webglTexture,0,je(v)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,z,ue.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){const B=v.depthTexture,z=B&&B.isDepthTexture?B.type:null,Z=E(v.stencilBuffer,z),W=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(v),Z,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(v),Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,R)}else{const B=v.textures;for(let z=0;z<B.length;z++){const Z=B[z],W=a.convert(Z.format,Z.colorSpace),k=a.convert(Z.type),H=b(Z.internalFormat,W,k,Z.normalized,Z.colorSpace);ae(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(v),H,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(v),H,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,H,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(R,v,F){const B=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(v.depthTexture);if(z.__renderTarget=v,(!z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),B){if(z.__webglInit===void 0&&(z.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),z.__webglTexture===void 0){z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),ke(n.TEXTURE_CUBE_MAP,v.depthTexture);const se=a.convert(v.depthTexture.format),ue=a.convert(v.depthTexture.type);let ce;v.depthTexture.format===In?ce=n.DEPTH_COMPONENT24:v.depthTexture.format===fi&&(ce=n.DEPTH24_STENCIL8);for(let le=0;le<6;le++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ce,v.width,v.height,0,se,ue,null)}}else te(v.depthTexture,0);const Z=z.__webglTexture,W=je(v),k=B?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,H=v.depthTexture.format===fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===In)ae(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,k,Z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,H,k,Z,0);else if(v.depthTexture.format===fi)ae(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,k,Z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,H,k,Z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(R){const v=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const B=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),B){const z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,B.removeEventListener("dispose",z)};B.addEventListener("dispose",z),v.__depthDisposeCallback=z}v.__boundDepthTexture=B}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let B=0;B<6;B++)Ge(v.__webglFramebuffer[B],R,B);else{const B=R.texture.mipmaps;B&&B.length>0?Ge(v.__webglFramebuffer[0],R,0):Ge(v.__webglFramebuffer,R,0)}else if(F){v.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[B]),v.__webglDepthbuffer[B]===void 0)v.__webglDepthbuffer[B]=n.createRenderbuffer(),Ye(v.__webglDepthbuffer[B],R,!1);else{const z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,Z)}}else{const B=R.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ye(v.__webglDepthbuffer,R,!1);else{const z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,v,F){const B=i.get(R);v!==void 0&&Re(B.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Ke(R)}function Ve(R){const v=R.texture,F=i.get(R),B=i.get(v);R.addEventListener("dispose",w);const z=R.textures,Z=R.isWebGLCubeRenderTarget===!0,W=z.length>1;if(W||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=v.version,o.memory.textures++),Z){F.__webglFramebuffer=[];for(let k=0;k<6;k++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[k]=[];for(let H=0;H<v.mipmaps.length;H++)F.__webglFramebuffer[k][H]=n.createFramebuffer()}else F.__webglFramebuffer[k]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let k=0;k<v.mipmaps.length;k++)F.__webglFramebuffer[k]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(W)for(let k=0,H=z.length;k<H;k++){const se=i.get(z[k]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let k=0;k<z.length;k++){const H=z[k];F.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[k]);const se=a.convert(H.format,H.colorSpace),ue=a.convert(H.type),ce=b(H.internalFormat,se,ue,H.normalized,H.colorSpace,R.isXRRenderTarget===!0),le=je(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,F.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),ke(n.TEXTURE_CUBE_MAP,v);for(let k=0;k<6;k++)if(v.mipmaps&&v.mipmaps.length>0)for(let H=0;H<v.mipmaps.length;H++)Re(F.__webglFramebuffer[k][H],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,H);else Re(F.__webglFramebuffer[k],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);h(v)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let k=0,H=z.length;k<H;k++){const se=z[k],ue=i.get(se);let ce=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ue.__webglTexture),ke(ce,se),Re(F.__webglFramebuffer,R,se,n.COLOR_ATTACHMENT0+k,ce,0),h(se)&&_(ce)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(k=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,B.__webglTexture),ke(k,v),v.mipmaps&&v.mipmaps.length>0)for(let H=0;H<v.mipmaps.length;H++)Re(F.__webglFramebuffer[H],R,v,n.COLOR_ATTACHMENT0,k,H);else Re(F.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,k,0);h(v)&&_(k),t.unbindTexture()}R.depthBuffer&&Ke(R)}function ot(R){const v=R.textures;for(let F=0,B=v.length;F<B;F++){const z=v[F];if(h(z)){const Z=y(R),W=i.get(z).__webglTexture;t.bindTexture(Z,W),_(Z),t.unbindTexture()}}}const ht=[],ve=[];function xe(R){if(R.samples>0){if(ae(R)===!1){const v=R.textures,F=R.width,B=R.height;let z=n.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=i.get(R),k=v.length>1;if(k)for(let se=0;se<v.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);const H=R.texture.mipmaps;H&&H.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let se=0;se<v.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,W.__webglColorRenderbuffer[se]);const ue=i.get(v[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,F,B,0,0,F,B,z,n.NEAREST),l===!0&&(ht.length=0,ve.length=0,ht.push(n.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ht.push(Z),ve.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let se=0;se<v.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,W.__webglColorRenderbuffer[se]);const ue=i.get(v[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function je(R){return Math.min(s.maxSamples,R.samples)}function ae(R){const v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function N(R){const v=o.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function ee(R,v){const F=R.colorSpace,B=R.format,z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Lr&&F!==$n&&(Qe.getTransfer(F)===at?(B!==rn||z!==Xt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",F)),v}function Y(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=j,this.setTexture2D=te,this.setTexture2DArray=oe,this.setTexture3D=pe,this.setTextureCube=ge,this.rebindTextures=$e,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function v1(n,e){function t(i,s=$n){let a;const o=Qe.getTransfer(s);if(i===Xt)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$u)return n.BYTE;if(i===Xu)return n.SHORT;if(i===As)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===vn)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===Zu)return n.RGB;if(i===rn)return n.RGBA;if(i===In)return n.DEPTH_COMPONENT;if(i===fi)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===yi)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===Mr||i===yr||i===br||i===wr)if(o===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Mr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Mr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mo||i===yo||i===bo||i===wo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Mo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===Eo||i===To||i===Ao||i===Ro||i===Nr||i===Co)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===So||i===Eo)return o===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===To)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return a.COMPRESSED_R11_EAC;if(i===Ro)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Nr)return a.COMPRESSED_RG11_EAC;if(i===Co)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Po||i===Lo||i===Io||i===Do||i===Fo||i===Uo||i===Oo||i===Bo||i===ko||i===jo||i===zo||i===Go||i===Ho)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===No)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zo)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ho)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Wo||i===$o)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Vo)return o===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xo||i===qo||i===Pr||i===Yo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const M1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`;class b1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new lh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Mn({vertexShader:M1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w1 extends wi{constructor(e,t){super();const i=this;let s=null,a=1,o=null,c="local-floor",l=1,u=null,d=null,f=null,p=null,m=null,x=null;const M=typeof XRWebGLBinding<"u",g=new b1,h={},_=t.getContextAttributes();let y=null,b=null;const E=[],S=[],T=new tt;let w=null;const A=new Gt;A.viewport=new gt;const I=new Gt;I.viewport=new gt;const P=[A,I],C=new Ig;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let V=E[re];return V===void 0&&(V=new ya,E[re]=V),V.getTargetRaySpace()},this.getControllerGrip=function(re){let V=E[re];return V===void 0&&(V=new ya,E[re]=V),V.getGripSpace()},this.getHand=function(re){let V=E[re];return V===void 0&&(V=new ya,E[re]=V),V.getHandSpace()};function j(re){const V=S.indexOf(re.inputSource);if(V===-1)return;const ie=E[V];ie!==void 0&&(ie.update(re.inputSource,re.frame,u||o),ie.dispatchEvent({type:re.type,data:re.inputSource}))}function q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",$);for(let re=0;re<E.length;re++){const V=S[re];V!==null&&(S[re]=null,E[re].disconnect(V))}D=null,O=null,g.reset();for(const re in h)delete h[re];e.setRenderTarget(y),m=null,p=null,f=null,s=null,b=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){a=re,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){c=re,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(re){u=re},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",q),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,fe=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?fi:In,fe=_.stencil?Rs:vn);const Re={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:a};f=this.getBinding(),p=f.createProjectionLayer(Re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new gn(p.textureWidth,p.textureHeight,{format:rn,type:Xt,depthTexture:new Ki(p.textureWidth,p.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new gn(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(c),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(re){for(let V=0;V<re.removed.length;V++){const ie=re.removed[V],fe=S.indexOf(ie);fe>=0&&(S[fe]=null,E[fe].disconnect(ie))}for(let V=0;V<re.added.length;V++){const ie=re.added[V];let fe=S.indexOf(ie);if(fe===-1){for(let Re=0;Re<E.length;Re++)if(Re>=S.length){S.push(ie),fe=Re;break}else if(S[Re]===null){S[Re]=ie,fe=Re;break}if(fe===-1)break}const Pe=E[fe];Pe&&Pe.connect(ie)}}const te=new K,oe=new K;function pe(re,V,ie){te.setFromMatrixPosition(V.matrixWorld),oe.setFromMatrixPosition(ie.matrixWorld);const fe=te.distanceTo(oe),Pe=V.projectionMatrix.elements,Re=ie.projectionMatrix.elements,Ye=Pe[14]/(Pe[10]-1),Ge=Pe[14]/(Pe[10]+1),Ke=(Pe[9]+1)/Pe[5],$e=(Pe[9]-1)/Pe[5],Ve=(Pe[8]-1)/Pe[0],ot=(Re[8]+1)/Re[0],ht=Ye*Ve,ve=Ye*ot,xe=fe/(-Ve+ot),je=xe*-Ve;if(V.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(je),re.translateZ(xe),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Pe[10]===-1)re.projectionMatrix.copy(V.projectionMatrix),re.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const ae=Ye+xe,N=Ge+xe,ee=ht-je,Y=ve+(fe-je),R=Ke*Ge/N*ae,v=$e*Ge/N*ae;re.projectionMatrix.makePerspective(ee,Y,R,v,ae,N),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function ge(re,V){V===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(V.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let V=re.near,ie=re.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),C.near=I.near=A.near=V,C.far=I.far=A.far=ie,(D!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,O=C.far),C.layers.mask=re.layers.mask|6,A.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;const fe=re.parent,Pe=C.cameras;ge(C,fe);for(let Re=0;Re<Pe.length;Re++)ge(Pe[Re],fe);Pe.length===2?pe(C,A,I):C.projectionMatrix.copy(A.projectionMatrix),ye(re,C,fe)};function ye(re,V,ie){ie===null?re.matrix.copy(V.matrixWorld):(re.matrix.copy(ie.matrixWorld),re.matrix.invert(),re.matrix.multiply(V.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(V.projectionMatrix),re.projectionMatrixInverse.copy(V.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Zo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(re){l=re,p!==null&&(p.fixedFoveation=re),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(re){return h[re]};let Ue=null;function be(re,V){if(d=V.getViewerPose(u||o),x=V,d!==null){const ie=d.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let fe=!1;ie.length!==C.cameras.length&&(C.cameras.length=0,fe=!0);for(let Ge=0;Ge<ie.length;Ge++){const Ke=ie[Ge];let $e=null;if(m!==null)$e=m.getViewport(Ke);else{const ot=f.getViewSubImage(p,Ke);$e=ot.viewport,Ge===0&&(e.setRenderTargetTextures(b,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(b))}let Ve=P[Ge];Ve===void 0&&(Ve=new Gt,Ve.layers.enable(Ge),Ve.viewport=new gt,P[Ge]=Ve),Ve.matrix.fromArray(Ke.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ke.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),Ge===0&&(C.matrix.copy(Ve.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),fe===!0&&C.cameras.push(Ve)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const Ge=f.getDepthInformation(ie[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,s.renderState)}if(Pe&&Pe.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let Ge=0;Ge<ie.length;Ge++){const Ke=ie[Ge].camera;if(Ke){let $e=h[Ke];$e||($e=new lh,h[Ke]=$e);const Ve=f.getCameraImage(Ke);$e.sourceTexture=Ve}}}}for(let ie=0;ie<E.length;ie++){const fe=S[ie],Pe=E[ie];fe!==null&&Pe!==void 0&&Pe.update(fe,V,u||o)}Ue&&Ue(re,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),x=null}const ke=new mh;ke.setAnimationLoop(be),this.setAnimationLoop=function(re){Ue=re},this.dispose=function(){}}}const S1=new _t,bh=new He;bh.set(-1,0,0,0,1,0,0,0,1);function E1(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,dh(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,_,y,b){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),f(g,h)):h.isMeshPhongMaterial?(a(g,h),d(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),p(g,h),h.isMeshPhysicalMaterial&&m(g,h,b)):h.isMeshMatcapMaterial?(a(g,h),x(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),M(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&c(g,h)):h.isPointsMaterial?l(g,h,_,y):h.isSpriteMaterial?u(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Ht&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Ht&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const _=e.get(h),y=_.envMap,b=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bh),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function c(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,_,y){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*_,g.scale.value=y*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function m(g,h,_){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ht&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){const _=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T1(n,e,t,i){let s={},a={},o=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,E){const S=E.program;i.uniformBlockBinding(b,S)}function u(b,E){let S=s[b.id];S===void 0&&(g(b),S=d(b),s[b.id]=S,b.addEventListener("dispose",_));const T=E.program;i.updateUBOMapping(b,T);const w=e.render.frame;a[b.id]!==w&&(p(b),a[b.id]=w)}function d(b){const E=f();b.__bindingPointIndex=E;const S=n.createBuffer(),T=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function f(){for(let b=0;b<c;b++)if(o.indexOf(b)===-1)return o.push(b),b;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const E=s[b.id],S=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,A=S.length;w<A;w++){const I=S[w];if(Array.isArray(I))for(let P=0,C=I.length;P<C;P++)m(I[P],w,P,T);else m(I,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,E,S,T){if(M(b,E,S,T)===!0){const w=b.__offset,A=b.value;if(Array.isArray(A)){let I=0;for(let P=0;P<A.length;P++){const C=A[P],D=h(C);x(C,b.__data,I),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(I+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(A,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,b.__data)}}function x(b,E,S){typeof b=="number"||typeof b=="boolean"?E[0]=b:b.isMatrix3?(E[0]=b.elements[0],E[1]=b.elements[1],E[2]=b.elements[2],E[3]=0,E[4]=b.elements[3],E[5]=b.elements[4],E[6]=b.elements[5],E[7]=0,E[8]=b.elements[6],E[9]=b.elements[7],E[10]=b.elements[8],E[11]=0):ArrayBuffer.isView(b)?E.set(new b.constructor(b.buffer,b.byteOffset,E.length)):b.toArray(E,S)}function M(b,E,S,T){const w=b.value,A=E+"_"+S;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:ArrayBuffer.isView(w)?T[A]=w.slice():T[A]=w.clone(),!0;{const I=T[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return T[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(I.equals(w)===!1)return I.copy(w),!0}}return!1}function g(b){const E=b.uniforms;let S=0;const T=16;for(let A=0,I=E.length;A<I;A++){const P=Array.isArray(E[A])?E[A]:[E[A]];for(let C=0,D=P.length;C<D;C++){const O=P[C],j=Array.isArray(O.value)?O.value:[O.value];for(let q=0,$=j.length;q<$;q++){const te=j[q],oe=h(te),pe=S%T,ge=pe%oe.boundary,ye=pe+ge;S+=ge,ye!==0&&T-ye<oe.storage&&(S+=T-ye),O.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=oe.storage}}}const w=S%T;return w>0&&(S+=T-w),b.__size=S,b.__cache={},this}function h(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",b),E}function _(b){const E=b.target;E.removeEventListener("dispose",_);const S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function y(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},a={}}return{bind:l,update:u,dispose:y}}const A1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let un=null;function R1(){return un===null&&(un=new _g(A1,16,16,yi,Ln),un.name="DFG_LUT",un.minFilter=Ft,un.magFilter=Ft,un.wrapS=An,un.wrapT=An,un.generateMipmaps=!1,un.needsUpdate=!0),un}class wh{constructor(e={}){const{canvas:t=Kx(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Xt}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const M=m,g=new Set([Sc,wc,bc]),h=new Set([Xt,vn,As,Rs,Mc,yc]),_=new Uint32Array(4),y=new Int32Array(4),b=new K;let E=null,S=null;const T=[],w=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let P=!1,C=null,D=null,O=null,j=null;this._outputColorSpace=Kt;let q=0,$=0,te=null,oe=-1,pe=null;const ge=new gt,ye=new gt;let Ue=null;const be=new Je(0);let ke=0,re=t.width,V=t.height,ie=1,fe=null,Pe=null;const Re=new gt(0,0,re,V),Ye=new gt(0,0,re,V);let Ge=!1;const Ke=new Rc;let $e=!1,Ve=!1;const ot=new _t,ht=new K,ve=new gt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function ae(){return te===null?ie:1}let N=i;function ee(L,X){return t.getContext(L,X)}try{const L={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_c}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",on,!1),N===null){const X="webgl2";if(N=ee(X,L),N===null)throw ee(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(L){throw it("WebGLRenderer: "+L.message),L}let Y,R,v,F,B,z,Z,W,k,H,se,ue,ce,le,me,we,De,G,Me,de,_e,Ae,he;function Fe(){Y=new RM(N),Y.init(),_e=new v1(N,Y),R=new MM(N,Y,e,_e),v=new g1(N,Y),R.reversedDepthBuffer&&p&&v.buffers.depth.setReversed(!0),D=N.createFramebuffer(),O=N.createFramebuffer(),j=N.createFramebuffer(),F=new PM(N),B=new i1,z=new _1(N,Y,v,B,R,_e,F),Z=new AM(I),W=new Fg(N),Ae=new _M(N,W),k=new CM(N,W,F,Ae),H=new IM(N,k,W,Ae,F),G=new LM(N,R,z),me=new yM(B),se=new n1(I,Z,Y,R,Ae,me),ue=new E1(I,B),ce=new r1,le=new u1(Y),De=new gM(I,Z,v,H,x,l),we=new x1(I,H,R),he=new T1(N,F,R,v),Me=new vM(N,Y,F),de=new NM(N,Y,F),F.programs=se.programs,I.capabilities=R,I.extensions=Y,I.properties=B,I.renderLists=ce,I.shadowMap=we,I.state=v,I.info=F}Fe(),M!==Xt&&(A=new FM(M,t.width,t.height,c,s,a));const Le=new w1(I,N);this.xr=Le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const L=Y.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Y.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(L){L!==void 0&&(ie=L,this.setSize(re,V,!1))},this.getSize=function(L){return L.set(re,V)},this.setSize=function(L,X,ne=!0){if(Le.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}re=L,V=X,t.width=Math.floor(L*ie),t.height=Math.floor(X*ie),ne===!0&&(t.style.width=L+"px",t.style.height=X+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(re*ie,V*ie).floor()},this.setDrawingBufferSize=function(L,X,ne){re=L,V=X,ie=ne,t.width=Math.floor(L*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(M===Xt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(ge)},this.getViewport=function(L){return L.copy(Re)},this.setViewport=function(L,X,ne,J){L.isVector4?Re.set(L.x,L.y,L.z,L.w):Re.set(L,X,ne,J),v.viewport(ge.copy(Re).multiplyScalar(ie).round())},this.getScissor=function(L){return L.copy(Ye)},this.setScissor=function(L,X,ne,J){L.isVector4?Ye.set(L.x,L.y,L.z,L.w):Ye.set(L,X,ne,J),v.scissor(ye.copy(Ye).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(L){v.setScissorTest(Ge=L)},this.setOpaqueSort=function(L){fe=L},this.setTransparentSort=function(L){Pe=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,ne=!0){let J=0;if(L){let Q=!1;if(te!==null){const Te=te.texture.format;Q=g.has(Te)}if(Q){const Te=te.texture.type,Ne=h.has(Te),Ee=De.getClearColor(),Ie=De.getClearAlpha(),Oe=Ee.r,We=Ee.g,qe=Ee.b;Ne?(_[0]=Oe,_[1]=We,_[2]=qe,_[3]=Ie,N.clearBufferuiv(N.COLOR,0,_)):(y[0]=Oe,y[1]=We,y[2]=qe,y[3]=Ie,N.clearBufferiv(N.COLOR,0,y))}else J|=N.COLOR_BUFFER_BIT}X&&(J|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",on,!1),De.dispose(),ce.dispose(),le.dispose(),B.dispose(),Z.dispose(),H.dispose(),Ae.dispose(),he.dispose(),se.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Hc),Le.removeEventListener("sessionend",Vc),Qn.stop()};function vt(L){L.preventDefault(),Il("WebGLRenderer: Context Lost."),P=!0}function ft(){Il("WebGLRenderer: Context Restored."),P=!1;const L=F.autoReset,X=we.enabled,ne=we.autoUpdate,J=we.needsUpdate,Q=we.type;Fe(),F.autoReset=L,we.enabled=X,we.autoUpdate=ne,we.needsUpdate=J,we.type=Q}function on(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function cn(L){const X=L.target;X.removeEventListener("dispose",cn),jh(X)}function jh(L){zh(L),B.remove(L)}function zh(L){const X=B.get(L).programs;X!==void 0&&(X.forEach(function(ne){se.releaseProgram(ne)}),L.isShaderMaterial&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,ne,J,Q,Te){X===null&&(X=xe);const Ne=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=Vh(L,X,ne,J,Q);v.setMaterial(J,Ne);let Ie=ne.index,Oe=1;if(J.wireframe===!0){if(Ie=k.getWireframeAttribute(ne),Ie===void 0)return;Oe=2}const We=ne.drawRange,qe=ne.attributes.position;let Be=We.start*Oe,ct=(We.start+We.count)*Oe;Te!==null&&(Be=Math.max(Be,Te.start*Oe),ct=Math.min(ct,(Te.start+Te.count)*Oe)),Ie!==null?(Be=Math.max(Be,0),ct=Math.min(ct,Ie.count)):qe!=null&&(Be=Math.max(Be,0),ct=Math.min(ct,qe.count));const bt=ct-Be;if(bt<0||bt===1/0)return;Ae.setup(Q,J,Ee,ne,Ie);let Mt,lt=Me;if(Ie!==null&&(Mt=W.get(Ie),lt=de,lt.setIndex(Mt)),Q.isMesh)J.wireframe===!0?(v.setLineWidth(J.wireframeLinewidth*ae()),lt.setMode(N.LINES)):lt.setMode(N.TRIANGLES);else if(Q.isLine){let Lt=J.linewidth;Lt===void 0&&(Lt=1),v.setLineWidth(Lt*ae()),Q.isLineSegments?lt.setMode(N.LINES):Q.isLineLoop?lt.setMode(N.LINE_LOOP):lt.setMode(N.LINE_STRIP)}else Q.isPoints?lt.setMode(N.POINTS):Q.isSprite&&lt.setMode(N.TRIANGLES);if(Q.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))lt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Lt=Q._multiDrawStarts,Ce=Q._multiDrawCounts,Vt=Q._multiDrawCount,nt=Ie?W.get(Ie).bytesPerElement:1,qt=B.get(J).currentProgram.getUniforms();for(let ln=0;ln<Vt;ln++)qt.setValue(N,"_gl_DrawID",ln),lt.render(Lt[ln]/nt,Ce[ln])}else if(Q.isInstancedMesh)lt.renderInstances(Be,bt,Q.count);else if(ne.isInstancedBufferGeometry){const Lt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ce=Math.min(ne.instanceCount,Lt);lt.renderInstances(Be,bt,Ce)}else lt.render(Be,bt)};function Gc(L,X,ne){L.transparent===!0&&L.side===Tn&&L.forceSinglePass===!1?(L.side=Ht,L.needsUpdate=!0,Ds(L,X,ne),L.side=Zn,L.needsUpdate=!0,Ds(L,X,ne),L.side=Tn):Ds(L,X,ne)}this.compile=function(L,X,ne=null){ne===null&&(ne=L),S=le.get(ne),S.init(X),w.push(S),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),L!==ne&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const J=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Te=Q.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){const Ee=Te[Ne];Gc(Ee,ne,Q),J.add(Ee)}else Gc(Te,ne,Q),J.add(Te)}),S=w.pop(),J},this.compileAsync=function(L,X,ne=null){const J=this.compile(L,X,ne);return new Promise(Q=>{function Te(){if(J.forEach(function(Ne){B.get(Ne).currentProgram.isReady()&&J.delete(Ne)}),J.size===0){Q(L);return}setTimeout(Te,10)}Y.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Wr=null;function Gh(L){Wr&&Wr(L)}function Hc(){Qn.stop()}function Vc(){Qn.start()}const Qn=new mh;Qn.setAnimationLoop(Gh),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(L){Wr=L,Le.setAnimationLoop(L),L===null?Qn.stop():Qn.start()},Le.addEventListener("sessionstart",Hc),Le.addEventListener("sessionend",Vc),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(L,X);const ne=Le.enabled===!0&&Le.isPresenting===!0,J=A!==null&&(te===null||ne)&&A.begin(I,te);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(X),X=Le.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,X,te),S=le.get(L,w.length),S.init(X),S.state.textureUnits=z.getTextureUnits(),w.push(S),ot.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ke.setFromProjectionMatrix(ot,mn,X.reversedDepth),Ve=this.localClippingEnabled,$e=me.init(this.clippingPlanes,Ve),E=ce.get(L,T.length),E.init(),T.push(E),Le.enabled===!0&&Le.isPresenting===!0){const Ne=I.xr.getDepthSensingMesh();Ne!==null&&$r(Ne,X,-1/0,I.sortObjects)}$r(L,X,0,I.sortObjects),E.finish(),I.sortObjects===!0&&E.sort(fe,Pe,X.reversedDepth),je=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,je&&De.addToRenderList(E,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$e===!0&&me.beginShadows();const Q=S.state.shadowsArray;if(we.render(Q,L,X),$e===!0&&me.endShadows(),(J&&A.hasRenderPass())===!1){const Ne=E.opaque,Ee=E.transmissive;if(S.setupLights(),X.isArrayCamera){const Ie=X.cameras;if(Ee.length>0)for(let Oe=0,We=Ie.length;Oe<We;Oe++){const qe=Ie[Oe];$c(Ne,Ee,L,qe)}je&&De.render(L);for(let Oe=0,We=Ie.length;Oe<We;Oe++){const qe=Ie[Oe];Wc(E,L,qe,qe.viewport)}}else Ee.length>0&&$c(Ne,Ee,L,X),je&&De.render(L),Wc(E,L,X)}te!==null&&$===0&&(z.updateMultisampleRenderTarget(te),z.updateRenderTargetMipmap(te)),J&&A.end(I),L.isScene===!0&&L.onAfterRender(I,L,X),Ae.resetDefaultState(),oe=-1,pe=null,w.pop(),w.length>0?(S=w[w.length-1],z.setTextureUnits(S.state.textureUnits),$e===!0&&me.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?E=T[T.length-1]:E=null,C!==null&&C.renderEnd()};function $r(L,X,ne,J){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)ne=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLightProbeGrid)S.pushLightProbeGrid(L);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Ke.intersectsSprite(L)){J&&ve.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ot);const Ne=H.update(L),Ee=L.material;Ee.visible&&E.push(L,Ne,Ee,ne,ve.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Ke.intersectsObject(L))){const Ne=H.update(L),Ee=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ve.copy(L.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ve.copy(Ne.boundingSphere.center)),ve.applyMatrix4(L.matrixWorld).applyMatrix4(ot)),Array.isArray(Ee)){const Ie=Ne.groups;for(let Oe=0,We=Ie.length;Oe<We;Oe++){const qe=Ie[Oe],Be=Ee[qe.materialIndex];Be&&Be.visible&&E.push(L,Ne,Be,ne,ve.z,qe)}}else Ee.visible&&E.push(L,Ne,Ee,ne,ve.z,null)}}const Te=L.children;for(let Ne=0,Ee=Te.length;Ne<Ee;Ne++)$r(Te[Ne],X,ne,J)}function Wc(L,X,ne,J){const{opaque:Q,transmissive:Te,transparent:Ne}=L;S.setupLightsView(ne),$e===!0&&me.setGlobalState(I.clippingPlanes,ne),J&&v.viewport(ge.copy(J)),Q.length>0&&Is(Q,X,ne),Te.length>0&&Is(Te,X,ne),Ne.length>0&&Is(Ne,X,ne),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function $c(L,X,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){const Be=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new gn(1,1,{generateMipmaps:!0,type:Be?Ln:Xt,minFilter:hi,samples:Math.max(4,R.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const Te=S.state.transmissionRenderTarget[J.id],Ne=J.viewport||ge;Te.setSize(Ne.z*I.transmissionResolutionScale,Ne.w*I.transmissionResolutionScale);const Ee=I.getRenderTarget(),Ie=I.getActiveCubeFace(),Oe=I.getActiveMipmapLevel();I.setRenderTarget(Te),I.getClearColor(be),ke=I.getClearAlpha(),ke<1&&I.setClearColor(16777215,.5),I.clear(),je&&De.render(ne);const We=I.toneMapping;I.toneMapping=xn;const qe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),$e===!0&&me.setGlobalState(I.clippingPlanes,J),Is(L,ne,J),z.updateMultisampleRenderTarget(Te),z.updateRenderTargetMipmap(Te),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ct=0,bt=X.length;ct<bt;ct++){const Mt=X[ct],{object:lt,geometry:Lt,material:Ce,group:Vt}=Mt;if(Ce.side===Tn&&lt.layers.test(J.layers)){const nt=Ce.side;Ce.side=Ht,Ce.needsUpdate=!0,Xc(lt,ne,J,Lt,Ce,Vt),Ce.side=nt,Ce.needsUpdate=!0,Be=!0}}Be===!0&&(z.updateMultisampleRenderTarget(Te),z.updateRenderTargetMipmap(Te))}I.setRenderTarget(Ee,Ie,Oe),I.setClearColor(be,ke),qe!==void 0&&(J.viewport=qe),I.toneMapping=We}function Is(L,X,ne){const J=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Te=L.length;Q<Te;Q++){const Ne=L[Q],{object:Ee,geometry:Ie,group:Oe}=Ne;let We=Ne.material;We.allowOverride===!0&&J!==null&&(We=J),Ee.layers.test(ne.layers)&&Xc(Ee,X,ne,Ie,We,Oe)}}function Xc(L,X,ne,J,Q,Te){L.onBeforeRender(I,X,ne,J,Q,Te),L.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(I,X,ne,J,L,Te),Q.transparent===!0&&Q.side===Tn&&Q.forceSinglePass===!1?(Q.side=Ht,Q.needsUpdate=!0,I.renderBufferDirect(ne,X,J,Q,L,Te),Q.side=Zn,Q.needsUpdate=!0,I.renderBufferDirect(ne,X,J,Q,L,Te),Q.side=Tn):I.renderBufferDirect(ne,X,J,Q,L,Te),L.onAfterRender(I,X,ne,J,Q,Te)}function Ds(L,X,ne){X.isScene!==!0&&(X=xe);const J=B.get(L),Q=S.state.lights,Te=S.state.shadowsArray,Ne=Q.state.version,Ee=se.getParameters(L,Q.state,Te,X,ne,S.state.lightProbeGridArray),Ie=se.getProgramCacheKey(Ee);let Oe=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const We=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=Z.get(L.envMap||J.environment,We),J.envMapRotation=J.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Oe===void 0&&(L.addEventListener("dispose",cn),Oe=new Map,J.programs=Oe);let qe=Oe.get(Ie);if(qe!==void 0){if(J.currentProgram===qe&&J.lightsStateVersion===Ne)return Yc(L,Ee),qe}else Ee.uniforms=se.getUniforms(L),C!==null&&L.isNodeMaterial&&C.build(L,ne,Ee),L.onBeforeCompile(Ee,I),qe=se.acquireProgram(Ee,Ie),Oe.set(Ie,qe),J.uniforms=Ee.uniforms;const Be=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Be.clippingPlanes=me.uniform),Yc(L,Ee),J.needsLights=$h(L),J.lightsStateVersion=Ne,J.needsLights&&(Be.ambientLightColor.value=Q.state.ambient,Be.lightProbe.value=Q.state.probe,Be.directionalLights.value=Q.state.directional,Be.directionalLightShadows.value=Q.state.directionalShadow,Be.spotLights.value=Q.state.spot,Be.spotLightShadows.value=Q.state.spotShadow,Be.rectAreaLights.value=Q.state.rectArea,Be.ltc_1.value=Q.state.rectAreaLTC1,Be.ltc_2.value=Q.state.rectAreaLTC2,Be.pointLights.value=Q.state.point,Be.pointLightShadows.value=Q.state.pointShadow,Be.hemisphereLights.value=Q.state.hemi,Be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Be.spotLightMatrix.value=Q.state.spotLightMatrix,Be.spotLightMap.value=Q.state.spotLightMap,Be.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.lightProbeGrid=S.state.lightProbeGridArray.length>0,J.currentProgram=qe,J.uniformsList=null,qe}function qc(L){if(L.uniformsList===null){const X=L.currentProgram.getUniforms();L.uniformsList=Sr.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function Yc(L,X){const ne=B.get(L);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function Hh(L,X){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;b.setFromMatrixPosition(X.matrixWorld);for(let ne=0,J=L.length;ne<J;ne++){const Q=L[ne];if(Q.texture!==null&&Q.boundingBox.containsPoint(b))return Q}return null}function Vh(L,X,ne,J,Q){X.isScene!==!0&&(X=xe),z.resetTextureUnits();const Te=X.fog,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Ee=te===null?I.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Qe.workingColorSpace,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Oe=Z.get(J.envMap||Ne,Ie),We=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,qe=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!ne.morphAttributes.position,ct=!!ne.morphAttributes.normal,bt=!!ne.morphAttributes.color;let Mt=xn;J.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Mt=I.toneMapping);const lt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Lt=lt!==void 0?lt.length:0,Ce=B.get(J),Vt=S.state.lights;if($e===!0&&(Ve===!0||L!==pe)){const pt=L===pe&&J.id===oe;me.setState(J,L,pt)}let nt=!1;J.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Vt.state.version||Ce.outputColorSpace!==Ee||Q.isBatchedMesh&&Ce.batching===!1||!Q.isBatchedMesh&&Ce.batching===!0||Q.isBatchedMesh&&Ce.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ce.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ce.instancing===!1||!Q.isInstancedMesh&&Ce.instancing===!0||Q.isSkinnedMesh&&Ce.skinning===!1||!Q.isSkinnedMesh&&Ce.skinning===!0||Q.isInstancedMesh&&Ce.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ce.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ce.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ce.instancingMorph===!1&&Q.morphTexture!==null||Ce.envMap!==Oe||J.fog===!0&&Ce.fog!==Te||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==me.numPlanes||Ce.numIntersection!==me.numIntersection)||Ce.vertexAlphas!==We||Ce.vertexTangents!==qe||Ce.morphTargets!==Be||Ce.morphNormals!==ct||Ce.morphColors!==bt||Ce.toneMapping!==Mt||Ce.morphTargetsCount!==Lt||!!Ce.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(nt=!0):(nt=!0,Ce.__version=J.version);let qt=Ce.currentProgram;nt===!0&&(qt=Ds(J,X,Q),C&&J.isNodeMaterial&&C.onUpdateProgram(J,qt,Ce));let ln=!1,Fn=!1,Si=!1;const dt=qt.getUniforms(),wt=Ce.uniforms;if(v.useProgram(qt.program)&&(ln=!0,Fn=!0,Si=!0),J.id!==oe&&(oe=J.id,Fn=!0),Ce.needsLights){const pt=Hh(S.state.lightProbeGridArray,Q);Ce.lightProbeGrid!==pt&&(Ce.lightProbeGrid=pt,Fn=!0)}if(ln||pe!==L){v.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),dt.setValue(N,"projectionMatrix",L.projectionMatrix),dt.setValue(N,"viewMatrix",L.matrixWorldInverse);const On=dt.map.cameraPosition;On!==void 0&&On.setValue(N,ht.setFromMatrixPosition(L.matrixWorld)),R.logarithmicDepthBuffer&&dt.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&dt.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),pe!==L&&(pe=L,Fn=!0,Si=!0)}if(Ce.needsLights&&(Vt.state.directionalShadowMap.length>0&&dt.setValue(N,"directionalShadowMap",Vt.state.directionalShadowMap,z),Vt.state.spotShadowMap.length>0&&dt.setValue(N,"spotShadowMap",Vt.state.spotShadowMap,z),Vt.state.pointShadowMap.length>0&&dt.setValue(N,"pointShadowMap",Vt.state.pointShadowMap,z)),Q.isSkinnedMesh){dt.setOptional(N,Q,"bindMatrix"),dt.setOptional(N,Q,"bindMatrixInverse");const pt=Q.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),dt.setValue(N,"boneTexture",pt.boneTexture,z))}Q.isBatchedMesh&&(dt.setOptional(N,Q,"batchingTexture"),dt.setValue(N,"batchingTexture",Q._matricesTexture,z),dt.setOptional(N,Q,"batchingIdTexture"),dt.setValue(N,"batchingIdTexture",Q._indirectTexture,z),dt.setOptional(N,Q,"batchingColorTexture"),Q._colorsTexture!==null&&dt.setValue(N,"batchingColorTexture",Q._colorsTexture,z));const Un=ne.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&G.update(Q,ne,qt),(Fn||Ce.receiveShadow!==Q.receiveShadow)&&(Ce.receiveShadow=Q.receiveShadow,dt.setValue(N,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(wt.envMapIntensity.value=X.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=R1()),Fn){if(dt.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ce.needsLights&&Wh(wt,Si),Te&&J.fog===!0&&ue.refreshFogUniforms(wt,Te),ue.refreshMaterialUniforms(wt,J,ie,V,S.state.transmissionRenderTarget[L.id]),Ce.needsLights&&Ce.lightProbeGrid){const pt=Ce.lightProbeGrid;wt.probesSH.value=pt.texture,wt.probesMin.value.copy(pt.boundingBox.min),wt.probesMax.value.copy(pt.boundingBox.max),wt.probesResolution.value.copy(pt.resolution)}Sr.upload(N,qc(Ce),wt,z)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Sr.upload(N,qc(Ce),wt,z),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&dt.setValue(N,"center",Q.center),dt.setValue(N,"modelViewMatrix",Q.modelViewMatrix),dt.setValue(N,"normalMatrix",Q.normalMatrix),dt.setValue(N,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const pt=J.uniformsGroups;for(let On=0,Ei=pt.length;On<Ei;On++){const Kc=pt[On];he.update(Kc,qt),he.bind(Kc,qt)}}return qt}function Wh(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function $h(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(L,X,ne){const J=B.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),B.get(L.texture).__webglTexture=X,B.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){const ne=B.get(L);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,ne=0){te=L,q=X,$=ne;let J=null,Q=!1,Te=!1;if(L){const Ee=B.get(L);if(Ee.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(N.FRAMEBUFFER,Ee.__webglFramebuffer),ge.copy(L.viewport),ye.copy(L.scissor),Ue=L.scissorTest,v.viewport(ge),v.scissor(ye),v.setScissorTest(Ue),oe=-1;return}else if(Ee.__webglFramebuffer===void 0)z.setupRenderTarget(L);else if(Ee.__hasExternalTextures)z.rebindTextures(L,B.get(L.texture).__webglTexture,B.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const We=L.depthTexture;if(Ee.__boundDepthTexture!==We){if(We!==null&&B.has(We)&&(L.width!==We.image.width||L.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(L)}}const Ie=L.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Te=!0);const Oe=B.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Oe[X])?J=Oe[X][ne]:J=Oe[X],Q=!0):L.samples>0&&z.useMultisampledRTT(L)===!1?J=B.get(L).__webglMultisampledFramebuffer:Array.isArray(Oe)?J=Oe[ne]:J=Oe,ge.copy(L.viewport),ye.copy(L.scissor),Ue=L.scissorTest}else ge.copy(Re).multiplyScalar(ie).floor(),ye.copy(Ye).multiplyScalar(ie).floor(),Ue=Ge;if(ne!==0&&(J=D),v.bindFramebuffer(N.FRAMEBUFFER,J)&&v.drawBuffers(L,J),v.viewport(ge),v.scissor(ye),v.setScissorTest(Ue),Q){const Ee=B.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,ne)}else if(Te){const Ee=X;for(let Ie=0;Ie<L.textures.length;Ie++){const Oe=B.get(L.textures[Ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ie,Oe.__webglTexture,ne,Ee)}}else if(L!==null&&ne!==0){const Ee=B.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,ne)}oe=-1},this.readRenderTargetPixels=function(L,X,ne,J,Q,Te,Ne,Ee=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=B.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne]),Ie){v.bindFramebuffer(N.FRAMEBUFFER,Ie);try{const Oe=L.textures[Ee],We=Oe.format,qe=Oe.type;if(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),!R.textureFormatReadable(We)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(qe)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-J&&ne>=0&&ne<=L.height-Q&&N.readPixels(X,ne,J,Q,_e.convert(We),_e.convert(qe),Te)}finally{const Oe=te!==null?B.get(te).__webglFramebuffer:null;v.bindFramebuffer(N.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(L,X,ne,J,Q,Te,Ne,Ee=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=B.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne]),Ie)if(X>=0&&X<=L.width-J&&ne>=0&&ne<=L.height-Q){v.bindFramebuffer(N.FRAMEBUFFER,Ie);const Oe=L.textures[Ee],We=Oe.format,qe=Oe.type;if(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),!R.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.bufferData(N.PIXEL_PACK_BUFFER,Te.byteLength,N.STREAM_READ),N.readPixels(X,ne,J,Q,_e.convert(We),_e.convert(qe),0);const ct=te!==null?B.get(te).__webglFramebuffer:null;v.bindFramebuffer(N.FRAMEBUFFER,ct);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zx(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Te),N.deleteBuffer(Be),N.deleteSync(bt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,ne=0){const J=Math.pow(2,-ne),Q=Math.floor(L.image.width*J),Te=Math.floor(L.image.height*J),Ne=X!==null?X.x:0,Ee=X!==null?X.y:0;z.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,Ne,Ee,Q,Te),v.unbindTexture()},this.copyTextureToTexture=function(L,X,ne=null,J=null,Q=0,Te=0){let Ne,Ee,Ie,Oe,We,qe,Be,ct,bt;const Mt=L.isCompressedTexture?L.mipmaps[Te]:L.image;if(ne!==null)Ne=ne.max.x-ne.min.x,Ee=ne.max.y-ne.min.y,Ie=ne.isBox3?ne.max.z-ne.min.z:1,Oe=ne.min.x,We=ne.min.y,qe=ne.isBox3?ne.min.z:0;else{const wt=Math.pow(2,-Q);Ne=Math.floor(Mt.width*wt),Ee=Math.floor(Mt.height*wt),L.isDataArrayTexture?Ie=Mt.depth:L.isData3DTexture?Ie=Math.floor(Mt.depth*wt):Ie=1,Oe=0,We=0,qe=0}J!==null?(Be=J.x,ct=J.y,bt=J.z):(Be=0,ct=0,bt=0);const lt=_e.convert(X.format),Lt=_e.convert(X.type);let Ce;X.isData3DTexture?(z.setTexture3D(X,0),Ce=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(z.setTexture2DArray(X,0),Ce=N.TEXTURE_2D_ARRAY):(z.setTexture2D(X,0),Ce=N.TEXTURE_2D),v.activeTexture(N.TEXTURE0),v.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),v.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),v.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const Vt=v.getParameter(N.UNPACK_ROW_LENGTH),nt=v.getParameter(N.UNPACK_IMAGE_HEIGHT),qt=v.getParameter(N.UNPACK_SKIP_PIXELS),ln=v.getParameter(N.UNPACK_SKIP_ROWS),Fn=v.getParameter(N.UNPACK_SKIP_IMAGES);v.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),v.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),v.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),v.pixelStorei(N.UNPACK_SKIP_ROWS,We),v.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const Si=L.isDataArrayTexture||L.isData3DTexture,dt=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){const wt=B.get(L),Un=B.get(X),pt=B.get(wt.__renderTarget),On=B.get(Un.__renderTarget);v.bindFramebuffer(N.READ_FRAMEBUFFER,pt.__webglFramebuffer),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Ei=0;Ei<Ie;Ei++)Si&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,B.get(L).__webglTexture,Q,qe+Ei),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,B.get(X).__webglTexture,Te,bt+Ei)),N.blitFramebuffer(Oe,We,Ne,Ee,Be,ct,Ne,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);v.bindFramebuffer(N.READ_FRAMEBUFFER,null),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||B.has(L)){const wt=B.get(L),Un=B.get(X);v.bindFramebuffer(N.READ_FRAMEBUFFER,O),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,j);for(let pt=0;pt<Ie;pt++)Si?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.__webglTexture,Q,qe+pt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wt.__webglTexture,Q),dt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Un.__webglTexture,Te,bt+pt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Un.__webglTexture,Te),Q!==0?N.blitFramebuffer(Oe,We,Ne,Ee,Be,ct,Ne,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):dt?N.copyTexSubImage3D(Ce,Te,Be,ct,bt+pt,Oe,We,Ne,Ee):N.copyTexSubImage2D(Ce,Te,Be,ct,Oe,We,Ne,Ee);v.bindFramebuffer(N.READ_FRAMEBUFFER,null),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else dt?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Ce,Te,Be,ct,bt,Ne,Ee,Ie,lt,Lt,Mt.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,Te,Be,ct,bt,Ne,Ee,Ie,lt,Mt.data):N.texSubImage3D(Ce,Te,Be,ct,bt,Ne,Ee,Ie,lt,Lt,Mt):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Te,Be,ct,Ne,Ee,lt,Lt,Mt.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Te,Be,ct,Mt.width,Mt.height,lt,Mt.data):N.texSubImage2D(N.TEXTURE_2D,Te,Be,ct,Ne,Ee,lt,Lt,Mt);v.pixelStorei(N.UNPACK_ROW_LENGTH,Vt),v.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nt),v.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),v.pixelStorei(N.UNPACK_SKIP_ROWS,ln),v.pixelStorei(N.UNPACK_SKIP_IMAGES,Fn),Te===0&&X.generateMipmaps&&N.generateMipmap(Ce),v.unbindTexture()},this.initRenderTarget=function(L){B.get(L).__webglFramebuffer===void 0&&z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?z.setTextureCube(L,0):L.isData3DTexture?z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?z.setTexture2DArray(L,0):z.setTexture2D(L,0),v.unbindTexture()},this.resetState=function(){q=0,$=0,te=null,v.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const ps=[{text:"ВЫ ГОТОВЫ?",sub:"канал синхронизирован",crack:0,light:2875596},{text:"УСАЖИВАЙТЕСЬ ПОУДОБНЕЕ",sub:"протокол начат",crack:1,light:15357964},{text:"ВЫБИРАЙТЕ КАПИТАНОВ",sub:"формирование команд",crack:2,light:2875596},{text:"ПОЧТИ ЗАГРУЗИЛИ ВОПРОСЫ...",sub:"база вопросов синхронизируется",crack:3,light:15357964},{text:"ВСЕ НА МЕСТЕ",sub:"все каналы подтверждены",crack:3,light:10116351},{text:"ПОГНАЛИ!",sub:"раунд 01 // на связи",crack:4,light:15357964,final:!0}],Sh=620,C1=560,N1=300,Td=2800,hr=850,Ad=["#2be0cc","#ea580c","#9a5cff","#ff3d7f","#4d9fff","#c6ff3d"],Rd=210,Wa=300,Cd=.42,Nd=740,fr=n=>-(n+1)*Sh,P1=n=>n===1?1:1-Math.pow(2,-10*n),ai=n=>new Promise(e=>setTimeout(e,n)),Pd=["SYNC","AUTH","NODE","PING","LOAD","SCAN","LINK","BUFF","CORE","GRID"];function Ld(n){return Array.from({length:n},(e,t)=>`0x${Math.floor(Math.random()*65535).toString(16).toUpperCase().padStart(4,"0")} ${Pd[t%Pd.length]}`)}function L1({onDone:n,theatre:e=!1}){const t=U.useRef(null),i=U.useRef(null),s=U.useRef(null),a=U.useRef(null),o=U.useRef(null),c=U.useRef(null),l=U.useRef(null),u=U.useRef(null),d=U.useRef(null),f=U.useRef(null),p=U.useRef(n);p.current=n,tu();const m=U.useMemo(()=>Ld(16),[]),x=U.useMemo(()=>Ld(16),[]);return U.useEffect(()=>{let M=!1,g=!1;const h=()=>{g||(g=!0,p.current())};let _=null;function y(){if(!_)try{const N=window.AudioContext??window.webkitAudioContext;_=new N}catch{}return _}function b(){const N=y();if(!N)return;N.state==="suspended"&&N.resume();const ee=N.currentTime,Y=N.createOscillator();Y.type="sine",Y.frequency.setValueAtTime(130,ee),Y.frequency.exponentialRampToValueAtTime(42,ee+.16);const R=N.createGain();R.gain.setValueAtTime(1,ee),R.gain.exponentialRampToValueAtTime(.001,ee+.38),Y.connect(R).connect(N.destination),Y.start(ee),Y.stop(ee+.42);const v=Math.floor(N.sampleRate*.14),F=N.createBuffer(1,v,N.sampleRate),B=F.getChannelData(0);for(let k=0;k<v;k++)B[k]=(Math.random()*2-1)*Math.pow(1-k/v,2.2);const z=N.createBufferSource();z.buffer=F;const Z=N.createBiquadFilter();Z.type="lowpass",Z.frequency.value=850;const W=N.createGain();W.gain.setValueAtTime(.55,ee),W.gain.exponentialRampToValueAtTime(.001,ee+.13),z.connect(Z).connect(W).connect(N.destination),z.start(ee)}function E(){const N=s.current;N&&(N.currentTime=0,N.play().catch(()=>{}))}const S=i.current,T=(S==null?void 0:S.getContext("2d"))??null;let w=[],A=0;function I(){S&&(S.width=window.innerWidth,S.height=window.innerHeight)}I();function P(N,ee){w=[];let Y=0;const R=6;function v(B,z,Z,W,k,H){const se=3+Math.floor(Math.random()*3),ue=[[B,z]];let ce=Z,le=B,me=z;for(let we=0;we<se;we++){ce+=(Math.random()-.5)*.6;const De=W/se;if(le+=Math.cos(ce)*De,me+=Math.sin(ce)*De,ue.push([le,me]),k>0&&Math.random()<.5){const G=ce+(Math.random()<.5?1:-1)*(.5+Math.random()*.9);v(le,me,G,W*(.35+Math.random()*.3),k-1,H*.78)}}w.push({pts:ue,color:Ad[Y++%Ad.length],width:H})}const F=[ee*(.06+Math.random()*.1),ee*(.84+Math.random()*.1)];for(let B=0;B<R;B++){const z=N*(.15+Math.random()*.7),Z=B<F.length?F[B]:ee*(.1+Math.random()*.8),W=9+Math.floor(Math.random()*6);for(let k=0;k<W;k++){const H=k/W*Math.PI*2+(Math.random()-.5)*.4,se=Math.max(N,ee)*(.18+Math.random()*.38);v(z,Z,H,se,2,.9)}}}function C(N){if(!T||N<=0)return;const ee=Math.min(1,N/2.4),Y=Math.round(w.length*ee);for(let R=0;R<Y;R++){const v=w[R];T.lineWidth=v.width*(.9+N*.1),T.strokeStyle=v.color,T.globalAlpha=.75+N*.1,T.shadowColor=v.color,T.shadowBlur=5+N*2.2,T.beginPath(),v.pts.forEach(([F,B],z)=>z===0?T.moveTo(F,B):T.lineTo(F,B)),T.stroke()}T.globalAlpha=1,T.shadowBlur=0}function D(N,ee,Y){T&&(T.clearRect(0,0,ee,Y),C(N))}function O(){const N=d.current;N&&(N.classList.remove("intro-hit"),N.offsetWidth,N.classList.add("intro-hit"))}function j(){var ee,Y,R,v;const N=(ee=o.current)==null?void 0:ee.firstElementChild;N&&(N.classList.remove("intro-rgbslam"),N.offsetWidth,N.classList.add("intro-rgbslam")),(Y=o.current)==null||Y.classList.remove("intro-jitter"),(R=o.current)==null||R.offsetWidth,(v=o.current)==null||v.classList.add("intro-jitter"),O(),Ve()}async function q(){for(let N=5;N>=1&&!M;N--){const ee=o.current;if(!ee)return;ee.innerHTML="";const Y=document.createElement("div");Y.className="intro-glyph",Y.setAttribute("data-t",String(N)),Y.textContent=String(N),ee.appendChild(Y),j(),b(),await Y.animate([{transform:"scale(.4)",opacity:0,filter:"blur(14px)"},{transform:"scale(1.22)",opacity:1,filter:"blur(0px)",offset:.55},{transform:"scale(1)",opacity:1,filter:"blur(0px)"}],{duration:hr*.7,easing:"cubic-bezier(.2,1.4,.4,1)"}).finished,await ai(hr*.3)}}let $=null,te=null,oe=null,pe=0,ge=!1,ye=-1;const be=document.createElement("canvas").getContext("2d");be.font=`700 ${Rd}px "Rajdhani", sans-serif`;const ke=[],re=[];function V(N,ee){const Y=Math.ceil(be.measureText(N).width),R=Math.max(200,Y+120),v=document.createElement("canvas");v.width=R,v.height=Wa;const F=v.getContext("2d");F.font=`700 ${Rd}px "Rajdhani", sans-serif`,F.textAlign="center",F.textBaseline="middle",F.shadowColor=ee,F.shadowBlur=56,F.fillStyle="#d24e01",F.fillText(N,R/2,Wa/2);const B=new ch(v);B.anisotropy=4;let z=R*Cd,Z=Wa*Cd;if(z>Nd){const W=Nd/z;z*=W,Z*=W}return{tex:B,worldW:z,worldH:Z}}function ie(N,ee,Y){const{tex:R,worldW:v,worldH:F}=V(N,Y),B=new is(v,F),z=new Kn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Z=new xt(B,z);Z.position.set(0,10,ee),Z.visible=!1,te.add(Z);const W=new xt(B,new Kn({map:R,transparent:!0,depthWrite:!1,blending:vi,color:2875596,opacity:0})),k=new xt(B,new Kn({map:R,transparent:!0,depthWrite:!1,blending:vi,color:10116351,opacity:0}));return W.position.copy(Z.position),k.position.copy(Z.position),W.visible=!1,k.visible=!1,te.add(W),te.add(k),re.push(B,z,R,W.material,k.material),{mesh:Z,ghostCy:W,ghostMg:k}}const fe={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0};let Pe,Re;function Ye(){const N=t.current;if(!N)return;$=new wh({canvas:N,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),$.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),te=new ih,te.fog=new jr(263946,.0011),oe=new Gt(62,window.innerWidth/window.innerHeight,1,6e3),oe.position.set(0,0,40),te.add(new ph(928300,1.1));const ee=Sh*ps.length+500,Y=900,R=new Ot,v=new Float32Array(Y*3),F=new Float32Array(Y*3),B=[2875596,15357964,15357964,10116351];for(let k=0;k<Y;k++){const H=60+Math.random()*260,se=Math.random()*Math.PI*2;v[k*3]=Math.cos(se)*H,v[k*3+1]=Math.sin(se)*H,v[k*3+2]=-Math.random()*ee;const ue=new Je(B[k%B.length]);F[k*3]=ue.r,F[k*3+1]=ue.g,F[k*3+2]=ue.b}R.setAttribute("position",new jt(v,3)),R.setAttribute("color",new jt(F,3));const z=new Gr({size:3.4,vertexColors:!0,transparent:!0,opacity:.85});te.add(new Cc(R,z)),re.push(R,z),ps.forEach((k,H)=>{const se=fr(H),ue="#"+k.light.toString(16).padStart(6,"0");ke.push(ie(k.text,se,ue));const ce=new xi(k.light,2.4,900,2);ce.position.set(0,40,se+60),te.add(ce)}),Pe=new xi(15357964,4,550,2),Re=new xi(10116351,2.6,550,2),te.add(Pe),te.add(Re),ge=!0,Ge();const Z=Math.random()*1e3;fe.camZ=0;function W(k){if(!$||!te||!oe)return;{const ce=Math.sin(k*.0016+Z)*1.1+Math.sin(k*.0043)*.5,le=Math.cos(k*.002+Z)*.9+Math.cos(k*.0038)*.45;oe.position.x=ce+fe.camX,oe.position.y=le+6}oe.position.z=fe.camZ+fe.warpKick;const H=fe.yawKick,se=oe.position.x+Math.sin(H)*640;oe.lookAt(se,oe.position.y-4,fe.focusZ),oe.rotateZ(-H*.5);const ue=62+fe.fovKick*14;oe.fov!==ue&&(oe.fov=ue,oe.updateProjectionMatrix()),Pe.position.set(Math.sin(k*6e-4)*80,30,fe.camZ-120),Re.position.set(Math.cos(k*7e-4)*80,-10,fe.camZ-200),ke.forEach(ce=>{ce.mesh.visible&&ce.mesh.quaternion.copy(oe.quaternion),ce.ghostCy.visible&&ce.ghostCy.quaternion.copy(oe.quaternion),ce.ghostMg.visible&&ce.ghostMg.quaternion.copy(oe.quaternion)}),$.render(te,oe),pe=requestAnimationFrame(W)}pe=requestAnimationFrame(W)}function Ge(){!ge||!$||!oe||($.setSize(window.innerWidth,window.innerHeight),oe.aspect=window.innerWidth/window.innerHeight,oe.updateProjectionMatrix())}function Ke(){Ge(),I(),P(window.innerWidth,window.innerHeight),D(A,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ke,{passive:!0});function $e(N,ee=650){const Y=ye;ye=N;const R=ke[N];if(!R)return;R.mesh.visible=!0,R.mesh.material.opacity=0;const v=Y>=0?ke[Y]:null,F=performance.now();function B(){const z=Math.min(1,(performance.now()-F)/ee);R.mesh.material.opacity=z,v&&(v.mesh.material.opacity=1-z),z<1?requestAnimationFrame(B):v&&(v.mesh.visible=!1)}B()}function Ve(){if(ye<0)return;const N=ke[ye];if(!N)return;const ee=16+Math.random()*14;N.ghostCy.visible=!0,N.ghostCy.material.opacity=.6,N.ghostCy.position.x=-ee,N.ghostMg.visible=!0,N.ghostMg.material.opacity=.6,N.ghostMg.position.x=ee,setTimeout(()=>{N.ghostCy.material.opacity=0,N.ghostCy.visible=!1,N.ghostCy.position.x=0,N.ghostMg.material.opacity=0,N.ghostMg.visible=!1,N.ghostMg.position.x=0},140+Math.random()*100)}async function ot(N,ee,Y,R,v){const F=fe.camZ,B=fe.camX,z=performance.now();return fe.warpKick=(Math.random()-.5)*34,fe.yawKick=v*R,fe.fovKick=1,new Promise(Z=>{function W(k){const H=Math.min(1,(k-z)/Y),se=P1(H);fe.camZ=F+(N-F)*se,fe.camX=B+(ee-B)*se,fe.warpKick*=.92,fe.yawKick*=.975,fe.fovKick*=.965,H<1?requestAnimationFrame(W):Z()}requestAnimationFrame(W)})}function ht(N=1,ee=420){if(!ge||!T||!t.current)return;const Y=window.innerWidth,R=window.innerHeight,v=performance.now()+ee;function F(){if(performance.now()>v){D(A,Y,R);return}T.clearRect(0,0,Y,R),C(A);const z=5+Math.floor(Math.random()*8*N);for(let W=0;W<z;W++){const k=Math.random()*R,H=4+Math.random()*52*N,se=(Math.random()-.5)*130*N;try{T.drawImage(t.current,0,k,Y,H,se,k,Y,H)}catch{}}const Z=Math.round(6*N);T.globalCompositeOperation="screen";for(let W=0;W<Z;W++){const k=Math.random()*R;T.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],T.globalAlpha=.35+Math.random()*.35,T.lineWidth=.6+Math.random()*1.6,T.beginPath(),T.moveTo(0,k),T.lineTo(Y,k),T.stroke()}if(T.globalCompositeOperation="source-over",T.globalAlpha=1,Math.random()<N*.12){T.globalAlpha=.5;for(let W=0;W<220;W++)T.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",T.fillRect(Math.random()*Y,Math.random()*R,2,2);T.globalAlpha=1}requestAnimationFrame(F)}F()}function ve(N=1,ee=340){if(!ge||!T)return;const Y=window.innerWidth,R=window.innerHeight,v=Y/2,F=R/2,B=12+Math.floor(10*N),z=Array.from({length:B},()=>Math.random()*Math.PI*2),Z=performance.now();function W(){const H=(performance.now()-Z)/ee;if(H>=1){D(A,Y,R);return}T.save(),T.globalCompositeOperation="screen",z.forEach(se=>{const ue=30+H*300,ce=ue+90+Math.random()*150,le=v+Math.cos(se)*ue,me=F+Math.sin(se)*ue,we=v+Math.cos(se)*ce,De=F+Math.sin(se)*ce;T.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",T.globalAlpha=(1-H)*(.28+Math.random()*.32)*N,T.lineWidth=1.2+Math.random()*1.8,T.beginPath(),T.moveTo(le,me),T.lineTo(we,De),T.stroke()}),T.restore(),requestAnimationFrame(W)}W()}async function xe(N=900){const ee=window.innerWidth,Y=window.innerHeight;if(!T)return;const R=performance.now(),v=w.map(()=>Math.random()*.25);await new Promise(F=>{function B(){const z=Math.min(1,(performance.now()-R)/N);T.clearRect(0,0,ee,Y),w.forEach((Z,W)=>{const k=Math.min(1,Math.max(0,(z-v[W])/(1-v[W])));if(k<=0)return;const H=Z.pts,se=H.length-1,ue=k*se;T.lineWidth=Z.width*(1+z*.4),T.strokeStyle=Z.color,T.globalAlpha=.65+z*.3,T.shadowColor=Z.color,T.shadowBlur=3+z*5,T.beginPath(),T.moveTo(H[0][0],H[0][1]);for(let me=0;me<Math.floor(ue);me++)T.lineTo(H[me+1][0],H[me+1][1]);const ce=Math.floor(ue),le=ue-ce;if(ce<se&&le>0){const[me,we]=H[ce],[De,G]=H[ce+1];T.lineTo(me+(De-me)*le,we+(G-we)*le)}T.stroke()}),T.globalAlpha=1,T.shadowBlur=0,z<1?requestAnimationFrame(B):F()}B()})}async function je(){var k;O(),(k=o.current)==null||k.classList.add("intro-jitter");const N=f.current;if(!N)return;N.innerHTML="";const ee=window.innerWidth,Y=window.innerHeight,R=11,v=8,F=ee/R,B=Y/v,z=ee/2,Z=Y/2,W=[];for(let H=0;H<v;H++)for(let se=0;se<R;se++){const ue=se*F,ce=H*B,le=()=>(Math.random()-.5)*16,me=document.createElement("div");me.className="intro-shard",me.style.left=ue+"px",me.style.top=ce+"px",me.style.width=F+2+"px",me.style.height=B+2+"px",me.style.clipPath=`polygon(${le()}px ${le()}px, ${F+le()}px ${le()}px, ${F+le()}px ${B+le()}px, ${le()}px ${B+le()}px)`,N.appendChild(me);const we=ue+F/2-z,De=ce+B/2-Z,G=Math.hypot(we,De)||1;W.push({div:me,dx:we/G,dy:De/G,delay:G/Math.max(ee,Y)*220+Math.random()*80})}W.forEach(({div:H,dx:se,dy:ue,delay:ce})=>{const le=60+Math.random()*140,me=420+Math.random()*420,we=(Math.random()-.5)*420;H.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.95,offset:0},{transform:`translate(${se*le}px, ${ue*le-20}px) rotate(${we*.3}deg) scale(.9)`,opacity:.9,offset:.22},{transform:`translate(${se*le*1.4}px, ${ue*le+me}px) rotate(${we}deg) scale(.35)`,opacity:0,offset:1}],{duration:1300,delay:ce,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await ai(1600),N.innerHTML=""}async function ae(){var N;if(e){for(const ee of["3","2","1","Занавес!"]){if(M)return;o.current&&(o.current.textContent=ee),b(),await ai(hr)}if(await ai(hr),M)return;E();for(const ee of ps){if(M)return;o.current&&(o.current.textContent=ee.text),await ai(Td)}await ai(2650),M||h();return}if(P(window.innerWidth,window.innerHeight),Ye(),a.current&&(a.current.style.display="flex"),await q(),!M){a.current&&(a.current.style.display="none"),(N=l.current)==null||N.classList.add("intro-on"),E();for(let ee=0;ee<ps.length&&!M;ee++){const Y=ps[ee];A=Y.crack,u.current&&(u.current.innerHTML=Y.final?Y.sub:`${Y.sub} · трещина канала <b>${Y.crack}/4</b>`),$e(ee),fe.focusZ=fr(ee);const R=ee%2===0?1:-1,v=Y.final?0:R*60,F=Y.final?fr(ee)-N1:fr(ee)+C1;if(await ot(F,v,Td,.5+Y.crack*.09,R),M)return;j(),ht(Math.min(1,.5+Y.crack*.14),Y.final?300:260),Y.final||ve(.8+Y.crack*.1,320),D(A,window.innerWidth,window.innerHeight)}M||(await xe(900),!M&&(await ai(150),await je(),!M&&h()))}}return ae(),()=>{M=!0,window.removeEventListener("resize",Ke),cancelAnimationFrame(pe),re.forEach(N=>N.dispose()),$==null||$.dispose(),_==null||_.close().catch(()=>{})}},[e]),e?r.jsx(Qt,{title:"",label:"",className:"th-close",children:r.jsxs("div",{className:"th-prologue",children:[r.jsx(Eu,{}),r.jsx("img",{src:sc("logo.webp"),alt:"Квиз Парти"}),r.jsx("div",{ref:o,"aria-live":"polite"}),r.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})}):r.jsx("div",{className:"host-screen grid-bg intro-screen",children:r.jsxs("div",{className:"intro-root",children:[r.jsx("canvas",{ref:t,className:"intro-gl"}),r.jsx("canvas",{ref:i,className:"intro-crack"}),r.jsx("div",{ref:f,className:"intro-shatter-layer"}),r.jsx("div",{className:"intro-vignette"}),r.jsx("div",{className:"intro-scanlines"}),r.jsx("div",{ref:d,className:"intro-noise"}),r.jsx("div",{className:"intro-bracket tl",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-bracket tr",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-bracket bl",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-bracket br",children:r.jsx("b",{})}),r.jsx("div",{className:"intro-ticker left",children:r.jsx("div",{className:"intro-ticker-col",children:[...m,...m].map((M,g)=>r.jsx("span",{className:g%6===0?"hi":void 0,children:M},g))})}),r.jsx("div",{className:"intro-ticker right",children:r.jsx("div",{className:"intro-ticker-col",children:[...x,...x].map((M,g)=>r.jsx("span",{className:g%5===0?"hi":void 0,children:M},g))})}),r.jsxs("div",{ref:a,className:"intro-stage",children:[r.jsx("div",{className:"intro-eyebrow",children:"protocol // boot sequence"}),r.jsx("div",{ref:o,className:"intro-frame"}),r.jsx("div",{ref:c,className:"intro-subline",children:"инициализация канала связи…"})]}),r.jsx("div",{ref:l,className:"intro-flight-label",children:r.jsx("div",{ref:u,className:"intro-subline"})}),r.jsx(oc,{}),r.jsx("audio",{ref:s,src:"/quiz-party/intro.mp3",preload:"auto"})]})})}const I1=[{text:"Вопросы кончились",sub:"сближение с массивом данных",crack:0,light:2875596},{text:"Считаем результаты..",sub:"манёвр уклонения выполнен",crack:1,light:15357964},{text:"Финал уже близко",sub:"отказ двигателя левого борта",crack:2,light:16723804},{text:"Кто же победил?",sub:"критический разлом системы",crack:4,light:10116351,final:!0}],$a=[3400,2700,2200,1900],tc=640,Id=560,D1=320,Dd=["#2be0cc","#ea580c","#9a5cff","#ff2f5c","#4d9fff"],Xa=220,pr=300,Fd=.46,Ud=820,ms=n=>-(n+1)*tc,F1=n=>n===1?1:1-Math.pow(2,-10*n),xs=n=>new Promise(e=>setTimeout(e,n));function U1(){const n=new pi,e=[],t=new ri({color:8003624,metalness:.55,roughness:.38,emissive:1705224,emissiveIntensity:.4}),i=new Nc(.42,.95,12),s=new xt(i,t);s.rotation.x=Math.PI/2,s.position.set(0,0,-1.55),n.add(s),e.push(i,t);const a=new Wi(.42,.36,1.9,12),o=new xt(a,t);o.rotation.x=Math.PI/2,o.position.set(0,0,-.15),n.add(o),e.push(a);const c=new bi(.5,.14,1),l=new ri({color:1316636,metalness:.5,roughness:.6}),u=new xt(c,l);u.position.set(.08,.38,-.1),u.rotation.z=.1,n.add(u),e.push(c,l);const d=new ri({color:790547,emissive:2875596,emissiveIntensity:2.2,metalness:.2,roughness:.3}),f=new Fr(.13,12,12),p=new xt(f,d);p.position.set(0,-.05,-2),n.add(p),e.push(f,d);const m=new Fr(.06,8,8);[-.22,.22].forEach(A=>{const I=new xt(m,d);I.position.set(A,.12,-1.7),n.add(I)}),e.push(m);const x=new Wi(.06,.06,1.4,6),M=new ri({color:1711394,metalness:.7,roughness:.4});e.push(x,M);const g=new bi(.04,.86,.05),h=new ri({color:658447,metalness:.4,roughness:.6});e.push(g,h);const _=new Wi(.5,.5,.07,16),y=new ri({color:1382429,metalness:.6,roughness:.45});e.push(_,y);const b=new Pc(.6,.09,8,20);e.push(b);function E(A,I){const P=new pi,C=new xt(x,M);C.rotation.z=Math.PI/2,C.position.set(A*.72,-.08,.15),P.add(C);const D=A*1.45,O=new xt(_,y);O.rotation.x=Math.PI/2,O.position.set(D,-.08,.15),P.add(O);const j=new ri({color:855826,metalness:.75,roughness:.3,emissive:I,emissiveIntensity:1.4}),q=new xt(b,j);q.position.copy(O.position),P.add(q),e.push(j);const $=new pi;$.position.copy(O.position);for(let te=0;te<5;te++){const oe=new xt(g,h);oe.rotation.z=te/5*Math.PI,$.add(oe)}return P.add($),{pod:P,rim:q,spokes:$}}const S=E(-1,2875596),T=E(1,15357964);n.add(S.pod,T.pod);const w=new xi(2875596,2.2,14,2);return w.position.set(0,0,-1.4),n.add(w),{group:n,rotorL:S,rotorR:T,engineLight:w,disposables:e}}function O1(n=60){const e=new Ot,t=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n*3);e.setAttribute("position",new jt(t,3));const a=new Gr({color:16757575,size:2.6,transparent:!0,opacity:.9,blending:vi,depthWrite:!1}),o=new Cc(e,a);let c=0;function l(d,f,p,m){for(let x=0;x<m;x++){const M=c;c=(c+1)%n,i[M]=.4+Math.random()*.35,t[M*3]=d,t[M*3+1]=f,t[M*3+2]=p,s[M*3]=(Math.random()-.5)*3.2,s[M*3+1]=(Math.random()-.5)*3.2-1,s[M*3+2]=(Math.random()-.5)*3.2}}function u(d){for(let f=0;f<n;f++){if(i[f]<=0){t[f*3+1]=-9999;continue}i[f]-=d,t[f*3]+=s[f*3]*d,t[f*3+1]+=s[f*3+1]*d,t[f*3+2]+=s[f*3+2]*d,i[f]<=0&&(t[f*3+1]=-9999)}e.attributes.position.needsUpdate=!0}return{points:o,geo:e,mat:a,spawn:l,tick:u}}function B1({onDone:n,phases:e=I1}){const t=U.useRef(null),i=U.useRef(null),s=U.useRef(null),a=U.useRef(null),o=U.useRef(null),c=U.useRef(null),l=U.useRef(null),u=U.useRef(n);u.current=n;const d=U.useRef(e);d.current=e;const f=U.useRef(()=>{});tu();const p=U.useMemo(()=>e.map(m=>m.text).join(" → "),[e]);return U.useEffect(()=>{let m=!1,x=!1;const M=()=>{x||(x=!0,u.current())};f.current=M;const g=d.current,h=l.current,_=i.current,y=(_==null?void 0:_.getContext("2d"))??null;let b=[],E=0;function S(){_&&(_.width=window.innerWidth,_.height=window.innerHeight)}S();function T(ae,N){b=[];let ee=0;const Y=7;function R(F,B,z,Z,W,k){const H=3+Math.floor(Math.random()*4),se=[[F,B]];let ue=z,ce=F,le=B;for(let me=0;me<H;me++){ue+=(Math.random()-.5)*.9;const we=Z/H*(.55+Math.random()*.85);if(ce+=Math.cos(ue)*we,le+=Math.sin(ue)*we,se.push([ce,le]),W>0&&Math.random()<.58){const De=ue+(Math.random()<.5?1:-1)*(.4+Math.random()*1.1);R(ce,le,De,Z*(.3+Math.random()*.35),W-1,k*.76)}}b.push({pts:se,color:Dd[ee++%Dd.length],width:k})}for(let F=0;F<Y;F++){const B=ae*(.1+Math.random()*.8),z=N*(.08+Math.random()*.84),Z=7+Math.floor(Math.random()*7);let W=Math.random()*Math.PI*2;for(let k=0;k<Z;k++){W+=Math.PI*2/Z*(.55+Math.random()*.9);const H=Math.max(ae,N)*(.16+Math.random()*.46);R(B,z,W,H,2,.9)}}b.slice().forEach(F=>{if(F.pts.length<3||Math.random()>=.55)return;const[B,z]=F.pts[1+Math.floor(Math.random()*(F.pts.length-2))];R(B,z,Math.random()*Math.PI*2,Math.max(ae,N)*(.08+Math.random()*.22),1,.55)})}function w(ae){if(!y||ae<=0)return;const N=Math.min(1,ae/2.5),ee=Math.round(b.length*N);for(let Y=0;Y<ee;Y++){const R=b[Y];y.lineWidth=R.width*(.9+ae*.1),y.strokeStyle=R.color,y.globalAlpha=.7+ae*.07,y.shadowColor=R.color,y.shadowBlur=5+ae*2.4,y.beginPath(),R.pts.forEach(([v,F],B)=>B===0?y.moveTo(v,F):y.lineTo(v,F)),y.stroke()}y.globalAlpha=1,y.shadowBlur=0}function A(ae,N,ee){y&&(y.clearRect(0,0,N,ee),w(ae))}function I(ae=!1){const N=o.current;if(!N)return;const ee=ae?"fincine-hit-big":"fincine-hit";N.classList.remove("fincine-hit","fincine-hit-big"),N.offsetWidth,N.classList.add(ee)}function P(){h&&(h.currentTime=0,h.play().catch(()=>{}))}let C=null,D=null,O=null,j=0,q=!1,$=-1;const oe=document.createElement("canvas").getContext("2d");oe.font=`700 ${Xa}px "Rajdhani", sans-serif`;const pe=[],ge=[];function ye(ae,N,ee=1){const Y=ae.toUpperCase(),R=Xa*.05,v=Math.ceil(oe.measureText(Y).width),F=Math.max(200,v+140+R*2),B=document.createElement("canvas");B.width=F,B.height=pr;const z=B.getContext("2d");z.font=`700 ${Xa}px "Rajdhani", sans-serif`,z.textAlign="center",z.textBaseline="middle",z.lineJoin="round",z.shadowColor=N,z.shadowBlur=60,z.strokeStyle="#eef6f4",z.lineWidth=R,z.strokeText(Y,F/2,pr/2),z.fillStyle="#eef6f4",z.fillText(Y,F/2,pr/2);const Z=new ch(B);Z.anisotropy=4;let W=F*Fd*ee,k=pr*Fd*ee;if(W>Ud*ee){const H=Ud*ee/W;W*=H,k*=H}return{tex:Z,worldW:W,worldH:k}}function Ue(ae,N,ee,Y){const{tex:R,worldW:v,worldH:F}=ye(ae,ee,Y),B=new is(v,F),z=new Kn({map:R,transparent:!0,depthWrite:!1,opacity:0}),Z=new xt(B,z);Z.position.set(0,8,N),Z.visible=!1,D.add(Z);const W=new xt(B,new Kn({map:R,transparent:!0,depthWrite:!1,blending:vi,color:2875596,opacity:0})),k=new xt(B,new Kn({map:R,transparent:!0,depthWrite:!1,blending:vi,color:16723804,opacity:0}));return W.position.copy(Z.position),k.position.copy(Z.position),W.visible=!1,k.visible=!1,D.add(W),D.add(k),ge.push(B,z,R,W.material,k.material),{mesh:Z,ghostCy:W,ghostMg:k}}const be={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0,focusY:null,droneRoll:0,droneBob:0,engineOutT:0,impactT:0};let ke,re,V=null,ie=null,fe=0;function Pe(){const ae=t.current;if(!ae)return;C=new wh({canvas:ae,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),C.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),D=new ih,D.fog=new jr(263946,.0012),O=new Gt(58,window.innerWidth/window.innerHeight,1,6e3),O.position.set(0,0,40),D.add(new ph(928300,1));const N=tc*g.length+600,ee=700,Y=new Ot,R=new Float32Array(ee*3),v=new Float32Array(ee*3),F=[2875596,10116351,15357964];for(let W=0;W<ee;W++){const k=60+Math.random()*280,H=Math.random()*Math.PI*2;R[W*3]=Math.cos(H)*k,R[W*3+1]=Math.sin(H)*k,R[W*3+2]=-Math.random()*N;const se=new Je(F[W%F.length]);v[W*3]=se.r,v[W*3+1]=se.g,v[W*3+2]=se.b}Y.setAttribute("position",new jt(R,3)),Y.setAttribute("color",new jt(v,3));const B=new Gr({size:3,vertexColors:!0,transparent:!0,opacity:.8});D.add(new Cc(Y,B)),ge.push(Y,B),g.forEach((W,k)=>{const H=ms(k),se="#"+W.light.toString(16).padStart(6,"0");pe.push(Ue(W.text,H,se,W.final?1.35:1));const ue=new xi(W.light,2.6,950,2);ue.position.set(0,40,H+60),D.add(ue)}),ke=new xi(15357964,3.4,550,2),re=new xi(10116351,2.2,550,2),D.add(ke),D.add(re),V=U1(),O.add(V.group),V.group.position.set(1.3,-1,-6.5),ie=O1(),V.group.add(ie.points),ge.push(ie.geo,ie.mat),D.add(O),q=!0,Re();const z=Math.random()*1e3;be.camZ=-tc*.6;function Z(W){if(!C||!D||!O||!V||!ie)return;const k=fe?Math.min(.05,(W-fe)/1e3):.016;fe=W;const H=.15+Math.min(1,Math.max(0,($+1)/g.length))*.85,se=be.impactT;se>0&&(be.impactT=Math.max(0,se-k));const ue=Math.sin(W*.0016+z)*(1+H*2.2+se*6)+Math.sin(W*.0043)*.5*H,ce=Math.cos(W*.002+z)*(.9+H*1.8+se*5)+Math.cos(W*.0038)*.45*H;O.position.x=ue+be.camX,O.position.y=ce+6,O.position.z=be.camZ+be.warpKick;const le=be.yawKick,me=O.position.x+Math.sin(le)*640,we=be.focusY??O.position.y-4;O.lookAt(me,we,be.focusZ),O.rotateZ(-le*.55);const De=58+be.fovKick*(14+H*10)+se*24;Math.abs(O.fov-De)>.01&&(O.fov=De,O.updateProjectionMatrix()),ke.position.set(Math.sin(W*6e-4)*80,30,be.camZ-120),re.position.set(Math.cos(W*7e-4)*80,-10,be.camZ-200),be.droneRoll=be.droneRoll*.9+-le*1.4*.1;const G=1.6+H*2.4;be.droneBob=Math.sin(W*.001*G)*(.12+H*.35),V.group.rotation.z=be.droneRoll*.6+(se>0?Math.sin(W*.09)*1.15*se:0),V.group.rotation.x=Math.sin(W*.0013)*.06*(1+H)+(se>0?Math.cos(W*.11)*.75*se:0);const Me=k*(6+H*10);V.rotorR.spokes.rotation.z+=Me;let de=-1+be.droneBob;be.engineOutT>0?(be.engineOutT-=k,de-=1-Math.max(0,be.engineOutT)/.5<1?Math.sin((.5-be.engineOutT)*9)*.4:0,V.rotorL.spokes.rotation.z+=Me*.12,V.rotorL.rim.material.emissiveIntensity=Math.random()*.6,Math.random()<.5&&ie.spawn(-1.45,-.08,.15,2)):(V.rotorL.spokes.rotation.z+=Me,V.rotorL.rim.material.emissiveIntensity=1.4+Math.sin(W*.01)*.3),V.group.position.y=de,V.group.position.x=1.3+Math.sin(W*9e-4)*.25*(1+H),V.group.position.z=-6.5-(se>0?se*2.6:0),ie.tick(k),pe.forEach(_e=>{_e.mesh.visible&&_e.mesh.quaternion.copy(O.quaternion),_e.ghostCy.visible&&_e.ghostCy.quaternion.copy(O.quaternion),_e.ghostMg.visible&&_e.ghostMg.quaternion.copy(O.quaternion)}),C.render(D,O),j=requestAnimationFrame(Z)}j=requestAnimationFrame(Z)}function Re(){!q||!C||!O||(C.setSize(window.innerWidth,window.innerHeight),O.aspect=window.innerWidth/window.innerHeight,O.updateProjectionMatrix())}function Ye(){Re(),S(),T(window.innerWidth,window.innerHeight),A(E,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ye,{passive:!0});function Ge(ae,N=600){const ee=$;$=ae;const Y=pe[ae];if(!Y)return;Y.mesh.visible=!0,Y.mesh.material.opacity=0;const R=ee>=0?pe[ee]:null,v=performance.now();function F(){const B=Math.min(1,(performance.now()-v)/N);Y.mesh.material.opacity=B,R&&(R.mesh.material.opacity=1-B),B<1?requestAnimationFrame(F):R&&(R.mesh.visible=!1)}F()}function Ke(ae=.5){if($<0)return;const N=pe[$];if(!N)return;const ee=(14+Math.random()*12)*(.7+ae*.6),Y=Math.min(1,.45+ae*.3);N.ghostCy.visible=!0,N.ghostCy.material.opacity=Y,N.ghostCy.position.x=-ee,N.ghostMg.visible=!0,N.ghostMg.material.opacity=Y,N.ghostMg.position.x=ee,setTimeout(()=>{N.ghostCy.material.opacity=0,N.ghostCy.visible=!1,N.ghostCy.position.x=0,N.ghostMg.material.opacity=0,N.ghostMg.visible=!1,N.ghostMg.position.x=0},(120+Math.random()*90)*(.8+ae*.5)),ae>.75&&Math.random()<.65&&setTimeout(()=>Ke(ae*.55),70+Math.random()*70)}async function $e(ae,N,ee,Y,R){const v=be.camZ,F=be.camX,B=performance.now();return be.warpKick=(Math.random()-.5)*40,be.yawKick=R*Y,be.fovKick=1,new Promise(z=>{function Z(W){if(m){z();return}const k=Math.min(1,(W-B)/ee),H=F1(k);be.camZ=v+(ae-v)*H,be.camX=F+(N-F)*H,be.warpKick*=.91,be.yawKick*=.972,be.fovKick*=.96,k<1?requestAnimationFrame(Z):z()}requestAnimationFrame(Z)})}function Ve(ae=1,N=420){if(!q||!y||!t.current)return;const ee=window.innerWidth,Y=window.innerHeight,R=performance.now()+N;function v(){if(performance.now()>R){A(E,ee,Y);return}y.clearRect(0,0,ee,Y),w(E);const B=5+Math.floor(Math.random()*9*ae);for(let Z=0;Z<B;Z++){const W=Math.random()*Y,k=4+Math.random()*56*ae,H=(Math.random()-.5)*150*ae;try{y.drawImage(t.current,0,W,ee,k,H,W,ee,k)}catch{}}y.globalCompositeOperation="screen";const z=Math.round(6*ae);for(let Z=0;Z<z;Z++){const W=Math.random()*Y;y.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],y.globalAlpha=.35+Math.random()*.35,y.lineWidth=.6+Math.random()*1.8,y.beginPath(),y.moveTo(0,W),y.lineTo(ee,W),y.stroke()}if(y.globalCompositeOperation="source-over",y.globalAlpha=1,Math.random()<ae*.14){y.globalAlpha=.5;for(let Z=0;Z<240;Z++)y.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",y.fillRect(Math.random()*ee,Math.random()*Y,2,2);y.globalAlpha=1}requestAnimationFrame(v)}v()}function ot(ae=1,N=340){if(!q||!y)return;const ee=window.innerWidth,Y=window.innerHeight,R=ee/2,v=Y/2,F=14+Math.floor(14*ae),B=Array.from({length:F},()=>Math.random()*Math.PI*2),z=performance.now();function Z(){const k=(performance.now()-z)/N;if(k>=1){A(E,ee,Y);return}y.save(),y.globalCompositeOperation="screen",B.forEach(H=>{const se=30+k*340,ue=se+100+Math.random()*170,ce=R+Math.cos(H)*se,le=v+Math.sin(H)*se,me=R+Math.cos(H)*ue,we=v+Math.sin(H)*ue;y.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",y.globalAlpha=(1-k)*(.3+Math.random()*.34)*ae,y.lineWidth=1.2+Math.random()*2,y.beginPath(),y.moveTo(ce,le),y.lineTo(me,we),y.stroke()}),y.restore(),requestAnimationFrame(Z)}Z()}async function ht(ae=900){const N=window.innerWidth,ee=window.innerHeight;if(!y)return;const Y=performance.now(),R=b.map(()=>Math.random()*.25);await new Promise(v=>{function F(){if(m){v();return}const B=Math.min(1,(performance.now()-Y)/ae);y.clearRect(0,0,N,ee),b.forEach((z,Z)=>{const W=Math.min(1,Math.max(0,(B-R[Z])/(1-R[Z])));if(W<=0)return;const k=z.pts,H=k.length-1,se=W*H;y.lineWidth=z.width*(1+B*.45),y.strokeStyle=z.color,y.globalAlpha=.65+B*.32,y.shadowColor=z.color,y.shadowBlur=3+B*6,y.beginPath(),y.moveTo(k[0][0],k[0][1]);for(let le=0;le<Math.floor(se);le++)y.lineTo(k[le+1][0],k[le+1][1]);const ue=Math.floor(se),ce=se-ue;if(ue<H&&ce>0){const[le,me]=k[ue],[we,De]=k[ue+1];y.lineTo(le+(we-le)*ce,me+(De-me)*ce)}y.stroke()}),y.globalAlpha=1,y.shadowBlur=0,B<1?requestAnimationFrame(F):v()}F()})}async function ve(){be.impactT=.55,I(!0),ie&&(ie.spawn(0,-.05,-2,28),ie.spawn(-1.45,-.08,.15,16),ie.spawn(1.45,-.08,.15,16)),Ve(1.6,340),ot(1.4,260),await xs(160)}async function xe(){I(!0);const ae=c.current;if(!ae)return;ae.innerHTML="";const N=window.innerWidth,ee=window.innerHeight,Y=12,R=8,v=N/Y,F=ee/R,B=N/2,z=ee/2,Z=[];for(let W=0;W<R;W++)for(let k=0;k<Y;k++){const H=k*v,se=W*F,ue=()=>(Math.random()-.5)*16,ce=document.createElement("div");ce.className="fincine-shard",ce.style.left=H+"px",ce.style.top=se+"px",ce.style.width=v+2+"px",ce.style.height=F+2+"px",ce.style.clipPath=`polygon(${ue()}px ${ue()}px, ${v+ue()}px ${ue()}px, ${v+ue()}px ${F+ue()}px, ${ue()}px ${F+ue()}px)`,ae.appendChild(ce);const le=H+v/2-B,me=se+F/2-z,we=Math.hypot(le,me)||1;Z.push({div:ce,dx:le/we,dy:me/we,delay:we/Math.max(N,ee)*200+Math.random()*70})}Z.forEach(({div:W,dx:k,dy:H,delay:se})=>{const ue=70+Math.random()*160,ce=460+Math.random()*460,le=(Math.random()-.5)*460;W.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.96,offset:0},{transform:`translate(${k*ue}px, ${H*ue-22}px) rotate(${le*.3}deg) scale(.9)`,opacity:.9,offset:.2},{transform:`translate(${k*ue*1.4}px, ${H*ue+ce}px) rotate(${le}deg) scale(.32)`,opacity:0,offset:1}],{duration:1250,delay:se,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await xs(1530),ae.innerHTML=""}async function je(){if(T(window.innerWidth,window.innerHeight),Pe(),P(),s.current&&s.current.classList.add("fincine-on"),await xs(900),!m){for(let ae=0;ae<g.length&&!m;ae++){const N=g[ae];E=N.crack,a.current&&(a.current.innerHTML=N.final?N.sub:`${N.sub} · рассинхрон канала <b>${N.crack}/4</b>`),Ge(ae),be.focusZ=ms(ae),N.final&&(be.focusY=8);const ee=ae%2===0?1:-1;if(N.final){const Y=ms(ae)+Id+280;if(await $e(Y,0,$a[ae]??2200,.35,ee),m||(Ke(.4+N.crack*.2),Ve(Math.min(1.5,.45+N.crack*.27),300),A(E,window.innerWidth,window.innerHeight),await xs(700),await $e(ms(ae)-D1,-150,950,.5,ee),m))return}else{const Y=ee*70,R=ms(ae)+Id;if(N.crack>=2&&setTimeout(()=>{m||(be.engineOutT=.5)},$a[ae]*.4),await $e(R,Y,$a[ae]??2200,.55+N.crack*.1,ee),m)return}Ke(.4+N.crack*.2),Ve(Math.min(1.5,.45+N.crack*.27),N.final?360:240+N.crack*30),N.final||ot(.8+N.crack*.2,300+N.crack*20),N.crack>=3&&I(!0),A(E,window.innerWidth,window.innerHeight)}m||(await ve(),!m&&(await ht(850),!m&&(await xs(140),await xe(),!m&&M())))}}return je(),()=>{m=!0,window.removeEventListener("resize",Ye),cancelAnimationFrame(j),ge.forEach(ae=>ae.dispose()),V==null||V.disposables.forEach(ae=>ae.dispose()),C==null||C.dispose();try{h==null||h.pause()}catch{}}},[]),r.jsxs("div",{className:"fincine-root",onClick:()=>f.current(),children:[r.jsx("canvas",{ref:t,className:"fincine-gl"}),r.jsx("canvas",{ref:i,className:"fincine-crack"}),r.jsx("div",{ref:c,className:"fincine-shatter-layer"}),r.jsx("div",{className:"fincine-vignette"}),r.jsx("div",{className:"fincine-scanlines"}),r.jsx("div",{ref:o,className:"fincine-noise"}),r.jsxs("div",{ref:s,className:"fincine-label","aria-hidden":!p,children:[r.jsx("div",{className:"fincine-eyebrow",children:"// финальный заход"}),r.jsx("div",{ref:a,className:"fincine-sub"})]}),r.jsx("div",{className:"fincine-skip",children:"нажмите, чтобы пропустить →"}),r.jsx(oc,{}),r.jsx("audio",{ref:l,src:"/quiz-party/intro.mp3",preload:"auto"})]})}const nc=1e3,bs=292,k1=Array.from({length:70},(n,e)=>({x:e*977%1900+10,y:e*613%1040+20,s:2+e%3,d:e%9*.6})),j1=[{x:60,y:80,w:860,h:860}];function Eh(n,e,t){const i=Ff(n.bb,e,t);return{g:i,cx:o=>i.OX+(o-n.bb.c0)*i.P+i.P/2,cy:o=>i.OY+(o-n.bb.r0)*i.P+i.P/2,orb:i.P*(e==="complete"?.72:.62)}}function Th({m:n,mode:e,title:t,qn:i,qcount:s,cur:a,next:o=null,past:c,shown:l,curLit:u,clue:d,parts:f,lifts:p,tally:m,n:x,total:M,rootRef:g,cls:h="",bottom:_,right:y,maxW:b,side:E,timer:S=!0}){var re;const T=e!=="question",w=e==="complete",{cx:A,cy:I,orb:P}=Eh(n,e,{bottom:_,right:y,maxW:b}),C=a!=null?n.wordCells(a):[],D=new Set(C.map(V=>`${V.r},${V.c}`)),O=new Set(o!=null?n.wordCells(o).map(V=>`${V.r},${V.c}`):[]),j=V=>n.wordCells(V).map((ie,fe)=>`${fe?"L":"M"} ${A(ie.c)} ${I(ie.r)}`).join(" "),q=a!=null?((re=n.W(a))==null?void 0:re.word)??"":"",$=nu(Math.max(1,...(f??[]).map(V=>V.rows.length)),Math.max(q.length,...(f??[]).map(V=>{var ie;return((ie=n.W(V.num))==null?void 0:ie.word.length)??0}))),te=$.ROWH===88&&$.COL===62&&$.lt===54,oe=te?void 0:{"--lt":`${$.lt}px`,"--ltf":`${Math.round($.lt*.555)}px`,"--gap":`${$.COL-$.lt}px`},pe=V=>{const ie=n.cellNums(V),fe=`${V.r},${V.c}`,Pe=ie.some(Ye=>l(Ye)),Re=D.has(fe)&&!w;return w?"rev":Re?u?"rev":T?"seal":"act":Pe?"rev":ie.some(Ye=>c(Ye))?"seal":"cold"},ge=V=>V.rows.map((ie,fe)=>r.jsxs("div",{className:`cwC-trow ${V.cls}`,"data-ti":fe,style:{top:$.ROW0+fe*$.ROWH-$.ROWH/2,...te?null:{height:$.ROWH,...oe},...V.hidden?{opacity:0}:null},children:[r.jsx("span",{className:`cwC-nm ${V.cls}`,style:{color:ie.color},children:ie.name}),r.jsx("span",{className:"cwC-cells",children:V.covered?r.jsx("span",{className:"cwC-al",children:Array.from({length:n.W(V.num).word.length},(Pe,Re)=>r.jsx("i",{className:"cwC-lt cov",children:r.jsx("b",{className:"ch",style:{opacity:0},children:"•"})},Re))}):r.jsx(G1,{answer:ie.answer,word:n.W(V.num).word,judged:V.judged})}),!V.covered&&V.judged&&r.jsx(H1,{v:ie.verdict})]},ie.key)),ye=V=>r.jsxs("div",{className:`cwC-ans ${V.cls}`,style:{top:bs-44,...oe,...V.hidden?{opacity:0}:null},children:[r.jsx("span",{className:`cwC-lab ${V.cls}`,children:"Правильный ответ"}),r.jsx("span",{className:"cwC-cells",children:r.jsx("span",{className:"cwC-al",children:[...n.W(V.num).word.toUpperCase()].map((ie,fe)=>r.jsx("i",{className:"cwC-lt ok big",children:r.jsx("b",{className:"ch",style:V.covered?{opacity:0}:void 0,children:ie})},fe))})})]}),Ue=V=>r.jsxs("div",{className:`cwC-rec ${V.cls}${Tr(V.clue)}`,style:V.hidden?{opacity:0}:void 0,children:[r.jsxs("em",{children:["Разбор · слово ",V.num," · ",n.dirRu(V.num),V.recExtra??""]}),V.clue,V.note?r.jsx("span",{className:"cwC-rnote",children:V.note}):null]}),be=m?Df(m.rows.length,n.nums.length):null,ke=!be||be.step===92&&be.pip===40;return r.jsxs(_n,{rects:j1,n:x,rootRef:g,cls:`s3 cw cwC ${h}`,children:[cc(t,i,s),r.jsx("div",{className:"cwC-dust","aria-hidden":!0,children:k1.map((V,ie)=>r.jsx("i",{style:{left:V.x,top:V.y,width:V.s,height:V.s,animationDelay:`${V.d}s`}},ie))}),r.jsxs("div",{className:"cwC-map",children:[r.jsxs("svg",{className:"cwC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[n.nums.map(V=>{const ie=w||c(V),fe=V===a&&!w;return r.jsx("path",{className:`cwC-line${fe?" now":ie?" old":""}`,"data-n":V,...V===o?{"data-nx":1}:{},d:j(V)},V)}),p&&C.map((V,ie)=>{const fe=nc+ie*$.COL+$.COL/2,Pe=A(V.c),Re=I(V.r);return r.jsx("path",{className:"cwC-beam","data-k":ie,d:`M ${Pe} ${Re} C ${Pe+120} ${Re} ${fe-160} ${bs} ${fe} ${bs}`},ie)})]}),n.cells.map(V=>{const ie=n.cellNums(V),fe=`${V.r},${V.c}`,Pe=D.has(fe)&&!w,Re=C.findIndex(Ye=>Ye===V);return r.jsxs("div",{className:`cwC-orb ${pe(V)}${V.words.length>1?" x":""}`,"data-n":ie.join(" "),style:{left:A(V.c)-P/2,top:I(V.r)-P/2,width:P,height:P,"--d":`${(V.r*3+V.c)%7*.5}s`},...Pe&&T?{"data-cur":1,"data-k":Re,...ie.some(Ye=>l(Ye))?{"data-old":1}:{}}:{},...O.has(fe)?{"data-nx":1}:{},children:[V.words.length>1&&r.jsx("i",{className:"flare"}),r.jsx("span",{className:"core",children:r.jsx("b",{className:"ch",style:{fontSize:P*.56},children:V.ch})}),V.num&&r.jsx("em",{className:"num",style:{left:-P*.1,top:-P*.28},children:V.num})]},fe)})]}),E,!T&&d&&r.jsxs("div",{className:"cwC-clue",children:[a!=null&&r.jsxs("div",{className:"k",children:["слово ",a," · ",n.dirRu(a)," · ",q.length," ",z1(q.length)]}),r.jsx("div",{className:`t${Tr(d.text)}`,children:d.text}),d.answer?r.jsx("div",{className:"cwC-open",children:d.answer}):null,d.note?r.jsx("div",{className:"cwC-note",children:d.note}):null]}),T&&!w&&f&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"cwC-veil"}),f.map(V=>r.jsxs(U.Fragment,{children:[Ue(V),ye(V),ge(V),V.cls==="p1"&&p&&C.map((ie,fe)=>r.jsx("div",{className:"cwC-lift","data-k":fe,style:{left:nc+fe*$.COL,top:bs-$.lt/2,...te?null:{width:$.lt,height:$.lt,...oe}},children:r.jsx("i",{className:"cwC-lt ok big"})},"l"+fe))]},V.cls+V.num))]}),w&&m&&r.jsxs("div",{className:"cwC-tally",children:[r.jsxs("div",{className:"cwC-rec pd",children:[r.jsx("em",{children:"Кроссворд разгадан"}),"Угадано слов из ",n.nums.length]}),m.rows.map((V,ie)=>r.jsxs("div",{className:"cwC-tr",style:{top:be.top+ie*be.step,...ke?null:{height:Math.min(80,be.step),"--pip":`${be.pip}px`,"--pipf":`${Math.round(be.pip/2)}px`}},children:[r.jsx("span",{className:"cwC-nm",style:{color:V.color},children:V.name}),r.jsx("span",{className:"pips",children:n.nums.map((fe,Pe)=>r.jsx("i",{className:V.pips[Pe]===!0?"ok":V.pips[Pe]===!1?"no":"nil",children:fe},fe))}),r.jsx("b",{className:"sum",children:V.sum})]},V.key))]}),!T&&S&&r.jsx(lc,{n:x,total:M})]})}const z1=n=>{const e=n%10,t=n%100;return e===1&&t!==11?"буква":e>=2&&e<=4&&(t<12||t>14)?"буквы":"букв"};function G1({answer:n,word:e,judged:t=!0}){if(n==null)return r.jsx("span",{className:"cwC-none",children:"не ответили"});const i=Uf(n,e);if(!i)return r.jsx("span",{className:`cwC-txt${Tr(n)}`,children:r.jsx("b",{className:"ch",children:n})});const s=Math.max(e.length,i.length);return r.jsx("span",{className:"cwC-al",children:Array.from({length:s},(a,o)=>{const c=i[o];return r.jsx("i",{className:`cwC-lt ${c?t?c.st:"neu":"miss"}`,children:r.jsx("b",{className:"ch",children:(c==null?void 0:c.ch)??""})},o)})})}function H1({v:n}){return r.jsx("span",{className:`cwC-mk ${n===!0?"ok":n===!1?"no":"nil"}`,children:n===!0?r.jsxs(r.Fragment,{children:[r.jsx("b",{children:"✓"}),r.jsx("em",{children:"+1"})]}):n===!1?r.jsx("b",{children:"✗"}):r.jsx("b",{children:"—"})})}function V1(n,e,t){const i=Tr(n),s=i.includes("xxl")?31:i.includes("xl")?38:i.includes("lg")?44:52,o=40+Math.max(1,Math.ceil(n.length/(1260/(s*.52))))*s*1.14+(e?62:0)+(t?Math.ceil(t.length/90)*30:0);return Math.round(1046-o-24)}function W1({m:n,title:e,qn:t,qcount:i,cur:s,past:a,clue:o,answer:c,note:l,n:u,total:d,side:f,sideN:p}){const m=U.useRef(null),x=U.useMemo(()=>rt.utils.selector(m),[]),M=V1(o,!!c,c?l:""),g=p?1300:void 0;U.useLayoutEffect(()=>{const b=rt.timeline();return b.fromTo(x(".cwC-dust i"),{opacity:0},{opacity:1,duration:1,stagger:.01},0).fromTo(x(".cwC-line"),{strokeDashoffset:900},{strokeDashoffset:0,duration:1.2,stagger:.08,ease:"power2.out"},.2).fromTo(x(".cwC-orb"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.5,stagger:{each:.016,from:"random"},ease:"back.out(2)"},.4).fromTo(x(".cwC-clue"),{y:30,opacity:0},{y:0,opacity:1,duration:.7},1.2).fromTo(x(".cwC-side"),{opacity:0},{opacity:1,duration:.7},.8),()=>{b.kill()}},[]);const h=!!c,_=U.useRef(h);U.useLayoutEffect(()=>{if(!h||_.current){_.current=h;return}_.current=!0;const b=rt.timeline();return b.fromTo(x(".cwC-orb.rev .ch"),{opacity:0},{opacity:1,duration:.4,stagger:.1},0).fromTo(x(".cwC-open, .cwC-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5,stagger:.15},.3),()=>{b.kill()}},[h]);const y=p>0&&f?r.jsx("div",{className:`cwC-side${p>2?" grid":""}`,style:{left:1340,right:40,top:110,height:Math.max(180,M-130)},children:f}):null;return r.jsx(Th,{m:n,mode:"question",title:e,qn:t,qcount:i,cur:s,past:b=>a.has(b),shown:()=>!1,curLit:h,clue:{text:o,answer:c??void 0,note:c&&l?l:void 0},n:u,total:d,rootRef:m,cls:`st-question${h?" open":""}`,bottom:M,right:g,side:y})}function $1({m:n,title:e,qn:t,qcount:i,cur:s,reviewed:a,revealed:o,checked:c,clue:l,note:u,rows:d,answered:f,tally:p,side:m,sideN:x}){var C;const M=U.useRef(null),g=U.useMemo(()=>rt.utils.selector(M),[]),[h,_]=U.useState(o?"open":"covered"),[y,b]=U.useState(!1);U.useEffect(()=>{o?h==="covered"&&_("anim"):_("covered")},[o]);const E=c&&h==="open",S=y&&p?"complete":"review",T=s!=null?((C=n.W(s))==null?void 0:C.word)??"":"",w=nu(d.length,T.length);U.useLayoutEffect(()=>{const D=rt.timeline();return D.fromTo(g(".cwC-veil"),{opacity:0},{opacity:1,duration:.6},0).fromTo(g(".cwC-rec, .cwC-lab, .cwC-nm, .cwC-trow, .cwC-ans, .cwC-side"),{opacity:0,y:-14},{opacity:1,y:0,duration:.5,stagger:.03},.1),()=>{D.kill()}},[]),U.useLayoutEffect(()=>{if(h!=="anim"||s==null)return;const D=n.wordCells(s),O=Math.max(1,D.length),{cx:j,cy:q,orb:$}=Eh(n,"review",{maxW:Zr.review}),te=rt.timeline({onComplete:()=>_(ye=>ye==="anim"?"open":ye)});te.fromTo(g(".cwC-ans .ch, .cwC-trow .ch"),{opacity:0},{opacity:0,duration:.01},0).fromTo(g(".cwC-ans .cwC-lt, .cwC-trow .cwC-lt, .cwC-trow .cwC-none, .cwC-trow .cwC-txt"),{opacity:0,scale:.4},{opacity:0,scale:.4,duration:.01},0);const oe=Math.min(.12,.5/O);D.forEach((ye,Ue)=>{const be=g(`.cwC-lift[data-k="${Ue}"]`)[0],ke=j(ye.c)-(nc+Ue*w.COL+w.lt/2),re=q(ye.r)-bs,V=.1+Ue*oe,ie=V+.9;be&&te.fromTo(be,{x:ke,y:re,scale:$/w.lt,opacity:1},{keyframes:[{x:ke*.4,y:re*.4-60,scale:1.1,duration:.5,ease:"sine.inOut"},{x:0,y:0,scale:1,duration:.4,ease:"power2.out"}]},V).to(be,{opacity:0,duration:.15},ie),te.fromTo(g(`.cwC-beam[data-k="${Ue}"]`),{strokeDashoffset:600,opacity:0},{strokeDashoffset:0,opacity:.9,duration:.5,ease:"power1.out"},V).to(g(`.cwC-beam[data-k="${Ue}"]`),{opacity:0,duration:.4},ie-.1).fromTo(g(`.cwC-ans .cwC-lt:nth-child(${Ue+1})`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.2},ie).fromTo(g(`.cwC-ans .cwC-lt:nth-child(${Ue+1}) .ch`),{opacity:0},{opacity:1,duration:.2},ie).fromTo(g(`.cwC-orb[data-cur][data-k="${Ue}"]`),{"--on":0,"--glow":.6},{"--on":1,"--glow":1,duration:.35,ease:"power1.out"},ie)});const pe=Math.max(.1+(O-1)*oe+.9+.5,2),ge=Math.min(.55,2.4/Math.max(1,d.length));return d.forEach((ye,Ue)=>{te.fromTo(g(`.cwC-trow[data-ti="${Ue}"] .cwC-lt, .cwC-trow[data-ti="${Ue}"] .cwC-none, .cwC-trow[data-ti="${Ue}"] .cwC-txt`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.3,stagger:.04,ease:"back.out(2)"},pe+Ue*ge).fromTo(g(`.cwC-trow[data-ti="${Ue}"] .ch`),{opacity:0},{opacity:1,duration:.25,stagger:.04},pe+Ue*ge+.1)}),te.to({},{duration:.3}),()=>{te.kill()}},[h]),U.useLayoutEffect(()=>{if(!E||S!=="review")return;const D=rt.timeline();return D.fromTo(g(".cwC-mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:.12,ease:"back.out(2.5)"},0),()=>{D.kill()}},[E]);const A=!!p&&E;U.useEffect(()=>{if(!A){b(!1);return}const D=setTimeout(()=>b(!0),8e3);return()=>clearTimeout(D)},[A]),U.useLayoutEffect(()=>{if(S!=="complete")return;const D=rt.timeline();return D.fromTo(g(".cwC-orb"),{"--glow":.4,scale:1},{"--glow":1,scale:1.12,duration:.5,yoyo:!0,repeat:1,stagger:{each:.02,from:"center"}},.2).fromTo(g(".cwC-tally > *"),{opacity:0,x:20},{opacity:1,x:0,duration:.45,stagger:.1},.6),()=>{D.kill()}},[S]);const I=h==="covered",P=s!=null?[{num:s,cls:"p1",covered:I,clue:l,judged:E,recExtra:I&&d.length?` · ответили ${f} ${Of(f)}`:"",note:E&&u?u:void 0,rows:d.map(D=>({...D,verdict:E?D.verdict:null}))}]:[];return r.jsx(Th,{m:n,mode:S,title:e,qn:t,qcount:i,cur:s,past:D=>a.has(D),shown:D=>a.has(D),curLit:h==="open",parts:P,lifts:h==="anim",tally:S==="complete"&&p?{rows:p}:void 0,n:null,total:1,rootRef:M,cls:`st-${S==="complete"?"complete":"review"} rev`,timer:!1,maxW:S==="complete"?Zr.complete:Zr.review,side:S==="review"&&x>0&&m?r.jsx("div",{className:`cwC-side${x>1?" row":""}`,style:{left:44,top:96,width:540,height:190},children:m}):void 0})}const X1=n=>/\.(mp3|mp4|webm|wav)$/i.test(n),Od=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n),Ji=n=>{var e;return((e=n.settings)==null?void 0:e.grid)??null};function Ah(n){const e=Ji(n),t=U.useMemo(()=>Bf(e),[e]),i=U.useMemo(()=>kf(e,n.questions),[e,n.questions]);return{m:t,nums:i}}const Rh=(n,e)=>r.jsx("div",{className:"cwC-sc",children:r.jsx("img",{src:n,alt:""})},e);function q1({pack:n,round:e,q:t,qIndex:i,qCount:s,gameState:a,effectsSlot:o,actionsSlot:c}){var w;const{m:l,nums:u}=Ah(e),d=a.timer_started_at,f=rc(d,e.timer_seconds,!0),m=((w=n.settings)!=null&&w.answers_reveal&&e.answers_reveal==="after_question",e.answers_reveal??"after_round")==="after_question"&&a.reveal,x=new Set(u.slice(0,i).filter(A=>A!=null)),M=t.media.question??[],g=t.media.hidden?[]:M.filter(A=>!X1(A)),h=M.filter(A=>/\.(mp4|webm)$/i.test(A)),_=t.media.answer??[],y=m?_.filter(A=>!Od(A)):[],b=m?_.find(Od):void 0,E=y.length?y:g,S=t.answer.mode==="crossword_word"?t.answer.word:"",T=[...E.slice(0,4).map((A,I)=>Rh(Ze(A),I)),...t.media.hidden?[]:h.map((A,I)=>r.jsx("div",{className:"cwC-sc",children:r.jsx(el,{src:Ze(A),hidden:!1,waitFor:!!t.media.voice,go:!!d})},"v"+I))];return r.jsxs(r.Fragment,{children:[r.jsx(oc,{}),o,b&&r.jsx(Vn,{src:Ze(b)}),t.media.hidden&&h.map((A,I)=>r.jsx(el,{src:Ze(A),hidden:!0,waitFor:!!t.media.voice,go:!!d},I)),r.jsx(W1,{m:l,title:e.title_lines.join(" "),qn:i+1,qcount:s,cur:u[i]??null,past:x,clue:t.question_text.trim(),answer:m?S.toUpperCase():null,note:t.answer_note??"",n:d?f.left:e.timer_seconds,total:e.timer_seconds,side:T,sideN:T.length}),c]})}function Y1({pack:n,round:e,q:t,step:i,answers:s,teams:a,allTeams:o,revealed:c,checked:l,paper:u,effects:d,imgs:f,video:p,actions:m}){const{m:x,nums:M}=Ah(e),g=(A,I)=>I?I.is_correct??Wn(A.answer,I.answer_text):null,h=s.filter(A=>A.question_ref===`q-${t.id}`),_=[...a,...o.filter(A=>!a.some(I=>I.id===A.id)&&s.some(I=>I.team_id===A.id))],y=A=>$i(Cn(A)),b=u?[]:_.map(A=>{var C;const I=h.find(D=>D.team_id===A.id),P=((C=I==null?void 0:I.answer_text)==null?void 0:C.trim())||null;return{key:A.id,name:`${"icon"in A&&A.icon?`${A.icon} `:""}${A.name}`,color:y(A.color),answer:P,verdict:g(t,I)}}),E=h.filter(A=>{var I;return(I=A.answer_text)==null?void 0:I.trim()}).length,S=new Set(M.slice(0,i).filter(A=>A!=null)),T=i>=e.questions.length-1;let w=null;return T&&!u&&_.length&&(w=_.map((A,I)=>{const P=x.nums.map(C=>{const D=M.indexOf(C),O=e.questions[D];return O?g(O,s.find(j=>j.question_ref===`q-${O.id}`&&j.team_id===A.id)):null});return{key:A.id,name:A.name,color:y(A.color),pips:P,sum:P.filter(C=>C===!0).length,i:I}}).sort((A,I)=>I.sum-A.sum||A.i-I.i)),r.jsxs(r.Fragment,{children:[d,r.jsx($1,{m:x,title:e.title_lines.join(" "),qn:i+1,qcount:e.questions.length,cur:M[i]??null,reviewed:S,revealed:c,checked:l,clue:t.question_text.trim(),note:t.answer_note??"",rows:b,answered:E,tally:w,side:[...p?[r.jsx("div",{className:"cwC-sc",children:p},"v")]:[],...f.slice(0,p?1:2).map((A,I)=>Rh(Ze(A),I))],sideN:Math.min(2,f.length+(p?1:0))}),m]})}const qa={top:92,bottom:1050,head:56};function K1(n){if(n<=7)return{cols:1,rowH:null,gap:8,nameFs:21,txtFs:32,mk:56,txtLines:2,padL:44};const e=n<=12?1:2,t=Math.ceil(n/e),i=n<=12?6:5,s=Math.floor((qa.bottom-qa.top-qa.head-i*(t-1))/t),a=Math.min(1,s/118);return e===1?{cols:e,rowH:s,gap:i,nameFs:Math.round(Math.max(15,21*Math.sqrt(a))),txtFs:Math.round(Math.max(20,32*a)),mk:Math.round(Math.max(30,56*a)),txtLines:s>=90?2:1,padL:34}:{cols:e,rowH:s,gap:i,nameFs:s>=60?15:13,txtFs:s>=60?20:17,mk:s>=60?30:24,txtLines:1,padL:22}}const hn={width:1800,gap:10,labH:100};function Ch(n){if(n<=0)return{cols:0,rows:0,cw:null,rowH:0,gap:0,nameFs:17,txtFs:25,mk:34,lift:0,height:0};if(n===6)return{cols:6,rows:1,cw:null,rowH:hn.labH,gap:10,nameFs:17,txtFs:25,mk:34,lift:0,height:hn.labH};const e=n<=6?1:n<=12?2:n<=24?3:4,t=Math.ceil(n/e),i=(hn.width-hn.gap*5)/6,s=Math.min(e===1?i:440,Math.floor((hn.width-hn.gap*(t-1))/t)),a=e===1?hn.labH:e===2?56:e===3?40:32,o=e===1?10:6,c=e*a+(e-1)*o,l=e===1?[17,25,34]:e===2?[15,21,30]:e===3?[13,17,24]:[12,15,22];return{cols:t,rows:e,cw:s,rowH:a,gap:o,nameFs:l[0],txtFs:l[1],mk:l[2],lift:Math.max(0,c-hn.labH),height:c}}function Lc(n,e,t,i,s=Math.round(t*.6),a=.52){const o=Math.max(1,n.length);for(let c=t;c>s;c-=1)if(Math.ceil(o*a*c/e)<=i)return c;return s}const Nh="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",Ph=(n,e)=>n.text==null?"nil":e?n.ok===!0?"ok":n.ok===!1?"no":"un":"un",Lh=n=>n==="ok"?"✓":n==="no"?"✗":n==="nil"?"—":null,Ih=n=>n.stake!=null&&n.stake!==0&&n.text!=null?r.jsxs("small",{className:"stk",children:[" · ",n.stake]}):null;function Z1({rows:n,phase:e="all",judged:t=!0,lay:i,count:s}){const a=!!i,o=i?{"--rh":`${i.rowH??118}px`,"--gap":`${i.gap}px`,"--nfs":`${i.nameFs}px`,"--tfs":`${i.txtFs}px`,"--mks":`${i.mk}px`,"--tl":i.txtLines,"--pl":`${i.padL}px`,"--cols":i.cols}:void 0,c=i?(580-(i.cols-1)*12)/i.cols-i.padL-i.mk-30:0;return r.jsxs("div",{className:`s4-teams${a?` g c${i.cols}`:""}`,style:o,children:[r.jsxs("div",{className:"s4-th",children:["Ответы команд",s!=null&&r.jsx("span",{className:"s4-cnt",children:s})]}),n.map((l,u)=>{const d=Ph(l,t),f=e==="all"||t?Lh(d):null,p=l.text??"не ответили",m=a&&l.text!=null?Lc(p,c,i.txtFs,i.txtLines):void 0;return r.jsxs("div",{className:`s4-ta ${d}`,"data-i":u,children:[r.jsx("svg",{className:"s4-ta-bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:Nh})}),r.jsx("span",{className:"nm",style:{color:l.color},children:l.name}),e!=="open"&&r.jsx("span",{className:"dots",children:"• • •"}),e!=="dots"&&r.jsxs("span",{className:"txt",style:m&&m!==i.txtFs?{fontSize:m}:void 0,children:[p,Ih(l)]}),(e==="all"||f!=null)&&r.jsx("i",{className:"mk",children:f})]},l.key)})]})}function Dh({rows:n,top:e=958,phase:t="all",judged:i=!0,lay:s,count:a}){const o=!!s,c={top:e};s&&Object.assign(c,{"--cols":s.cols,"--cw":s.cw!=null?`${s.cw}px`:"1fr","--rh":`${s.rowH}px`,"--gap":`${s.gap}px`,"--nfs":`${s.nameFs}px`,"--tfs":`${s.txtFs}px`,"--mks":`${s.mk}px`});const l=s?s.cw??(hn.width-hn.gap*5)/6:0;return r.jsxs(r.Fragment,{children:[a!=null&&r.jsx("div",{className:"s4-scnt",style:{top:e-40},children:a}),r.jsx("div",{className:`s4-strip${o?` g r${s.rows}`:""}`,style:c,children:n.map(u=>{const d=Ph(u,i),f=t==="all"||i?Lh(d):null,p=u.text??"не ответили",m=o&&u.text!=null?Lc(p,l-s.mk-40,s.txtFs,1):void 0;return r.jsxs("div",{className:`s4-sl ${d}`,children:[r.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:Nh})}),r.jsx("span",{className:"nm",style:{color:u.color},children:u.name}),o&&t!=="open"&&t!=="all"&&r.jsx("span",{className:"dots",children:"• • •"}),t!=="dots"&&r.jsxs("span",{className:"txt",style:m&&m!==s.txtFs?{fontSize:m}:void 0,children:[p,Ih(u)]}),(t==="all"||f!=null)&&r.jsx("i",{className:"mk",children:f})]},u.key)})})]})}const J1="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",Q1={text:"revtext",mc:"revmc",img:"revimg",imgopt:"revimgopt"},ic={top:84,width:1160};function Fh(n){const e=(t,i)=>Math.ceil(Math.max(1,n.length)*.5*t/ic.width)<=i;for(const[t,i]of[[40,3],[34,4],[30,5]])if(e(t,i))return t;return 26}const eb=(n,e=Fh(n))=>ic.top+Math.ceil(Math.max(1,n.length)*.5*e/ic.width)*e*1.14;function Ya(n,e,t,i,s=40){const a=n.toUpperCase().split(/\s+/).filter(Boolean);for(let o=t;o>=s;o-=2){const c=d=>d.length*(.66*o+6);if(a.some(d=>c(d)>e))continue;let l=1,u=0;for(const d of a){const f=(u?.35*o:0)+c(d);u&&u+f>e?(l++,u=c(d)):u+=f}if(l*o<=i)return{fs:o,lines:l}}return{fs:s,lines:3}}function tb(n,e=0){var p;const t=Fh(n.question),i=eb(n.question,t),s=Math.max(190,Math.round(i+22));let a=[],o=[];if(n.kind==="img"&&n.photos.length){const m=n.photos.slice(0,4),x=((p=n.captions)!=null&&p.length?620:710)-s;if(m.length===1&&!m[0].video)a=[_r(m[0],380+e,s,640,880-s)];else if(m.length===1)a=[_r(m[0],650+e,s,900,x)];else{const g=m.reduce((E,S)=>E+S.w/S.h,0),h=Math.round(Math.min(x,(1160-40*(m.length-1))/g)),_=m.map(E=>Math.round(E.w/E.h*h)),y=_.reduce((E,S)=>E+S,0)+40*(m.length-1);let b=Math.round(650+e-y/2);a=_.map(E=>{const S={x:b,y:s,w:E,h};return b+=E+40,S})}o=m.map(M=>M.video?J1:M.src)}if(n.kind==="imgopt"&&n.photos.length){const m=n.photos.length,x=m<=3?m:m===4?2:3,M=Math.ceil(m/x),g=1200/x,h=(890-s+40)/M;a=n.photos.map((_,y)=>_r(_,60+e+g*(y%x+.5),Math.round(s+Math.floor(y/x)*h),g-80,Math.min(520,h-40))),o=n.photos.map(_=>_.src)}const c=Math.max(1,n.options.length),l=1160/c,u=n.kind==="img"&&n.photos.length===1&&!n.photos[0].video,d=u?Ya(n.answer,540,330,104):n.kind==="img"?Ya(n.answer,1160,104,150):Ya(n.answer,1160,150,250),f=u?Math.max(s+70,s+Math.round(a[0].h/2)-40):0;return{side:u,sideTop:f,dx:e,recallFs:t,frame:{rects:a,srcs:o},ans:d,ansBase:n.kind==="img"?104:150,cx:m=>70+e+l*(m+.5),optW:Math.min(270,Math.round(l-20)),flower:Math.min(1,l/290),optFs:Math.min(32,...n.options.map(m=>Lc(m.text,Math.min(270,Math.round(l-20)),32,3,20,.56))),noteTop:n.kind==="text"?730:n.kind==="mc"?900:992}}function nb(n,e){n.fromTo(e(".s4-recall"),{opacity:0,y:-10},{opacity:1,y:0,duration:.5},.1)}function ib(n,e){n.fromTo(e(".s4-th, .s4-ta"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.07},.3).fromTo(e(".s4-ta .txt, .s4-ta .mk"),{opacity:0},{opacity:0,duration:.01},.3)}function sb(n,e,t){n.to(e(".s4-ta .dots"),{opacity:0,duration:.3,stagger:.06},t).fromTo(e(".s4-ta .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.07},t)}function rb(n,e,t,i=.2){n.fromTo(e(".s4-ta .mk"),{opacity:0,scale:0,rotation:-40},{opacity:1,scale:1,rotation:0,duration:.4,stagger:i,ease:"back.out(2.4)"},t)}const Uh=n=>n.replace(/\s/g,"").length;function ab(n,e,t,i,s,a=!1){const{R:o,k:c}=s,l=Uh(t.answer);if(t.kind==="text")return n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},o-.4).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},o).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},o+.1).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1.2},o+.6).fromTo(e(".s4-fl"),{scale:0,rotation:-60},{scale:1,rotation:0,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},o+l*c+.3),{show:o+.9,mark:o+l*c+1.2};if(t.kind==="mc"){const d=t.correct;return t.options.forEach((f,p)=>{p===d?n.fromTo(e(`.s4-mf[data-i="${p}"]`),{scale:1},{scale:1.25,svgOrigin:"0 0",duration:.9,ease:"back.out(2)"},o+.9).fromTo(e(`.s4-mf[data-i="${p}"] .pt`),{fill:"#c9b6ff"},{fill:"#ffd986",duration:.9},o+.9).fromTo(e(`.s4-halo[data-i="${p}"]`),{opacity:0,attr:{r:36}},{opacity:1,attr:{r:124},duration:.9,ease:"power2.out"},o+.9).fromTo(e(`.s4-opt[data-i="${p}"]`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.6},o+1):d>=0&&n.to(e(`.s4-mf[data-i="${p}"]`),{scale:.62,rotation:p%2?-16:16,svgOrigin:"0 0",duration:1,ease:"power2.inOut"},o+.2+p*.1).to(e(`.s4-mf[data-i="${p}"] .pt`),{fill:"#5d5a7a",duration:1},o+.2+p*.1).to(e(`.s4-opt[data-i="${p}"]`),{opacity:.45,duration:.8},o+.3+p*.1)}),n.fromTo(e(".s4-gl"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.3,ease:"power1.in"},o),{show:o+.9,mark:o+2.3}}if(t.kind==="img"){const d=s.lt??o+1.1,f=i.bloom.map((m,x)=>x),p=m=>Object.fromEntries(f.map(x=>[x,m]));return a&&f.length&&n.fromTo(i.grow,p(0),{...p(1),duration:.6,ease:"power2.out"},o).fromTo(i.reveal,p(0),{...p(1),duration:.6,ease:"power2.inOut"},o+.2),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o),f.length&&n.fromTo(i.bloom,p(0),{...p(1),duration:1.4,ease:"power1.out"},o+.6),n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},d-.3).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},d-.1).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},d).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1},d+.3),{show:d+.5,mark:d+1.9}}const u=t.correct;return t.photos.forEach((d,f)=>{f===u?n.fromTo(i.bloom,{[f]:0},{[f]:1,duration:1.4,ease:"power1.out"},o+.8):u>=0&&n.fromTo(i.reveal,{[f]:1},{[f]:0,duration:1.1,ease:"power2.in"},o+.2+f*.12)}),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o+.5).fromTo(e(".s4-capt"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},o+1.8),{show:o+1.4,mark:o+2.8}}const Bd=(n,e,t,i)=>Array.from({length:n},(s,a)=>r.jsx("g",{transform:`rotate(${a*360/n})`,children:r.jsx("ellipse",{className:"pt",cx:"0",cy:i,rx:e,ry:t})},a));function Ka(n){const e=n.toUpperCase().split(/\s+/).filter(Boolean);return e.length<=1?(e[0]??"").split("").map((t,i)=>r.jsx("span",{className:"l",children:t},i)):e.map((t,i)=>r.jsx("span",{className:"wd",children:t.split("").map((s,a)=>r.jsx("span",{className:"l",children:s},a))},i))}function ob({d:n,ly:e,fs:t,rows:i,phase:s="all",judged:a=!0,colLay:o,count:c,shown:l=!0,n:u=null,rootRef:d,cls:f="",video:p}){const{dx:m}=e,x=S=>S+m,M=[{x:x(40),y:80,w:1220,h:900},...i?[{x:1270,y:90,w:620,h:860}]:[]],g=e.recallFs!==40?{fontSize:e.recallFs,left:x(70)}:m?{left:x(70)}:void 0,h=S=>({left:x(70),width:1160,top:S,...e.ans.fs!==e.ansBase?{fontSize:e.ans.fs}:{}}),_=n.answer.trim().includes(" ")?" wrap":"",y=n.correct,b=n.kind==="img"?n.photos.findIndex(S=>S.video):-1,E=b>=0?e.frame.rects[b]:null;return r.jsxs(_n,{rects:M,n:u,rootRef:d,cls:`s3 s4 st-${Q1[n.kind]}${f}`,children:[r.jsxs("div",{className:"s3-head",children:[r.jsx("b",{children:n.title}),r.jsxs("span",{children:["разбор · вопрос ",n.qn," / ",n.qcount]})]}),e.frame.rects.length>0&&r.jsx(Ru,{rects:e.frame.rects,srcs:e.frame.srcs,fs:t}),n.kind==="text"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:g,children:n.question}),l&&r.jsxs(r.Fragment,{children:[r.jsx("i",{className:"s4-glow",style:{left:x(120),top:330,width:1060,height:340}}),r.jsx("div",{className:"s4-lab",style:{left:x(70),width:1160,top:300},children:"Правильный ответ"}),r.jsx("div",{className:`s4-ans${_}`,style:h(350),children:Ka(n.answer)}),r.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"s4-vine",d:`M ${x(250)} 650 C ${x(380)} 690 ${x(520)} 620 ${x(650)} 660 S ${x(920)} 690 ${x(1020)} 640`}),r.jsx("path",{className:"s4-vine-light",d:`M ${x(250)} 650 C ${x(380)} 690 ${x(520)} 620 ${x(650)} 660 S ${x(920)} 690 ${x(1020)} 640`}),r.jsx("g",{transform:`translate(${x(1100)} 636)`,children:r.jsxs("g",{className:"s4-fl",children:[Bd(8,13,26,-30),r.jsx("circle",{r:"12",className:"ct"})]})})]})]})]}),n.kind==="mc"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:g,children:n.question}),r.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"s4-ground",d:`M ${x(70)} 700 C ${x(400)} 690 ${x(800)} 712 ${x(1230)} 696`}),l&&y>=0&&r.jsx("path",{className:"s4-gl",d:`M ${x(70)} 700 C ${x(300)} 692 ${e.cx(y)-200} 706 ${e.cx(y)} 700`}),n.options.map((S,T)=>r.jsxs("g",{transform:`translate(${e.cx(T)} 520)${e.flower<1?` scale(${e.flower.toFixed(3)})`:""}`,children:[r.jsx("path",{className:"s4-stem",d:"M 0 60 C -10 110 10 150 0 180"}),r.jsx("circle",{className:"s4-halo","data-i":T,r:"124"}),r.jsxs("g",{className:"s4-mf","data-i":T,children:[Bd(8,22,44,-52),r.jsx("circle",{r:"34",className:"ct"})]})]},S.key))]}),n.options.map((S,T)=>r.jsxs("div",{className:"s4-opt","data-i":T,style:{left:e.cx(T)-e.optW/2,top:730,...e.optW!==270?{width:e.optW}:{},...e.optFs!==32?{fontSize:e.optFs}:{}},children:[r.jsx("b",{children:S.key}),r.jsx("span",{children:S.text})]},S.key)),n.options.map((S,T)=>r.jsx("b",{className:"s4-key",style:{left:e.cx(T)-24,top:496},children:S.key},S.key))]}),n.kind==="img"&&e.side&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:g,children:n.question}),l&&r.jsxs(r.Fragment,{children:[r.jsx("i",{className:"s4-glow",style:{left:x(700),top:e.sideTop-90,width:620,height:330}}),r.jsx("div",{className:"s4-lab",style:{left:x(740),width:540,top:e.sideTop-48},children:"Правильный ответ"}),r.jsx("div",{className:`s4-ans sm${_}`,style:{left:x(740),width:540,top:e.sideTop,fontSize:e.ans.fs},children:Ka(n.answer)})]})]}),n.kind==="img"&&!e.side&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:g,children:n.question}),l&&n.captions&&e.frame.rects.map((S,T)=>n.captions[T]&&r.jsx("div",{className:"s4-rcap",style:{left:S.x-20,top:S.y+S.h+26,width:S.w+40},children:n.captions[T].first?r.jsxs(r.Fragment,{children:[n.captions[T].plain,r.jsx("b",{children:n.captions[T].hot})]}):r.jsxs(r.Fragment,{children:[r.jsx("b",{children:n.captions[T].hot}),n.captions[T].plain]})},"rc"+T)),l&&r.jsxs(r.Fragment,{children:[r.jsx("i",{className:"s4-glow",style:{left:x(120),top:760,width:1060,height:240}}),r.jsx("div",{className:"s4-lab",style:{left:x(70),width:1160,top:744},children:"Правильный ответ"}),r.jsx("div",{className:`s4-ans sm${_}`,style:h(780),children:Ka(n.answer)}),r.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"s4-vine",d:`M ${x(330)} 944 C ${x(440)} 970 ${x(520)} 920 ${x(650)} 950 S ${x(860)} 972 ${x(970)} 936`}),r.jsx("path",{className:"s4-vine-light",d:`M ${x(330)} 944 C ${x(440)} 970 ${x(520)} 920 ${x(650)} 950 S ${x(860)} 972 ${x(970)} 936`})]})]})]}),n.kind==="imgopt"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"s4-recall",style:g,children:n.question}),e.frame.rects.map((S,T)=>r.jsx("b",{className:"s4-pk",style:{left:S.x-6,top:S.y-6},children:n.keys[T]},T)),l&&y>=0&&r.jsxs("div",{className:"s4-capt",style:m?{left:x(70)}:void 0,children:["Ответ: ",r.jsx("b",{children:n.keys[y]}),n.caption?` — ${n.caption}`:""]})]}),i&&r.jsx(Z1,{rows:i,phase:s,judged:a,lay:o,count:c}),E&&p&&r.jsx("div",{className:"s4-vid",style:{left:E.x,top:E.y,width:E.w,height:E.h},children:p}),a&&l&&n.note&&r.jsx("div",{className:"s4-note",style:{left:x(70),top:e.noteTop},children:n.note})]})}const Za=60,cb=290,lb=960,Ja=226,db=(n,e)=>{var t;return((t=n.correct_pairs.find(i=>i.startsWith(e)))==null?void 0:t.slice(e.length))??""},Ic=n=>n.items.map((e,t)=>n.right.indexOf(db(n,String(t+1))));function ub(n,e,t){const i=t>4?26:n.length>60?25:n.length>40?27:30,s=Math.ceil(n.length*.5*i/Math.max(80,e-(t>4?86:100)));return Math.max(t>4?100:120,Math.round(s*i*1.14+26))}function hb(n,e={}){const t=!!e.long,i=e.lift??0,s=n.items.length,a=n.items.map(b=>b.kind==="img"?b.w/b.h:0),o=n.items.filter(b=>b.kind==="txt").length,c=s>4?250:cb,l=a.reduce((b,E)=>b+E,0),u=Math.round(Math.min((s>4?300:380)-i,l?(1800-Za*(s-1)-c*o)/l:380)),d=n.items.map((b,E)=>b.kind==="img"?Math.round(a[E]*u):c),f=d.reduce((b,E)=>b+E,0)+Za*(s-1);let p=lb-f/2;const m=d.map(b=>{const E={x:p,y:Ja,w:b,h:u};return p+=b+Za,E}),x=s>4?250:t?400:330,M=m.map(b=>{const E=Math.max(x,Math.min(470,Math.round(b.w*.97)));return{x:b.x+b.w/2-E/2,y:Ja+u+56,w:E,h:0}}),g=n.right.length,h=1450,_=h/Math.max(1,g),y=n.right.map((b,E)=>({cx:400+_*(E+.5)+(E%2?14:-14),y:(s>4?E%2?790:640:E%2?936:t?796:806)-i}));if(e.stripTop!=null){const b=Ic(n),E=A=>{const I=b.indexOf(A);return I>=0?M[I].w:x},S=Math.max(...y.map((A,I)=>A.y+ub(n.right_labels[I]??"",E(I),s))),T=Math.max(0,S-(e.stripTop-52)),w=Ja+u+40;y.forEach(A=>{A.y=Math.max(w,A.y-T)})}return{img:m,fin:M,bank:y,h:u,lift:i,minW:x}}const kd=n=>n.length>60?" xl":n.length>40?" lg":"";function fb(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function pb(n,e){n.fromTo(e(".mt-img"),{opacity:0,scale:.92},{opacity:1,scale:1,duration:.6,stagger:.1,ease:"power2.out"},.3).fromTo(e(".mtC-bud"),{scale:0},{scale:1,duration:.4,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},.8).fromTo(e(".mt-lab"),{opacity:0,y:40,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.4)"},.9)}function mb(n,e,t,i,s){const a=Ic(t);t.items.forEach((o,c)=>{const l=s.t0+c*s.step,u=a[c]>=0?e(`.mt-lab[data-k="${a[c]}"]`)[0]:void 0,d=i.bank[a[c]],f=i.fin[c];n.fromTo(e(`.mtC-img[data-k="${c}"]`),{"--hl":0},{"--hl":1,duration:.3,yoyo:!0,repeat:1},l).fromTo(e(`.mtC-stalk[data-k="${c}"]`),{strokeDashoffset:400},{strokeDashoffset:0,duration:.55,ease:"power2.out"},l+.1).fromTo(e(`.mtC-leaf[data-k="${c}"]`),{opacity:0},{opacity:1,duration:.3,stagger:.12},l+.35),u&&d&&n.fromTo(u,{x:0,y:0,rotation:a[c]%2?3:-3},{keyframes:[{y:-60,rotation:0,duration:.3,ease:"power2.out"},{x:f.x+f.w/2-d.cx,y:f.y-d.y,duration:.6,ease:"power2.inOut"}]},l+.35),n.fromTo(e(`.mt-num[data-k="${c}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.45,ease:"back.out(2.2)"},l+1)}),n.fromTo(e(".mt-pairs > *"),{opacity:0,y:10},{opacity:1,y:0,duration:.35,stagger:.08},s.pairsAt)}function xb({S:n,Ly:e,rev:t,done:i,n:s,rootRef:a,strip:o,cls:c=""}){const l=Ic(n),u=n.items.length,d=e.lift,f=[...e.img,{x:300,y:(u>4?620:780)-d,w:1500,h:280},{x:360,y:40,w:1200,h:90}];return r.jsxs(_n,{rects:f,n:s,rootRef:a,cls:`s3 mt mtC st-${t?"reveal":"question"}${i?" done":""} n${u}${c}`,children:[cc(n.title,n.qn,n.qcount),r.jsx("div",{className:"s3-q mt-q",children:n.text.split(" ").map((p,m)=>r.jsxs("span",{className:"w",children:[p," "]},m))}),r.jsxs("svg",{className:"mtC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("ellipse",{className:"mtC-meadow",cx:"1040",cy:(u>4?740:900)-d,rx:"900",ry:"170"}),t&&n.items.map((p,m)=>{const x=e.img[m],M=e.fin[m],g=x.x+x.w/2,h=x.y+x.h+4,_=M.y+2;return r.jsxs("g",{children:[r.jsx("path",{className:"mtC-stalk","data-k":m,d:`M ${g} ${h} C ${g-10} ${h+18} ${g+10} ${_-18} ${g} ${_}`}),r.jsxs("g",{transform:`translate(${g} ${(h+_)/2})`,children:[r.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 0 C 16 -14 34 -12 40 -4 C 28 4 12 6 0 0 Z"}),r.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 4 C -16 -8 -34 -6 -40 2 C -28 10 -12 12 0 4 Z"})]})]},m)})]}),e.img.map((p,m)=>{const x=n.items[m];return r.jsxs("div",{className:`mt-img mtC-img${x.kind==="txt"?" txtcard":""}`,"data-k":m,style:{left:p.x,top:p.y,width:p.w,height:p.h},children:[x.kind==="img"?r.jsx("img",{src:x.src,alt:""}):r.jsx("span",{className:`mtC-itxt${kd(x.text)}`,children:x.text}),r.jsx("b",{className:"mt-imgno",children:m+1}),!t&&r.jsx("i",{className:"mtC-bud",style:{left:p.w/2-14}})]},m)}),n.right.map((p,m)=>{const x=l.indexOf(m),M=x>=0?e.fin[x].w:e.minW,g=i&&x>=0?e.fin[x]:{x:e.bank[m].cx-M/2,y:e.bank[m].y};return r.jsxs("div",{className:`mt-lab mtC-lab${kd(n.right_labels[m]??"")}`,"data-k":m,style:{left:g.x,top:g.y,width:M},children:[r.jsx("svg",{className:"mt-labbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:"M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z"})}),r.jsx("span",{className:"key",children:p}),r.jsx("span",{className:"txt",children:n.right_labels[m]??""}),t&&x>=0&&r.jsx("b",{className:"mt-num","data-k":x,children:x+1})]},p)}),o&&r.jsx(Dh,{...o}),t&&r.jsx("div",{className:"mt-pairs",style:d?{top:884-d}:void 0,children:n.items.map((p,m)=>r.jsxs("span",{children:[r.jsx("b",{children:m+1})," — ",r.jsx("b",{children:n.right[l[m]]??"—"})]},m))}),r.jsx(lc,{n:s,total:n.timer})]})}const gb="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function _b(n,e={}){const t=n.choices.length,i=!!e.long,s=858-(e.lift??0),a=t>=6?244:t===5?292:n.media?300:360,o=t>=6?112:t===5?140:i?196:150,c=n.media?470:380,l=1880,u=Array.from({length:t},(p,m)=>c+a/2+(t===1?0:m*(l-c-a)/(t-1))),d=u.map(p=>({x:p,y:s-130-o/2})),f=n.choices.map((p,m)=>({x:u[m],y:350+m%2*(i?130:60)}));return{n:t,cw:a,ch:o,slot:d,home:f,xs:u,VY:s}}const vb=n=>n.length>50?" xl":n.length>28?" lg":"",Mb=(n,e)=>n.correct_order.indexOf(e);function yb(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function bb(n,e){n.fromTo(e(".orA-vine"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:1.4,ease:"power2.inOut"},.1).fromTo(e(".orA-bud"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.4,stagger:.2,ease:"back.out(2)"},.5).fromTo(e(".or-place"),{opacity:0},{opacity:1,duration:.4,stagger:.15},.6).fromTo(e(".or-card"),{opacity:0,y:-30,rotation:-4},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.5)"},.8)}function wb(n,e,t,i,s){const a=t.choices.map(c=>c.key),o=s.step;t.correct_order.split("").forEach((c,l)=>{const u=a.indexOf(c),d=u>=0?e(`.or-card[data-i="${u}"]`)[0]:void 0,f=i.home[u],p=i.slot[l],m=s.t0+l*o;d&&f&&p&&n.fromTo(d,{x:0,y:0,rotation:u%2?3:-3},{keyframes:[{x:(p.x-f.x)*.5,y:(p.y-f.y)*.5-50,rotation:p.x>f.x?7:-7,duration:o*.5,ease:"sine.inOut"},{x:p.x-f.x,y:p.y-f.y,rotation:0,duration:o*.45,ease:"power2.out"}]},m),n.fromTo(e(`.orA-stem[data-j="${l}"]`),{strokeDashoffset:120},{strokeDashoffset:0,duration:.3},m+o*.75).fromTo(e(`.orA-fl[data-j="${l}"]`),{scale:0},{scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2.2)"},m+o*.8).to(e(`.orA-bud[data-j="${l}"]`),{scale:0,svgOrigin:"0 0",duration:.2},m+o*.75).fromTo(e(`.or-pos[data-i="${u}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.4,ease:"back.out(2.2)"},m+o*.9)}),n.fromTo(e(".orA-light"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:.4+i.n*o,ease:"none"},s.t0)}function Sb({S:n,Ly:e,rev:t,done:i,n:s,rootRef:a,strip:o,media:c,cls:l=""}){const u=e.VY,d=x=>Mb(n,x),f=[...e.home,...e.slot].map(x=>({x:x.x-e.cw/2,y:x.y-e.ch/2,w:e.cw,h:e.ch})).concat([{x:360,y:40,w:1200,h:90}]),p=[{x:360,y:u},...e.xs.map((x,M)=>({x,y:u+(M%2?12:-12)})),{x:1850,y:u-6}],m=p.reduce((x,M,g)=>g===0?`M ${M.x} ${M.y}`:`${x} C ${(p[g-1].x+M.x)/2} ${p[g-1].y} ${(p[g-1].x+M.x)/2} ${M.y} ${M.x} ${M.y}`,"");return r.jsxs(_n,{rects:f,n:s,rootRef:a,cls:`s3 or orA st-${t?"reveal":"question"}${i?" done":""} n${e.n}${l}`,children:[cc(n.title,n.qn,n.qcount),r.jsx("div",{className:"s3-q or-q",style:n.media?{left:470,right:240}:void 0,children:n.text.split(" ").map((x,M)=>r.jsxs("span",{className:"w",children:[x," "]},M))}),n.media&&r.jsx("figure",{className:"or-media",children:r.jsx("img",{src:c??n.media,alt:""})}),r.jsxs("svg",{className:"orA-back",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[r.jsx("path",{className:"orA-vine",d:m}),r.jsx("path",{className:"orA-light",d:m}),r.jsxs("g",{className:"orA-seed",transform:`translate(360 ${u})`,children:[r.jsx("ellipse",{rx:"26",ry:"17"}),r.jsx("path",{d:"M -6 -14 C -2 -30 8 -34 16 -32"})]}),r.jsx("g",{transform:`translate(1850 ${u-6})`,children:r.jsxs("g",{className:"orA-flower",children:[Array.from({length:8},(x,M)=>r.jsx("g",{transform:`rotate(${M*45})`,children:r.jsx("ellipse",{cx:"0",cy:"-26",rx:"12",ry:"26"})},M)),r.jsx("circle",{r:"11"})]})}),e.slot.map((x,M)=>r.jsxs("g",{transform:`translate(${x.x} ${p[M+1].y})`,children:[r.jsx("path",{className:"orA-stem","data-j":M,d:`M 0 0 L 0 ${x.y+e.ch/2-p[M+1].y}`}),r.jsx("ellipse",{className:"orA-bud","data-j":M,rx:"18",ry:"22",cy:"-6"}),r.jsxs("g",{className:"orA-fl","data-j":M,style:i?{transform:"scale(1)"}:void 0,children:[Array.from({length:7},(g,h)=>r.jsx("g",{transform:`rotate(${h*51.4})`,children:r.jsx("ellipse",{cx:"0",cy:"-22",rx:"11",ry:"22"})},h)),r.jsx("circle",{r:"9"})]})]},M))]}),e.slot.map((x,M)=>r.jsx("b",{className:"or-place",style:{left:x.x,top:u+38},children:M+1},M)),n.choices.map((x,M)=>{const g=i&&d(x.key)>=0?e.slot[d(x.key)]:e.home[M];return r.jsxs("div",{className:`or-card orA-card${vb(x.text)}${t?" placed":""}`,"data-i":M,style:{left:g.x-e.cw/2,top:g.y-e.ch/2,width:e.cw,height:e.ch},children:[r.jsx("svg",{className:"or-cardbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:r.jsx("path",{d:gb})}),r.jsx("span",{className:"key",children:x.key}),r.jsx("span",{className:"txt",children:x.text}),t&&d(x.key)>=0&&r.jsx("em",{className:"or-pos","data-i":M,children:d(x.key)+1})]},x.key)}),o&&r.jsx(Dh,{top:968,...o}),r.jsx(lc,{n:s,total:n.timer})]})}function Eb(n,e,t){const i=n.answer;return i.mode==="match"?"match":i.mode==="order"?"order":i.mode==="choice"?t.qImgs>0&&t.qImgs===i.choices.length?"imgopt":"mc":e==="rebus"||t.revealImgs>0||t.video?"img":"text"}function Tb(n,e){const t=n.answer,i=e.trim();if(t.mode==="choice"){const s=t.choices.find(a=>xp(i,a.key));return s&&s.text.trim()?`${s.key} · ${s.text.trim()}`:i}return t.mode==="match"?i.split(/[,;]\s*/).map(s=>s.trim()).filter(Boolean).join(" "):i}function Ab(n,e,t,i,s){const a=`q-${n.id}`,o=i.filter(d=>d.question_ref===a),c=[...e,...t.filter(d=>!e.some(f=>f.id===d.id)&&o.some(f=>f.team_id===d.id))];let l=0;return{rows:c.map(d=>{var m;const f=o.find(x=>x.team_id===d.id),p=((m=f==null?void 0:f.answer_text)==null?void 0:m.trim())||"";return p&&l++,{key:d.id,name:`${d.icon?`${d.icon} `:""}${d.name}`,color:$i(Cn(d.color??"")),text:p?Tb(n,p):null,ok:s&&f&&p?f.is_correct??Wn(n.answer,f.answer_text):null,stake:(f==null?void 0:f.stake)??null}}),answered:l}}function Rb(n,e,t){return n<=1?t:Math.max(.05,Math.min(t,(e-.3-1.45)/(n-1)))}function Cb(n,e,t){return Math.max(.35,Math.min(t,(e-.3-.4)/Math.max(.9,n-.1)))}const jd=(n,e=.7)=>Math.min(.14,e/Math.max(1,n-1));function Nb(n,e){const[t,i]=U.useState(n?"open":"covered"),[s,a]=U.useState(0);U.useEffect(()=>{n?t==="covered"&&i("anim"):t!=="covered"&&(i("covered"),a(c=>c+1))},[n]);const o=U.useCallback(()=>i(c=>c==="anim"?"open":c),[]);return{stage:t,epoch:s,judged:e&&t==="open",done:o}}const Dc=n=>n==="covered"?"dots":n;function Fc(n,e,t,i,s,a){const o=U.useRef(null),c=U.useMemo(()=>rt.utils.selector(o),[]),l=U.useRef(n==="open"),u=U.useRef(!1);return U.useLayoutEffect(()=>{const d=rt.timeline();return i(d,c),l.current&&d.progress(1),()=>{d.kill()}},[]),U.useLayoutEffect(()=>{if(n==="covered"||u.current)return;u.current=!0;const d=rt.timeline({onComplete:t});if(s(d,c),n==="open"){d.progress(1);return}return()=>{d.progress()<1&&(u.current=!1,d.kill())}},[n]),U.useLayoutEffect(()=>{if(!e)return;const d=rt.timeline();return a(d,c),()=>{d.kill()}},[e]),o}const Oh=(n,e,t)=>n.to(e(".s4-sl .dots"),{opacity:0,duration:.3,stagger:.04},t).fromTo(e(".s4-sl .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.05},t),Bh=(n,e)=>{const t=e(".s4-sl .mk").length;return n.fromTo(e(".s4-sl .mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:Math.min(.1,2/Math.max(1,t)),ease:"back.out(2.4)"},0)},kh=(n,e)=>n.fromTo(e(".s4-sl, .s4-scnt"),{opacity:0,y:14},{opacity:1,y:0,duration:.4,stagger:.05},.6);function Pb({inp:n,rows:e,answered:t,revealed:i,checked:s,revealMs:a,video:o}){const{stage:c,epoch:l,judged:u,done:d}=Nb(i,s),f=n.kind==="match"?n.allImgs.slice(0,n.left.length):n.kind==="order"?n.allImgs.slice(0,1):n.kind==="imgopt"?n.allImgs:c==="covered"?n.qImgs:n.aImgs,p=U.useMemo(()=>[...new Set([...n.allImgs,...n.qImgs,...n.aImgs])],[n]),m=nm(p),x=m?f.map(E=>m[p.indexOf(E)]??{w:1200,h:900}):null,M=x?JSON.stringify(f.map((E,S)=>[E,x[S].w,x[S].h])):"",g=U.useMemo(()=>M?JSON.parse(M).map(([E,S,T])=>({src:E,w:S,h:T})):[],[M]),h=e&&e.length?e:null,_=h?`Ответили: ${t} из ${h.length}`:void 0,y=(a+600)/1e3;if(!x)return r.jsx("div",{className:"s1 fo-wait"});const b={stage:c,judged:u,done:d,rows:h,count:_,doneS:y};return n.kind==="match"?r.jsx(Ib,{inp:n,photos:g,...b},l):n.kind==="order"?r.jsx(Db,{inp:n,photos:g,...b},l):r.jsxs(r.Fragment,{children:[r.jsx(Lb,{inp:n,photos:g,video:o,...b},l),o&&n.kind!=="img"&&r.jsx("div",{className:"s4-vid corner",children:o})]})}function Lb({inp:n,photos:e,stage:t,judged:i,done:s,rows:a,count:o,video:c}){const l=t!=="covered",u=U.useRef(n.kind==="img"&&t==="covered"&&e.length===0),d=n.kind,f=U.useMemo(()=>{var y;const _=d==="img"&&l&&c?[{src:"",w:16,h:9,video:!0},...e].slice(0,4):e;return{kind:d,title:n.title,qn:n.qn,qcount:n.qcount,question:n.question,answer:n.answer,options:n.options,correct:d==="imgopt"||d==="mc"?n.options.findIndex(b=>b.key===n.correctKey):-1,photos:d==="img"||d==="imgopt"?_:[],keys:n.options.map(b=>b.key),caption:((y=n.options.find(b=>b.key===n.correctKey))==null?void 0:y.text.trim())??"",note:n.note,captions:n.captions}},[n,e,l,d,!!c]),p=!!a,m=U.useMemo(()=>tb(f,p?0:310),[f,p]),x=U.useMemo(()=>{const _=m.frame.rects.length;return{grow:Array(_).fill(1),reveal:Array(_).fill(1),bloom:Array(_).fill(0),pulse:0}},[m]),M=U.useMemo(()=>K1((a==null?void 0:a.length)??0),[a==null?void 0:a.length]),g=Uh(f.answer),h=Fc(t,i,s,(_,y)=>{nb(_,y),ib(_,y)},(_,y)=>{const b=d==="text"?{R:.4,k:jd(g)}:d==="img"?{R:0,k:jd(g),lt:.35}:{R:.2,k:.14},{show:E}=ab(_,y,f,x,b,u.current);sb(_,y,E)},(_,y)=>{rb(_,y,0,Math.min(.2,2.4/Math.max(1,(a==null?void 0:a.length)??1))),_.fromTo(y(".s4-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5},.2)});return r.jsx(ob,{d:f,ly:m,fs:x,rows:a,phase:Dc(t),judged:i,colLay:M,count:o,shown:l,rootRef:h,cls:a?" fg":" fg paper",video:c})}function Ib({inp:n,photos:e,stage:t,judged:i,done:s,rows:a,count:o,doneS:c}){const l=U.useMemo(()=>({title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,items:n.left.map((_,y)=>e[y]?{kind:"img",src:e[y].src,w:e[y].w,h:e[y].h}:{kind:"txt",text:n.hasAudio?`Трек ${_}`:_}),right:n.right,right_labels:n.right.map((_,y)=>n.rightLabels[y]??""),correct_pairs:n.pairs}),[n,e]),u=U.useMemo(()=>Ch((a==null?void 0:a.length)??0),[a==null?void 0:a.length]),d=958-u.lift,f=l.right_labels.some(_=>_.length>60),p=!!a,m=U.useMemo(()=>hb(l,{long:f,lift:u.lift,stripTop:p?d:void 0}),[l,f,u,p,d]),x=l.items.length,M=Rb(x,c,x>4?.95:1.25),g=.3+(x-1)*M+1,h=Fc(t,i,s,(_,y)=>{fb(_,y),pb(_,y),kh(_,y)},(_,y)=>{mb(_,y,l,m,{t0:.3,step:M,pairsAt:g}),Oh(_,y,g+.4)},(_,y)=>{Bh(_,y)});return r.jsx(xb,{S:l,Ly:m,rev:t!=="covered",done:!1,n:null,rootRef:h,cls:" fg",strip:a?{rows:a,top:d,phase:Dc(t),judged:i,lay:u,count:o}:null})}function Db({inp:n,photos:e,stage:t,judged:i,done:s,rows:a,count:o,doneS:c}){const l=U.useMemo(()=>{var x;return{title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,choices:n.options,correct_order:n.correctOrder,media:((x=e[0])==null?void 0:x.src)??null}},[n,e]),u=U.useMemo(()=>Ch((a==null?void 0:a.length)??0),[a==null?void 0:a.length]),d=l.choices.some(x=>x.text.length>50),f=U.useMemo(()=>_b(l,{long:d,lift:u.lift}),[l,d,u]),p=Cb(f.n,c,f.n>5?.85:1),m=Fc(t,i,s,(x,M)=>{yb(x,M),bb(x,M),kh(x,M)},(x,M)=>{wb(x,M,l,f,{t0:.3,step:p}),Oh(x,M,.3+f.n*p+.2)},(x,M)=>{Bh(x,M)});return r.jsx(Sb,{S:l,Ly:f,rev:t!=="covered",done:!1,n:null,rootRef:m,cls:" fg",strip:a?{rows:a,top:968-u.lift,phase:Dc(t),judged:i,lay:u,count:o}:null})}function Fb(n,e){const t=(a,o)=>{const c=(a??"").trim();if(!c)return null;const l=o?Math.max(0,c.length-3):3;return o?{plain:c.slice(0,l),hot:c.slice(l),first:o}:{plain:c.slice(l),hot:c.slice(0,l),first:o}},i=t(n,!0),s=t(e,!1);return i||s?[i??{plain:"",hot:"",first:!0},s??{plain:"",hot:"",first:!1}]:void 0}const zd=n=>!/\.(mp3|mp4|webm|wav|m4a|ogg)$/i.test(n),Ub=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n);function Ob({round:n,q:e,step:t,answers:i,teams:s,allTeams:a,revealed:o,checked:c,paper:l,revealMs:u,answerText:d,effects:f,video:p,actions:m}){const x=U.useMemo(()=>{var O;const E=e.media.question??[],S=e.media.answer??[],T=E.filter(zd),w=S.filter(zd),A=w.length?w:T,I=!!e.media.hidden&&E.some(j=>/\.(mp4|webm)$/i.test(j)),P=Eb(e,n.mechanic,{qImgs:T.length,revealImgs:A.length,video:I}),C=e.answer,D=C.mode==="choice"||C.mode==="order"?C.choices.map(j=>({key:j.key,text:j.text})):[];return{kind:P,title:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qn:t+1,qcount:n.questions.length,question:e.question_text.trim(),answer:d,options:D,correctKey:C.mode==="choice"?C.correct_choice:"",correctOrder:C.mode==="order"?C.correct_order:"",left:C.mode==="match"?C.left:[],right:C.mode==="match"?C.right:[],rightLabels:C.mode==="match"?C.right_labels??[]:[],pairs:C.mode==="match"?C.correct_pairs:[],qImgs:e.media.hidden?[]:T.map(Ze),aImgs:A.map(Ze),allImgs:(P==="imgopt"||!e.media.hidden?T:[]).map(Ze),hasAudio:E.some(Ub),note:((O=e.answer_note)==null?void 0:O.trim())??"",captions:n.mechanic==="rebus"?Fb(e.service.word1,e.service.word2):void 0}},[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),e.answer_note,d,n.mechanic,n.title_lines.join("|"),n.questions.length,t]),{rows:M,answered:g}=Ab(e,s,a,i,c),h=U.useMemo(()=>gu(e,Ze,d),[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),d]),[_,y]=U.useState(!0);U.useEffect(()=>{if(!o){y(!0);return}const E=setTimeout(()=>y(!1),1e3);return()=>clearTimeout(E)},[o,e.id]),U.useEffect(()=>{o&&tm.set({hidden:!1})},[o]);const b=(o?_:!0)&&r.jsx("div",{className:`fo-x ${o?"fo-xout":""}`,children:r.jsx(_u,{q:h,roundName:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Вопрос ${t+1} из ${n.questions.length}`,startedAt:null,seconds:n.timer_seconds,reveal:!1,calm:!0,instant:!0,noTimer:!0})});return o?r.jsxs(r.Fragment,{children:[f,b,r.jsx("div",{className:"fo-x fo-xin",children:r.jsx(Pb,{inp:x,rows:l?null:M,answered:g,revealed:o,checked:c,revealMs:u,video:p},e.id)}),m]}):r.jsxs(r.Fragment,{children:[f,b,m]})}function Qa(n,e,t){const i=new Set(n.filter(s=>!s.hidden).map(s=>`q-${s.id}`));return e.filter(s=>{var a;return s.team_id===t&&i.has(s.question_ref)&&!!((a=s.answer_text)!=null&&a.trim())}).length}const Bb=U.lazy(()=>Jd(()=>import("./MazeRound-eIgGC230.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])).then(n=>({default:n.MazeBoard}))),kb=U.lazy(()=>Jd(()=>import("./DuelRound-DNj-06As.js"),__vite__mapDeps([20,1,2,3,5,6,7,8,4,9,10,11,12,13,14,15,21,17,18])).then(n=>({default:n.DuelBoard})));function ww(){var d,f,p,m;const{gameState:n,loading:e,roomId:t}=Yh(),[i,s]=U.useState(null),a=Kh(i,n);if(cf(n),U.useEffect(()=>{n!=null&&n.pack_id?gp(n.pack_id,!0).then(s).catch(()=>{}):s(null)},[n==null?void 0:n.pack_id,n==null?void 0:n.round_number]),U.useEffect(()=>vm(),[]),!e&&!t)return r.jsx(Zh,{route:"/"});const o=(a==null?void 0:a.theme)??"classic",c=n?n.phase==="finale"||n.phase==="recap"?`${n.phase}-${n.round_number}`:`${n.phase}-${n.round_number}-${n.question_index}`:"",l=(n==null?void 0:n.phase)==="question"?`Q-${((n.round_number+1)*97+n.question_index).toString(16).toUpperCase().padStart(3,"0")}`:null,u=xu(o)&&(n==null?void 0:n.phase)==="question"&&a?$p((d=a.rounds[n.round_number])==null?void 0:d.questions[n.question_index],(f=a.rounds[n.round_number])==null?void 0:f.mechanic):!1;return r.jsxs(Xp,{theme:o,isProjector:!0,phase:n==null?void 0:n.phase,plain:u,paper:((p=a==null?void 0:a.settings)==null?void 0:p.play_mode)==="paper",turn:n?{game_id:n.game_id,phase:n.phase,round_number:n.round_number,question_index:n.question_index}:null,children:[o==="new_year"&&r.jsx(qp,{trigger:`${n==null?void 0:n.phase}-${n==null?void 0:n.round_number}-${n==null?void 0:n.question_index}`}),r.jsx(jb,{gameState:n,pack:a}),r.jsx(Q0,{theme:o,trigger:c,hud:l}),r.jsx(b0,{on:Rt(o),phase:n==null?void 0:n.phase}),a&&r.jsx("div",{className:`pack-badge${(n==null?void 0:n.phase)==="lobby"&&((m=a.settings)==null?void 0:m.play_mode)!=="paper"?" pack-badge-lobby":""}`,children:a.name}),r.jsx(lf,{corner:!0})]})}function Ur({theme:n}){return n==="new_year"?r.jsx("div",{className:"title-deco",children:"🎄 ❄ 🎁 ❄ 🎄"}):n==="potter"?r.jsx("div",{className:"title-deco mg-glow",children:"✧ ◆ ✦ ◆ ✧"}):null}function Gd({theme:n}){return n!=="classic"?null:r.jsxs("div",{className:"cyber-deco","aria-hidden":"true",children:[r.jsx("span",{className:"cd-line"}),r.jsx("span",{className:"cd-chip",children:"◆"}),r.jsx("span",{className:"cd-line"})]})}function jb({gameState:n,pack:e}){var y,b,E,S,T,w,A,I;const[t,i]=U.useState([]),[s,a]=U.useState("");U.useEffect(()=>{_p().then(i).catch(()=>i([]))},[]);const o=Dn((n==null?void 0:n.game_id)??null),c=U.useMemo(()=>df(o),[o]),l=U.useMemo(()=>{const P=`${location.origin}${location.pathname}#/player?room=${vp()??""}`;return n!=null&&n.pack_id?`${P}&pack=${n.pack_id}`:P},[n==null?void 0:n.pack_id]),u=((n==null?void 0:n.random_groups)??[]).filter(P=>Array.isArray(P)&&P.length>0),d=u.map(P=>P.join(",")).join("|"),[f,p]=U.useState(!0);U.useEffect(()=>{p(!0)},[d]);const m=u.length>0&&f;Yb((y=e==null?void 0:e.rounds)==null?void 0:y[(n==null?void 0:n.round_number)??0],(n==null?void 0:n.question_index)??0),xx(e??null,n??null);const x=((E=(b=e==null?void 0:e.rounds)==null?void 0:b[(n==null?void 0:n.round_number)??0])==null?void 0:E.mechanic)==="race"||((T=(S=e==null?void 0:e.rounds)==null?void 0:S[((n==null?void 0:n.round_number)??0)+1])==null?void 0:T.mechanic)==="race";if(U.useEffect(()=>{x&&gm("/quiz-party/")},[x]),Kb(e,(n==null?void 0:n.round_number)??0),!n)return r.jsx("div",{className:"host-screen grid-bg",children:"Загрузка…"});const M=((w=e==null?void 0:e.settings)==null?void 0:w.play_mode)==="paper",g=r.jsxs("div",{className:"host-actions",children:[r.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Сбросить игру и выбрать другой пакет?")&&ji()},children:"⟲ Сменить пакет"}),r.jsx("button",{onClick:()=>{var P,C;return void bp({intro:!!((P=e==null?void 0:e.settings)!=null&&P.show_intro),slide:hl((C=e==null?void 0:e.settings)==null?void 0:C.info_slides,0)??void 0},yt(n)).catch(ut)},children:"К первому раунду →"})]});if(n.phase==="lobby"&&n.pack_id&&e&&(e.theme==="theatre"||Rt(e.theme))){const P=e.theme==="theatre"?am:Gm;return r.jsxs(r.Fragment,{children:[r.jsx(_l,{pack:e}),r.jsx(P,{teams:c.map(C=>({id:C.id,name:C.name,color:C.color,alive:Jr(C)})),playerUrl:l,paper:M,groups:u,groupsOpen:f,onGroupsOpen:()=>p(!0),onGroupsClose:()=>p(!1)}),g]})}if(n.phase==="lobby"||!n.pack_id||!e)return r.jsxs("div",{className:`host-screen grid-bg lobby-screen${M?" paper-lobby":""}`,children:[n.phase==="lobby"&&!!n.pack_id&&e&&r.jsx(_l,{pack:e}),((e==null?void 0:e.theme)??"classic")==="classic"?r.jsxs("div",{className:"cyber-lobby-head",children:[r.jsx(Xd,{side:"left"}),r.jsxs("div",{className:"clh-title",children:[r.jsx(Rn,{theme:"classic",lines:["QUIZ","PARTY"]}),r.jsx(Gd,{theme:"classic"})]}),r.jsx(Xd,{side:"right"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Rn,{theme:(e==null?void 0:e.theme)??"classic",lines:["QUIZ PARTY"]}),r.jsx(Ur,{theme:(e==null?void 0:e.theme)??"classic"})]}),n.pack_id?r.jsxs(r.Fragment,{children:[m&&r.jsx(Xb,{groups:u,book:(e==null?void 0:e.theme)==="ny_book",onClose:()=>p(!1)}),u.length>0&&!f&&r.jsx("button",{className:"ghost dark lobby-groups-btn",onClick:()=>p(!0),children:"СОСТАВЫ КОМАНД"}),xu(e==null?void 0:e.theme)?r.jsx(A0,{theme:e.theme,showQr:!M,lit:m,playerUrl:l,teams:c.map(P=>({id:P.id,name:P.name,icon:P.icon,color:P.color,alive:Jr(P)}))}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"lobby-teams",children:[o.length>0&&r.jsxs("div",{className:"mono-tag",children:["ПОДКЛЮЧИЛИСЬ (",o.length,")"]}),o.length===0?M?null:r.jsx("span",{style:{opacity:.5},children:"ждём команды…"}):c.map(P=>r.jsxs("span",{className:"lobby-team team-chip-fx",style:{"--tc":P.color,opacity:Jr(P)?1:.4},children:[P.icon&&r.jsx(mi,{className:"lobby-team-icon",icon:P.icon,color:P.color}),P.name]},P.id))]}),!M&&r.jsx(Es,{className:`lobby-qr-corner${m?" lobby-qr-lit":""}`,value:l,title:"QR для подключения"}),!M&&m&&r.jsx("div",{className:"lobby-qr-hint",children:"СКАНИРУЙ, ЧТОБЫ ИГРАТЬ"})]}),g]}):r.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[r.jsxs("select",{value:s,onChange:P=>a(P.target.value),style:{fontSize:"1.2rem"},children:[r.jsx("option",{value:"",children:"— выбрать пакет —"}),t.map(P=>r.jsxs("option",{value:P.id,children:[P.name," (",P.status==="ready"?"готов":P.status==="played"?"сыгран":P.status,")"]},P.id))]}),r.jsx("button",{disabled:!s,style:{fontSize:"1.2rem"},onClick:()=>{const P=t.find(C=>C.id===s);P&&P.status==="draft"&&!confirm("Пакет — черновик (валидатор не пройден). Играть как есть?")||Mp(s)},children:"Начать игру"})]})]});if(n.phase==="intro")return r.jsx(L1,{theatre:e.theme==="theatre",onDone:()=>{var P;yp(0,hl((P=e==null?void 0:e.settings)==null?void 0:P.info_slides,0)??void 0)}});const h=e.rounds[n.round_number];if(!h)return r.jsx("div",{className:"host-screen grid-bg",children:"Раунд не найден — проверь пакет"});const _=h.questions[n.question_index];if(n.phase==="round_intro"){const P=h.settings.grid,C=r.jsx("div",{className:"host-actions",children:h.mechanic==="anagram"?r.jsx(Gb,{round:h,gameState:n}):r.jsx("button",{onClick:()=>void gi(0,yt(n)).catch(ut),children:h.mechanic==="jeopardy"?"Начать раунд →":h.mechanic==="race"?"К скачкам →":h.mechanic==="melody"?"К трекам →":h.mechanic==="four_pics"||h.mechanic==="sprint"?"Поехали →":"Первый вопрос →"})});return e.theme==="theatre"?r.jsxs(r.Fragment,{children:[h.rules_audio&&r.jsx(da,{path:h.rules_audio},h.rules_audio),r.jsx(fm,{round:h,num:Nt(e,n.round_number),meta:rs(h),grid:h.mechanic==="crossword"&&P?r.jsx(jf,{grid:P}):null},h.id),C]}):Rt(e.theme)?r.jsxs(r.Fragment,{children:[h.rules_audio&&r.jsx(da,{path:h.rules_audio},h.rules_audio),r.jsx(_0,{kind:Km(h.mechanic),intro:{num:Nt(e,n.round_number),titleLines:h.title_lines,meta:rs(h),rules:h.rules}}),C]}):r.jsxs("div",{className:"host-screen grid-bg round-intro",children:[h.rules_audio&&r.jsx(da,{path:h.rules_audio},h.rules_audio),e.theme==="potter"&&r.jsx("div",{className:"mg-veil","aria-hidden":!0}),h.mechanic==="crossword"&&P&&e.theme==="ny_book"?r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"round-badge",children:r.jsx("span",{className:"rb-num",children:Nt(e,n.round_number)})}),r.jsxs("div",{className:"bk-cw",children:[r.jsxs("div",{className:"bk-cw-left",children:[r.jsx(wl,{lines:h.title_lines,size:"sm"}),r.jsx("div",{className:"meta-line",children:rs(h)}),r.jsx("div",{className:"bk-cw-grid",children:r.jsx(xl,{grid:P,cellSize:(()=>{const D=Math.min(innerWidth/1920,innerHeight/1080);return Math.max(10,Math.floor(Math.min(640*D/P.cols,350*D/P.rows,64*D)))})()})})]}),r.jsx("div",{className:"bk-cw-right",children:h.rules.length>0&&r.jsx(la,{rules:h.rules,minScale:.3,delay:D=>.5+D*.6})})]})]}):h.mechanic==="crossword"&&P?r.jsxs("div",{className:"cw-layout",children:[r.jsx(xl,{grid:P,cellSize:e.theme==="ny_book"?Math.max(24,Math.min(68,Math.floor(Math.min(innerWidth*.3/P.cols,innerHeight*.55/P.rows)))):Math.max(18,Math.min(44,Math.floor(Math.min(innerWidth*.48/P.cols,innerHeight*.8/P.rows))))}),r.jsxs("div",{className:"side",children:[r.jsx("div",{className:"round-badge",children:r.jsx("span",{className:"rb-num",children:Nt(e,n.round_number)})}),r.jsx(Rn,{theme:e.theme,lines:h.title_lines}),r.jsx("div",{className:"meta-line",style:{alignSelf:"flex-start"},children:rs(h)}),e.theme==="ny_book"?h.rules.length>0&&r.jsx(la,{rules:h.rules,minScale:.3,delay:D=>.5+D*.6}):h.rules.map((D,O)=>r.jsxs("div",{className:"rule-item",style:{animationDelay:`${.5+O*.5}s`},children:[r.jsx("span",{className:"idx",children:String(O+1).padStart(2,"0")}),D]},O))]})]}):r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"round-badge",children:r.jsx("span",{className:"rb-num",children:Nt(e,n.round_number)})}),r.jsxs("div",{className:"ri-main",children:[e.theme==="ny_book"?r.jsx(wl,{lines:h.title_lines}):r.jsx(Rn,{theme:e.theme,lines:h.title_lines}),r.jsx(Ur,{theme:e.theme}),r.jsx(Gd,{theme:e.theme}),r.jsx("div",{className:"meta-line",children:rs(h)})]}),h.rules.length>0&&r.jsx(la,{rules:h.rules,minScale:e.theme==="ny_book"?.3:.5,delay:D=>(e.theme==="classic"?1.3:e.theme==="potter"?1.7:.5)+D*.7})]}),C]})}if(n.phase==="question"&&h.mechanic==="sprint")return e.theme==="theatre"||Rt(e.theme)?r.jsxs(r.Fragment,{children:[r.jsx(tl,{pack:e,round:h,gameState:n,timerNode:null}),r.jsx("div",{className:"host-actions",children:r.jsx("button",{className:"ghost dark",onClick:()=>void Ts(0,!1,yt(n)).catch(ut),children:"К ответам →"})})]}):r.jsxs("div",{className:"host-screen grid-bg",children:[r.jsx(tl,{pack:e,round:h,gameState:n,timerNode:r.jsx(vs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme})}),r.jsx("div",{className:"host-actions",children:r.jsx("button",{className:"ghost dark",onClick:()=>void Ts(0,!1,yt(n)).catch(ut),children:"К ответам →"})})]});if(n.phase==="question"&&h.mechanic==="blitz")return r.jsx(ew,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="race")return r.jsx(zf,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`);if(n.phase==="question"&&h.mechanic==="melody_duel")return r.jsx(U.Suspense,{fallback:r.jsx("div",{className:"host-screen grid-bg"}),children:r.jsx(kb,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&h.mechanic==="maze")return r.jsx(U.Suspense,{fallback:r.jsx("div",{className:"host-screen grid-bg"}),children:r.jsx(Bb,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&h.mechanic==="melody")return r.jsx(Gf,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="four_pics")return r.jsx(Hf,{pack:e,round:h,gameState:n,timerNode:(P,C,D)=>{var O,j;return r.jsx(vs,{startedAt:((j=(O=n.melody)==null?void 0:O.rv)==null?void 0:j.startedAt)??null,seconds:P,theme:e.theme,chime:D},C)}});if(n.phase==="question"&&h.mechanic==="jeopardy")return r.jsx(Vf,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="anagram"&&_){const P=n.question_index+1>=h.questions.length;return r.jsx(Wf,{pack:e,round:h,roundIdx:n.round_number,q:_,qIndex:n.question_index,qCount:h.questions.length,gameState:n,timerSlot:n.reveal&&!n.timer_started_at?null:r.jsx(vs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme},_.id),effectsSlot:r.jsxs(r.Fragment,{children:[!(n.reveal&&!n.timer_started_at)&&r.jsx(Yd,{startedAt:n.timer_started_at,seconds:h.timer_seconds,q:_,round:h,pack:e,timerRunning:!!n.timer_started_at,manual:M,gameId:n.game_id,roundNumber:n.round_number}),r.jsx(Zd,{round:h,gameState:n,isLast:P}),r.jsx(Kd,{enabled:!n.reveal,startedAt:n.timer_started_at,seconds:h.timer_seconds,from:yt(n)})]}),actionsSlot:r.jsx(zb,{pack:e,round:h,gameState:n})},_.id)}if(n.phase==="question"&&_){const P=!!n.timer_started_at&&(mt()-new Date(n.timer_started_at).getTime())/1e3>h.timer_seconds-10,C=((A=e.settings)!=null&&A.answers_reveal&&h.answers_reveal==="after_question",h.answers_reveal??"after_round"),D=h.mechanic!=="jeopardy"&&r.jsxs(r.Fragment,{children:[r.jsx(Yd,{startedAt:n.timer_started_at,seconds:h.timer_seconds,q:_,round:h,pack:e,timerRunning:!!n.timer_started_at,manual:M,gameId:n.game_id,roundNumber:n.round_number}),r.jsx(Zd,{round:h,gameState:n,isLast:n.question_index+1>=h.questions.length}),r.jsx(Kd,{enabled:C==="after_question"&&!n.reveal,startedAt:n.timer_started_at,seconds:h.timer_seconds,from:yt(n)})]}),O=r.jsxs("div",{className:"host-actions",children:[r.jsx(Hb,{gameState:n}),(C==="after_question"||h.mechanic==="jeopardy")&&!n.reveal&&r.jsx("button",{onClick:()=>void Xi(),children:"Показать ответ"}),n.question_index+1<h.questions.length?r.jsx("button",{onClick:()=>void gi(n.question_index+1,yt(n)).catch(ut),children:"Дальше →"}):C==="after_round"?r.jsx("button",{onClick:()=>void ou(yt(n)).catch(ut),children:"Время ответов →"}):r.jsx(Jt,{pack:e,gameState:n})]});return e.theme==="theatre"&&(_.answer.mode==="order"||_.answer.mode==="match"||h.mechanic==="crossword"&&Ji(h))?r.jsx($f,{pack:e,round:h,q:_,qIndex:n.question_index,qCount:h.questions.length,gameState:n,effectsSlot:D,actionsSlot:O},_.id):h.mechanic==="crossword"&&Rt(e.theme)&&Ji(h)?r.jsx(q1,{pack:e,round:h,q:_,qIndex:n.question_index,qCount:h.questions.length,gameState:n,effectsSlot:D,actionsSlot:O},_.id):r.jsx(iu,{pack:e,round:h,roundIdx:n.round_number,q:_,qIndex:n.question_index,qCount:h.questions.length,timeLow:P,reveal:n.reveal,timerRunning:!!n.timer_started_at,timerStartedAt:n.timer_started_at,timerSlot:h.mechanic!=="jeopardy"&&r.jsx(vs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme},_.id),effectsSlot:D,actionsSlot:O})}if(n.phase==="info"){const P=((I=e==null?void 0:e.settings)==null?void 0:I.info_slides)??[],C=P[n.question_index]??P[0];if(C)return r.jsx(Zb,{pack:e,slide:C,packId:n.pack_id,gameState:n})}return n.phase==="recap"?r.jsx(qb,{pack:e,round:h,gameState:n}):n.phase==="answer_time"?r.jsx(tw,{pack:e,round:h,gameState:n}):n.phase==="show_answers"&&_?r.jsx(nw,{pack:e,round:h,q:_,gameState:n}):n.phase==="scoreboard"?r.jsx(iw,{pack:e,gameState:n}):n.phase==="break"?r.jsx(sw,{pack:e,round:h,gameState:n}):n.phase==="counting"?r.jsx(rw,{pack:e,gameState:n}):n.phase==="finale"?r.jsx(aw,{pack:e,gameId:n.game_id,gameState:n}):r.jsxs("div",{className:"host-screen grid-bg",children:[r.jsxs("div",{className:"mono-tag",children:["ФАЗА: ",n.phase]}),n.phase==="question"&&!_&&r.jsx("p",{style:{opacity:.7},children:"В этом раунде нет вопросов — добавь их в редакторе"}),r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>void Br("round_intro"),children:"← К титулу раунда"})})]})}function zb({pack:n,round:e,gameState:t}){var p,m;const i=lu(),s=hu(t.game_id),a=cu(s,e.questions),o=Dn(t.game_id),c=es(t.game_id,t.round_number),l=Lp(o,c,((p=e.questions[t.question_index])==null?void 0:p.id)??"",((m=n.settings)==null?void 0:m.play_mode)==="paper"),u=ll({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:mt(),wasRun:a,allAnswered:l}),d=()=>{const x=Dp(t.question_index),M=yt(t);(x.kind==="shown"?io(x.index,M):Br("round_intro",M)).catch(ut)},f=()=>{const x=ll({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:mt(),wasRun:a,allAnswered:l});if(x.kind==="wait")return i.show(x.text);const M=yt(t);if(x.kind==="reveal")return void Xi(M).catch(ut);if(x.kind==="next")return void(x.shown?io(x.index,M):gi(x.index,M)).catch(ut)};return r.jsxs("div",{className:"host-actions",children:[r.jsx(du,{text:i.text}),r.jsx("button",{className:"ghost",onClick:d,children:t.question_index>0?"← Назад":"← К титулу"}),!t.reveal&&r.jsx("button",{onClick:()=>void Xi(yt(t)).catch(ut),children:"Показать ответ"}),u.kind==="afterRound"?r.jsx(Jt,{pack:n,gameState:t}):r.jsx("button",{onClick:f,children:"Дальше →"})]})}function Gb({round:n,gameState:e}){const t=hu(e.game_id),i=wp(cu(t,n.questions));return r.jsx("button",{onClick:()=>void(i.shown?io(0,yt(e)):gi(0,yt(e))).catch(ut),children:"Первый вопрос →"})}function Hb({gameState:n}){return n.question_index>0?r.jsx("button",{className:"ghost",onClick:()=>void gi(n.question_index-1,yt(n)).catch(ut),children:"← Назад"}):r.jsx("button",{className:"ghost",onClick:()=>void Br("round_intro",yt(n)).catch(ut),children:"← К титулу"})}function Vb(n){const e=n.join(" ").split(/\s+/).filter(Boolean);return Math.min(20,e.reduce((t,i)=>Math.max(t,i.length),0))}const Rn=U.forwardRef(function({theme:e,lines:t},i){const s=Vb(t),a=t.join(`
`),o=Xf(a,e==="classic"),c=e==="classic"?o.split(`
`):t;if(e!=="new_year")return r.jsx("h1",{ref:i,className:"neon-title title-anim","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((u,d)=>r.jsxs("span",{style:d===t.length-1&&t.length>1?{color:"var(--accent)"}:{},children:[c[d]??u,r.jsx("br",{})]},d))});let l=0;return r.jsx("h1",{ref:i,className:"neon-title","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((u,d)=>r.jsx("span",{style:{display:"block"},children:[...u].map((f,p)=>f===" "?r.jsx("span",{children:" "},p):r.jsx("span",{className:"ny-letter",style:{animationDelay:`${.06*l++}s`},children:f},p))},d))})});function Wb(){Up()}const $b=5e3,Hd=100,Vd=600,Wd=500;function $d(n){const e=n.answer;return e.mode==="choice"?fp+pp+mp:e.mode==="match"?Hd+Vd*Math.max(0,Math.min(e.left.length,6)-1)+Wd:e.mode==="order"?Hd+Vd*Math.max(0,e.correct_order.length-1)+Wd:1200}function gs({src:n}){const e=U.useRef(null);return U.useEffect(()=>{const t=e.current;if(!t)return;t.currentTime=0,t.play().catch(()=>{});const i=setTimeout(()=>{try{t.pause()}catch{}},1e4);return()=>{clearTimeout(i);try{t.pause()}catch{}}},[n]),r.jsx("div",{className:"reveal-video",children:r.jsx("video",{ref:e,src:n,playsInline:!0,muted:!1})})}function Uc(n){return n>15?" rows-16":n>13?" rows-14":n>11?" rows-12":n>9?" rows-10":n>6?" rows-7":""}function Xd({side:n}){const e=n==="left"?["SYS::READY","NET 100%","NODE 07","SYNC OK","BUF 4096","CH 02"]:["LINK UP","PING 12ms","QUEUE 0","AUTH OK","TEMP 41C","RUN"];return r.jsxs("div",{className:`cyber-panel cp-${n}`,"aria-hidden":"true",children:[r.jsx("span",{className:"cp-bar"}),r.jsx("div",{className:"cp-rows",children:e.map((t,i)=>r.jsx("span",{className:"cp-row",style:{animationDelay:`${i*.4}s`},children:t},t))}),r.jsx("div",{className:"cp-code",children:Array.from({length:14},(t,i)=>r.jsx("i",{style:{width:`${2+i*7%5}px`}},i))})]})}function Xb({groups:n,onClose:e,book:t}){if(U.useEffect(()=>{const s=a=>{a.key==="Escape"&&e()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e]),t)return r.jsx($0,{groups:n,onClose:e});const i=n.reduce((s,a)=>s+a.length,0);return r.jsx("div",{className:"groups-overlay",onClick:e,children:r.jsxs("div",{className:"groups-modal","data-count":n.length,onClick:s=>s.stopPropagation(),children:[r.jsxs("div",{className:"gm-head",children:[r.jsxs("span",{className:"mono-tag",children:["СОСТАВЫ КОМАНД · ",n.length," · ",i," чел."]}),r.jsx("button",{className:"gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),r.jsx("div",{className:"lg-list",children:n.map((s,a)=>r.jsxs("div",{className:"lg-team",children:[r.jsxs("div",{className:"lg-name",style:{color:Ar(a)},children:["Команда ",a+1]}),r.jsx("div",{className:"lg-players",children:s.join(" · ")})]},a))})]})})}function qb({pack:n,round:e,gameState:t}){const i=U.useMemo(()=>e.questions.filter(m=>!m.hidden),[e.questions]),[s,a]=U.useState(0),o=i[s],c=s+1>=i.length,l=()=>void ou({phase:"recap",round_number:t.round_number}).catch(ut),u=()=>{c?l():a(m=>m+1)};if(U.useEffect(()=>{if(!o){l();return}let m=!0;const x=()=>{m&&u()},M=setTimeout(x,(e.settings.recapSec??$b/1e3)*1e3),g=o.media.voice;if(!g)return()=>{m=!1,clearTimeout(M)};let h=!1;const _=Zt();_.src=Xn(g);const y=Er(_,"повтор вопросов");_.play().then(()=>{if(h)try{_.pause(),_.src=""}catch{}}).catch(()=>{});const b=()=>{clearTimeout(M),x()};return _.addEventListener("ended",b),()=>{m=!1,h=!0,clearTimeout(M),y(),_.removeEventListener("ended",b);try{_.pause(),_.src=""}catch{}}},[s,o==null?void 0:o.id]),!o)return null;const d=r.jsxs("div",{className:"host-actions",children:[r.jsx("button",{className:"ghost",onClick:l,children:"Пропустить повтор"}),r.jsx("button",{onClick:u,children:c?"К ответам →":"Следующий →"})]});if(n.theme==="theatre"&&(o.answer.mode==="order"||o.answer.mode==="match"||e.mechanic==="crossword"&&Ji(e)))return r.jsxs(r.Fragment,{children:[r.jsx(ep,{q:o,round:e,step:s,open:!1,imgs:o.media.hidden?[]:su(o.media).questionImgs}),d]});if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(Qt,{title:e.title_lines.join(" "),label:`Повтор · ${s+1} из ${i.length}`,children:r.jsx(ru,{q:o,shown:!1})},o.id),d]});if(Rt(n.theme))return r.jsxs(r.Fragment,{children:[r.jsx(y0,{q:o,roundName:e.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Повтор вопросов · ${s+1} из ${i.length}`,seconds:e.timer_seconds},o.id),d]});const f=(o.media.question??[]).filter(m=>!/\.(mp3|wav|mp4|webm)$/i.test(m)),p=!!o.question_text.trim();return r.jsxs("div",{className:`host-screen grid-bg recap-screen${f.length?" has-media":""}${p?"":" no-qtext"}`,children:[r.jsxs("div",{className:"host-topbar",children:[r.jsx("span",{className:"mono-tag",children:"ПОВТОР ВОПРОСОВ"}),r.jsxs("span",{className:"qnum",children:[s+1," / ",i.length]})]}),r.jsxs("div",{className:"recap-body",children:[p&&r.jsx("p",{className:`q-text${so(o.question_text)}`,children:o.question_text}),f.length>0&&r.jsx("div",{className:`q-media-grid n${Math.min(f.length,4)}${f.length>1?" eq-row":""}${f.length>4?" wrap2":""}`,style:fu(o),children:f.map((m,x)=>r.jsx(no,{src:Ze(m)},x))})]},o.id),r.jsx("div",{className:"recap-dots","aria-hidden":"true",children:i.map((m,x)=>r.jsx("i",{className:x===s?"on":x<s?"done":""},x))}),d]})}function Yb(n,e){U.useEffect(()=>{if(!n)return;const i=n.questions.filter(c=>!c.hidden)[e+1];if(!i)return;const s=[...i.media.question??[],...i.media.answer??[],...i.media.voice?[i.media.voice]:[]],a=i.media.reverse?(i.media.question??[]).find(c=>/\.(mp3|wav|m4a|ogg)$/i.test(c)):void 0;a&&Uu(a,Xn(a));const o=[];for(const c of s){if(/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(c))continue;const l=Ze(c);if(/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(c)){const u=document.createElement(/\.(mp4|webm)$/i.test(c)?"video":"audio");u.preload="auto",u.src=l,o.push(u)}else{const u=new Image;u.src=l,o.push(u)}}return()=>{for(const c of o)try{c.src=""}catch{}}},[n,e])}function Kb(n,e){U.useEffect(()=>{if(!n)return;const t=[n.rounds[e],n.rounds[e+1]].filter(s=>!!s);if(t.length===0)return;const i=[...Op({id:n.id,rounds:t})];return Bp(i),()=>kp(i)},[n,e])}function Zb({pack:n,slide:e,packId:t,gameState:i}){var f,p;const s=n.rounds.filter(m=>!m.off_scoreboard).map(m=>({id:m.id,name:(m.title_lines??[]).join(" ")||"—",count:m.questions.filter(x=>!x.hidden).length})),a=Dn(i.game_id),o=Zf(n,a.length),c=Rt(n.theme),l=c&&(e.images??[]).length===1?[Ze(e.images[0])]:[],u=Jf(l),d=r.jsx("div",{className:"host-actions",children:r.jsx(Qb,{slides:((f=n.settings)==null?void 0:f.info_slides)??[],index:Jb(n,e),packId:t,paper:((p=n.settings)==null?void 0:p.play_mode)==="paper"})});if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(pm,{slide:e,rounds:s,stats:o,mediaUrl:Ze}),d]});if(c){const m=Vm({slide:e,rounds:s,stats:o,image:l.length?{src:l[0],...u.sizes[0]}:null});if(m)return r.jsxs(r.Fragment,{children:[l.length&&!u.ready?null:r.jsx(g0,{view:m}),d]})}return r.jsxs(r.Fragment,{children:[r.jsx(Qf,{slide:e,rounds:s,stats:o,mediaUrl:Ze}),d]})}function Jb(n,e){var t;return(((t=n.settings)==null?void 0:t.info_slides)??[]).findIndex(i=>i.id===e.id)}function Qb({slides:n,index:e,packId:t,paper:i}){var a;const s=((a=n[e])==null?void 0:a.show_at)==="finale";return r.jsxs(r.Fragment,{children:[e>0&&r.jsx("button",{className:"ghost",onClick:()=>void ul(e-1),children:"← Назад"}),e+1<n.length&&r.jsx("button",{className:"ghost",onClick:()=>void ul(e+1),children:"Дальше →"}),s?i?r.jsx("button",{onClick:()=>void Fp(),children:"К подсчёту →"}):r.jsx("button",{onClick:()=>void mr(t),children:"К итогам →"}):r.jsx("button",{onClick:()=>void Br("round_intro"),children:"К раунду →"})]})}function ew({pack:n,round:e,gameState:t}){var h;const{state:i,setState:s}=Jh(t.game_id,t.round_number),a=Dn(t.game_id),o=es(t.game_id,t.round_number,400),c=U.useMemo(()=>e.questions.map(_=>({id:_.id,hidden:_.hidden})),[e.questions]),l=e.settings;U.useEffect(()=>{var E;const _=l.bg_music??((E=n.settings)==null?void 0:E.bg_music);if(!_)return;let y=!1;const b=Zt();return b.src=Ze(_),b.loop=!0,b.volume=.6,b.play().then(()=>{if(y)try{b.pause(),b.src=""}catch{}}).catch(()=>{}),()=>{y=!0;try{b.pause(),b.src=""}catch{}}},[e.id,l.bg_music,(h=n.settings)==null?void 0:h.bg_music]);const u=U.useRef(!1),d=async _=>{if(!u.current){u.current=!0,s(_);try{await Qh(t.game_id,t.round_number,_),_.finished&&!(i!=null&&i.finished)&&(await ef(t.game_id,t.round_number,fl(cl(_),l.timeoutPenalty??10)),zp(e.id,Gp(i,_)).catch(y=>console.warn("банк блица: неотыгранные не вернулись —",y instanceof Error?y.message:y)))}finally{u.current=!1}}};U.useEffect(()=>{if(i||a.length<2)return;const _=setTimeout(()=>{const y=[...a].sort(()=>Math.random()-.5).map(b=>b.id);d(Sp(y,l.teamSeconds??60))},3e3);return()=>clearTimeout(_)},[i,a.length]),U.useEffect(()=>{if(!i||i.finished||i.current)return;const _=setTimeout(()=>{const y=Ep(c,i.used);if(!y)return void d(Qr(i));jp(y.id).catch(()=>{}),d(Tp(i,y.id,mt()))},ol);return()=>clearTimeout(_)},[i==null?void 0:i.current,i==null?void 0:i.turn,i==null?void 0:i.finished]);const f=i==null?void 0:i.current,p=f?e.questions.find(_=>_.id===f.questionId):void 0,m=i?Ap(i):void 0;U.useEffect(()=>{if(!i||!f||!p||!m)return;const _=o.find(b=>b.team_id===m&&b.question_ref===`q-${p.id}`);if(!(_!=null&&_.answer_text)||f.lastAnswer===_.answer_text)return;if(_.answer_text===Rp){d(ea(Us(i,mt()),mt()));return}const y=Wn(p.answer,_.answer_text)===!0;d(Cp(i,mt(),y?"ok":"no",_.answer_text))},[o,f==null?void 0:f.questionId,f==null?void 0:f.lastAnswer]);const x=(f==null?void 0:f.verdict)==="no"&&f.attempts+1>=Np;if(U.useEffect(()=>{if(!i||!(f!=null&&f.verdict))return;const y=Math.max(0,(x?Ip:ol)-(mt()-(f.pausedAt??mt()))),b=setTimeout(()=>{const E=mt(),S=Us(i,E),T=o.find(w=>w.team_id===m&&w.question_ref===`q-${f.questionId}`);T&&vu.patchAnswer(T.id,{is_correct:f.verdict==="ok"}).catch(()=>{}),d(f.verdict==="ok"?ta(S,E):na(S,E))},y);return()=>clearTimeout(b)},[f==null?void 0:f.verdict,f==null?void 0:f.lastAnswer]),n.theme==="theatre"||Rt(n.theme)){const _=n.theme==="theatre"?qf:Yf;return r.jsxs(r.Fragment,{children:[r.jsx(_,{state:i,teams:a,bank:c,teamSeconds:l.teamSeconds??60,penalty:l.timeoutPenalty??10,question:y=>{const b=e.questions.find(E=>E.id===y);return b?{text:b.question_text,answer:ui(b)}:void 0}}),r.jsx("div",{className:"host-actions",children:i!=null&&i.finished?r.jsx(Jt,{pack:n,gameState:t}):i&&r.jsxs(r.Fragment,{children:[(f==null?void 0:f.verdict)&&r.jsxs("button",{className:"ghost",onClick:()=>{const y=mt(),b=Us(i,y);d(f.verdict==="ok"?na(b,y):ta(b,y))},children:["Исправить на «",f.verdict==="ok"?"неверно":"верно","»"]}),f&&f.verdict!=="ok"&&r.jsx("button",{className:"ghost",onClick:()=>void d(ea(i,mt())),children:"Скип −1"}),r.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&d(Qr(i))},children:"Завершить раунд"})]})})]})}if(!i)return r.jsxs("div",{className:"host-screen grid-bg bz-screen",children:[r.jsx("div",{className:"host-topbar",children:r.jsx("span",{className:"mono-tag",children:"БЛИЦ"})}),r.jsx(nl,{teams:a,rolling:!0,book:n.theme==="ny_book"})]});if(i.finished){const _=fl(cl(i),l.timeoutPenalty??10);return r.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[r.jsx("div",{className:"mono-tag",children:"ИТОГИ БЛИЦА"}),r.jsxs("table",{className:"score-table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),r.jsx("th",{children:"Очки"}),r.jsx("th",{children:"Баллы"})]})}),r.jsx("tbody",{children:_.map(y=>{var b;return r.jsxs("tr",{children:[r.jsxs("td",{children:[y.place,y.shared?"=":""]}),r.jsx("td",{children:((b=a.find(E=>E.id===y.teamId))==null?void 0:b.name)??"—"}),r.jsx("td",{children:y.points}),r.jsx("td",{children:y.score})]},y.teamId)})})]}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:t})})]})}const M=i.current!=null||Object.values(i.correct).some(_=>_>0)||Object.values(i.missed).some(_=>_>0),g=!f&&i.lastReveal?(()=>{const _=e.questions.find(y=>y.id===i.lastReveal.questionId);if(_)return{questionText:_.question_text,answerText:ui(_),verdict:i.lastReveal.verdict}})():void 0;return r.jsxs(r.Fragment,{children:[r.jsx(Kf,{book:n.theme==="ny_book",teams:a,state:i,bank:c,questionText:p==null?void 0:p.question_text,verdict:f==null?void 0:f.verdict,reveal:g,answerText:Pp(f)?ui(p):void 0,dice:M?void 0:r.jsx(nl,{teams:a,rolling:!1,pickedId:i.order[0],book:n.theme==="ny_book"})}),r.jsxs("div",{className:"host-actions",children:[(f==null?void 0:f.verdict)&&r.jsxs("button",{className:"ghost",onClick:()=>{const _=mt(),y=Us(i,_);d(f.verdict==="ok"?na(y,_):ta(y,_))},children:["Исправить на «",f.verdict==="ok"?"неверно":"верно","»"]}),f&&f.verdict!=="ok"&&r.jsx("button",{className:"ghost",onClick:()=>void d(ea(i,mt())),children:"Скип −1"}),r.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&d(Qr(i))},children:"Завершить раунд"})]})]})}function qd(n,e,t,i){ux({path:e,src:Xn(e),isCancelled:t,onAudio:i,report:s=>{const a=s.state==="ok"?{qid:n.id,state:"ok"}:{qid:n.id,state:"failed",reason:s.reason};uu(null,o=>{const c=o.reverse;return s.state==="ok"&&!(c&&c.state==="failed")||c&&c.qid===a.qid&&c.state===a.state&&c.reason===a.reason?null:{...o,reverse:a}}).catch(()=>{})}})}function Yd({q:n,round:e,timerRunning:t,pack:i,startedAt:s,seconds:a,manual:o=!1,gameId:c,roundNumber:l}){const u=(n.media.question??[]).some(x=>/\.(mp3|mp4|webm|wav)$/i.test(x)),d=U.useRef(null),f=U.useRef(null),p=U.useRef(!1);U.useEffect(()=>{if(Wb(),o&&!u||t)return;let x=!1;const M=(n.media.question??[]).find(E=>/\.(mp3|wav|m4a|ogg)$/i.test(E));p.current=!1;const g=()=>{if(!x){if(p.current=!0,M&&n.media.reverse)qd(n,M,()=>x,E=>{f.current=E});else if(M){const E=Zt();E.src=Xn(M),f.current=E,E.play().catch(()=>{})}dl(c&&l!=null?{gameId:c,roundNumber:l,questionRef:`q-${n.id}`}:void 0)}};if(!n.media.voice){g();return}const h=n.media.voice,_=Zt();_.src=Xn(h),d.current=_;const y=Er(_,"озвучка вопроса");_.onended=g,_.onerror=()=>{il(_,h)||g()};const b=_.src.startsWith("blob:");return _.play().then(()=>{if(x)try{_.pause(),_.src=""}catch{}}).catch(E=>{sl(_,E,b)||g()}),()=>{var S;x=!0,y();const E=d.current;if(E){E.onended=null,E.onerror=null;try{E.pause(),E.src=""}catch{}}d.current=null,(S=f.current)==null||S.pause()}},[n.id,o]),U.useEffect(()=>{if(!o||!t||u)return;let x=!1;const M=(n.media.question??[]).find(_=>/\.(mp3|wav|m4a|ogg)$/i.test(_)),g=()=>{if(x||!M)return;if(n.media.reverse){qd(n,M,()=>x,y=>{f.current=y});return}const _=Zt();_.src=Xn(M),f.current=_,_.play().catch(()=>{})};let h=null;if(n.media.voice){const _=n.media.voice,y=Zt();y.src=Xn(_),d.current=y,h=Er(y,"озвучка вопроса"),y.onended=g,y.onerror=()=>{il(y,_)||g()};const b=y.src.startsWith("blob:");y.play().then(()=>{if(x)try{y.pause(),y.src=""}catch{}}).catch(E=>{sl(y,E,b)||g()})}else g();return()=>{var y;x=!0,h==null||h();const _=d.current;if(_){_.onended=null,_.onerror=null;try{_.pause(),_.src=""}catch{}}d.current=null,(y=f.current)==null||y.pause()}},[n.id,o,t]),U.useEffect(()=>{if(t||o)return;const x=setInterval(()=>{if(t)return;const M=d.current;M&&!M.paused&&!M.ended||dl(c&&l!=null?{gameId:c,roundNumber:l,questionRef:`q-${n.id}`}:void 0)},2e3);return()=>clearInterval(x)},[n.id,t,o]);const m=U.useRef(null);return U.useEffect(()=>{var h;const x=e.settings.bg_music??((h=i==null?void 0:i.settings)==null?void 0:h.bg_music);if(!t||!x||u)return;let M=!1;const g=Zt();return g.src=Ze(x),g.loop=!0,g.volume=.6,g.play().then(()=>{if(M)try{g.pause(),g.src=""}catch{}}).catch(()=>{}),m.current=g,()=>{M=!0,m.current=null;try{g.pause(),g.src=""}catch{}}},[t,n.id]),U.useEffect(()=>{const x=m.current;if(!x)return;let M;const g=(a??e.timer_seconds??60)*1e3,h=s?g-(mt()-new Date(s).getTime()):g,_=window.setTimeout(()=>{M=window.setInterval(()=>{x.volume=Math.max(0,x.volume-.1),x.volume<=.01&&(M&&clearInterval(M),x.pause())},80)},Math.max(0,h)+3e3);return()=>{clearTimeout(_),M&&clearInterval(M)}},[t,n.id,s,a,e.timer_seconds]),null}function tw({pack:n,round:e,gameState:t}){var p;const i=e.settings.answerTimeSeconds??60,s=((p=n.settings)==null?void 0:p.play_mode)==="paper",a=Dn(t.game_id),o=es(t.game_id,t.round_number),c=e.questions.filter(m=>!m.hidden).length;U.useEffect(()=>{var g;const m=e.settings.bg_music??((g=n.settings)==null?void 0:g.bg_music);if(!m)return;let x=!1;const M=Zt();return M.src=Ze(m),M.loop=!0,M.volume=.6,M.play().then(()=>{if(x)try{M.pause(),M.src=""}catch{}}).catch(()=>{}),()=>{x=!0;try{M.pause(),M.src=""}catch{}}},[e.id]);const l=r.jsxs("div",{className:"host-actions",children:[r.jsx("button",{className:"ghost dark",onClick:()=>void gi(e.questions.length-1,yt(t)).catch(ut),children:"← Назад"}),r.jsx("button",{onClick:()=>void Ts(0,!1,yt(t)).catch(ut),children:"К ответам →"})]});if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(mm,{num:Nt(n,t.round_number),startedAt:t.timer_started_at,seconds:i,entries:s?[]:a.map(m=>{const x=Qa(e.questions,o,m.id);return{name:m.name,text:x+" / "+c,ok:x>=c?!0:null}})}),l]});if(Rt(n.theme))return r.jsxs(r.Fragment,{children:[r.jsx(M0,{num:Nt(n,t.round_number),paper:s,startedAt:t.timer_started_at,seconds:i,teams:s?null:a.map(m=>{const x=Qa(e.questions,o,m.id);return{id:m.id,name:m.name,color:qn(m.color),got:x,total:c,done:x>=c}})}),l]});const u=n.theme==="ny_book",d=X0(s?0:a.length),f=u&&!s?{"--at-cols":d.cols,"--at-title":`calc(${d.title} * var(--u))`,"--at-timer":`calc(${d.timer} * var(--u))`,"--at-w":`calc(${d.width} * var(--u))`}:void 0;return r.jsxs("div",{className:`host-screen grid-bg${s?" paper-answer-time":""}`,style:f,"data-at-n":u&&!s?a.length:void 0,children:[!u&&r.jsxs("div",{className:"mono-tag",children:["РАУНД ",Nt(n,t.round_number)," :: ОЖИДАЮ ОТВЕТЫ"]}),r.jsx("div",{className:"answer-pulse",children:r.jsx(Rn,{theme:n.theme,lines:[s?"СДАВАЙТЕ БЛАНКИ":"ОТВЕЧАЙТЕ!"]})}),(!u||s)&&r.jsx("div",{className:"meta-line",children:s?"ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ":"КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ"}),r.jsx(vs,{startedAt:t.timer_started_at,seconds:i,theme:n.theme,variant:"ring"}),!s&&r.jsx("div",{className:"answer-time-teams",children:a.map(m=>{const x=Qa(e.questions,o,m.id),M=x>=c;return n.theme==="ny_book"?r.jsx("div",{className:"at-team bk-at",children:r.jsx(Qi,{name:m.name,ch:d.ch,color:m.color,icon:m.icon,score:`${x}/${c}`,state:M?"selected":x===0?"none":"normal"})},m.id):r.jsxs("div",{className:`at-team${M?" done":""}`,children:[r.jsx("span",{style:{color:m.color},children:m.name})," · ",x,"/",c]},m.id)})}),l]})}function nw({pack:n,round:e,q:t,gameState:i}){var I;const s=((I=n.settings)==null?void 0:I.play_mode)==="paper",a=es(i.game_id,i.round_number),o=i.reveal,c=Dn(i.game_id),[l,u]=U.useState([]);U.useEffect(()=>{qh.from("teams").select("id,name,color,icon").then(({data:P})=>u(P??[]))},[]);const d=a.filter(P=>P.question_ref===`q-${t.id}`),f=e.questions.length,p=i.question_index,m=U.useRef(Yp);m.current=Kp(m.current,`${i.game_id}:${i.round_number}:${p}`,o);const x=m.current.live,M=n.theme==="ny_book";U.useEffect(()=>{if(o)return;const P=yt(i),C=setTimeout(()=>{Xi(P).catch(ut)},3e3);return()=>clearTimeout(C)},[o,p]);const[g,h]=U.useState(!1);U.useEffect(()=>{if(h(!1),!o)return;const P=setTimeout(()=>h(!0),$d(t)+600);return()=>clearTimeout(P)},[o,t.id]),U.useEffect(()=>{!g||document.hidden||d.forEach(P=>{if(P.is_correct!=null)return;const C=Wn(t.answer,P.answer_text);C!==null&&vu.patchAnswer(P.id,{is_correct:C}).catch(()=>{})})},[g,p,d.length,d.map(P=>P.answer_text).join("|")]);const{answerImgs:_,questionImgs:y,revealImgs:b}=su(t.media),E=t.media.hidden?(t.media.question??[]).find(P=>/\.(mp4|webm)$/i.test(P)):void 0,S=(t.media.answer??[]).find(P=>/\.(mp3|wav|m4a|ogg)$/i.test(P)),T=r.jsxs("div",{className:"host-actions",children:[p>0&&r.jsx("button",{className:"ghost",onClick:()=>void Ts(p-1,!0,yt(i)).catch(ut),children:"← Назад"}),o?p<f-1?r.jsx("button",{onClick:()=>void Ts(p+1,!1,yt(i)).catch(ut),children:"Следующий вопрос →"}):r.jsx(Jt,{pack:n,gameState:i}):r.jsx("button",{onClick:()=>void Xi(yt(i)).catch(ut),children:"Показать ответ →"})]});if(n.theme==="theatre"&&(t.answer.mode==="order"||t.answer.mode==="match"||e.mechanic==="crossword"&&Ji(e)))return r.jsx(tp,{pack:n,round:e,q:t,step:p,answers:a,teams:c,allTeams:l,revealed:o,checked:g,paper:s,effects:o&&S?r.jsx(Vn,{src:Ze(S)}):null,video:o&&E?r.jsx(gs,{src:Ze(E)}):void 0,imgs:o?b:t.media.hidden?[]:y,actions:T},t.id);if(e.mechanic==="crossword"&&Rt(n.theme)&&Ji(e))return r.jsx(Y1,{pack:n,round:e,q:t,step:p,answers:a,teams:c,allTeams:l,revealed:o,checked:g,paper:s,effects:o&&S?r.jsx(Vn,{src:Ze(S)}):null,video:o&&E?r.jsx(gs,{src:Ze(E)}):void 0,imgs:o?b:t.media.hidden?[]:y,actions:T},t.id);if((n.theme==="theatre"||Rt(n.theme))&&e.mechanic==="sprint"){const P=n.theme==="theatre"?np:ip;return r.jsxs(r.Fragment,{children:[r.jsx(P,{title:e.title_lines.join(" "),count:f,step:p,q:{text:t.question_text,answer:ui(t)},shown:o,verdicts:g,answers:s?null:d.map(C=>{const D=c.find(O=>O.id===C.team_id)??l.find(O=>O.id===C.team_id);return{team:(D==null?void 0:D.name)??"—",color:qn(D==null?void 0:D.color),text:C.answer_text||"—",ok:g?C.is_correct??Wn(t.answer,C.answer_text):null}}),qImgs:t.media.hidden?[]:y.map(Ze),aImgs:b.map(Ze),note:t.answer_note||void 0,extra:o&&S?r.jsx(Vn,{src:Ze(S)}):null}),T]})}if(n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(Qt,{title:e.title_lines.join(" "),label:`Вопрос ${p+1} из ${f}`,children:r.jsx(ru,{q:t,shown:o,video:o&&E?r.jsx(gs,{src:Ze(E)}):null,entries:s||!o?[]:d.map(P=>{var C;return{name:((C=c.find(D=>D.id===P.team_id)??l.find(D=>D.id===P.team_id))==null?void 0:C.name)??"—",text:P.answer_text||"—",ok:g?P.is_correct??Wn(t.answer,P.answer_text):null}})})},t.id),o&&S&&r.jsx(Vn,{src:Ze(S)}),T]});if(Rt(n.theme)&&e.mechanic!=="crossword"&&e.mechanic!=="anagram"&&t.answer.mode!=="crossword_word"&&t.answer.mode!=="anagram")return r.jsx(Ob,{round:e,q:t,step:p,answers:a,teams:c,allTeams:l,revealed:o,checked:g,paper:s,revealMs:$d(t),answerText:ui(t),effects:o&&S?r.jsx(Vn,{src:Ze(S)}):null,video:o&&E?r.jsx(gs,{src:Ze(E)}):void 0,actions:T},t.id);if(!o&&e.mechanic!=="anagram"&&t.answer.mode!=="anagram")return r.jsx(iu,{pack:n,round:e,roundIdx:i.round_number,q:t,qIndex:p,qCount:f,timeLow:!1,reveal:!1,timerRunning:!1,timerStartedAt:null,quiet:!0,timerSlot:null,effectsSlot:null,actionsSlot:T});const w=r.jsxs(r.Fragment,{children:[E&&r.jsx(gs,{src:Ze(E)}),S&&r.jsx(Vn,{src:Ze(S)})]}),A=(t.answer.mode==="choice"||t.answer.mode==="order"||t.answer.mode==="match")&&sp(t.service,"answer",[],n.theme,rp(t))!==null;return ap(n.theme,e.mechanic,t,o,A)?r.jsx(op,{pack:n,round:e,q:t,step:p,total:f,roundIdx:i.round_number,paper:s,rows:d,teamOf:P=>c.find(C=>C.id===P)??l.find(C=>C.id===P),checked:g,revealLive:x,shownOf:P=>P.is_correct??Wn(t.answer,P.answer_text),actions:T,extra:S?r.jsx(Vn,{src:Ze(S)}):null}):r.jsxs("div",{className:`host-screen grid-bg${s?" paper-answers":""}`,style:{justifyContent:"flex-start"},children:[r.jsxs("div",{className:"host-topbar",children:[r.jsxs("span",{className:"mono-tag",children:["РАУНД ",Nt(n,i.round_number)," :: ОТВЕТЫ"]}),r.jsxs("span",{className:"qnum",children:["ВОПРОС ",r.jsx("b",{children:p+1})," / ",f]})]}),r.jsxs("div",{className:`answers-layout${o?" revealed":""}`,style:{marginTop:60},children:[r.jsxs("div",{className:`answers-main${o?" revealed":""}`,style:{flex:1.4,minHeight:0},children:[!o&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:`q-text${so(t.question_text)}`,children:t.question_text}),y.length>0&&!t.media.hidden&&r.jsx("div",{className:`q-media-grid n${Math.min(y.length,4)}${y.length>1?" eq-row":""}${y.length>4?" wrap2":""}`,style:fu(t),children:y.map((P,C)=>r.jsx(no,{src:Ze(P)},C))})]}),o&&t.answer.mode!=="match"&&t.question_text.trim()&&r.jsx("p",{className:`q-recall${so(t.question_text)}`,children:t.question_text}),o&&r.jsxs("div",{className:`answer-block reveal-in${x?" bk-live":""}${M&&(t.answer_note??"").length<=160?" bk-shortnote":""}`,children:[e.mechanic==="rebus"?r.jsxs(r.Fragment,{children:[r.jsx(rl,{book:M,answer:ui(t),between:w}),r.jsx(cp,{paths:y,words:[t.service.word1,t.service.word2]})]}):lp(t)?r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"answer-label",children:"ПРАВИЛЬНЫЙ ОТВЕТ"}),w,dp(t,{theme:n.theme})]}):r.jsxs(r.Fragment,{children:[r.jsx(rl,{book:M,answer:ui(t),between:w}),b.length>0&&r.jsx("div",{className:`q-media-grid answer-media n${Math.min(b.length,4)}${b.length>1?" eq-row":""}${b.length>4?" wrap2":""}${_.length?" is-own":" is-recall"}`,children:b.map((P,C)=>r.jsx(no,{src:Ze(P)},C))})]}),g&&t.answer_note&&(M?r.jsx(up,{text:t.answer_note,className:al(t.answer_note).trim()}):r.jsx("div",{className:`answer-note${al(t.answer_note)}`,children:t.answer_note}))]})]}),!s&&r.jsxs("div",{className:"team-answers","data-n":d.length,children:[r.jsx("div",{className:"mono-tag",children:o?"ОТВЕТЫ КОМАНД":`ОТВЕТИЛИ: ${d.length}`}),d.length===0&&r.jsx("div",{style:{color:"var(--dim)"},children:"нет ответов"}),d.map(P=>{var O,j;const C=c.find(q=>q.id===P.team_id)??l.find(q=>q.id===P.team_id),D=g?P.is_correct??Wn(t.answer,P.answer_text):null;return n.theme==="ny_book"?r.jsxs("div",{className:"team-answer bk-ta",children:[r.jsx(Qi,{name:(C==null?void 0:C.name)??"—",ch:hp(d.length),color:C==null?void 0:C.color,icon:C==null?void 0:C.icon}),r.jsxs("span",{className:"text",children:[o?P.answer_text||"—":"• • •",P.stake!=null&&P.stake!==0&&r.jsxs("span",{style:{color:"var(--accent)",fontSize:".7em"},children:[" · ",P.stake]})]}),r.jsx("span",{className:`bk-ball is-${(O=P.answer_text)!=null&&O.trim()?D===!0?"ok":D===!1?"no":"wait":"none"}`,"aria-hidden":"true",children:r.jsx("i",{children:(j=P.answer_text)!=null&&j.trim()?D===!0?"✓":D===!1?"✗":"":""})})]},P.id):r.jsxs("div",{className:"team-answer",style:{borderLeft:`5px solid ${D===!0?"var(--ok)":D===!1?"var(--danger)":"var(--dim)"}`},children:[r.jsx("span",{className:"name",style:{color:C==null?void 0:C.color},children:(C==null?void 0:C.name)??"—"}),r.jsxs("span",{className:"text",children:[o?P.answer_text||"—":"• • •",P.stake!=null&&P.stake!==0&&r.jsxs("span",{style:{color:"var(--accent)",fontSize:".7em"},children:[" · ",P.stake]})]}),D!=null&&r.jsx("span",{className:"mark",style:{color:D?"var(--ok)":"var(--danger)"},children:D?"✓":"✗"})]},P.id)})]})]}),T]})}function Kd({enabled:n,startedAt:e,seconds:t,from:i}){const s=U.useRef(i);return s.current=i,U.useEffect(()=>{if(!n||!e)return;const a=new Date(e).getTime()+t*1e3-mt(),o=s.current,c=setTimeout(()=>{Xi(o).catch(ut)},Math.max(0,a));return()=>clearTimeout(c)},[n,e,t]),null}function Zd({round:n,gameState:e,isLast:t}){const i=n.settings.autoAdvanceSec??0;return U.useEffect(()=>{if(!i||!e.timer_started_at||t)return;const a=new Date(e.timer_started_at).getTime()+(n.timer_seconds+i)*1e3,o=Math.max(500,a-mt()),c=yt(e),l=setTimeout(()=>{gi(e.question_index+1,c).catch(ut)},o);return()=>clearTimeout(l)},[e.timer_started_at,e.question_index,i]),null}function iw({pack:n,gameState:e}){var g;const t=Dn(e.game_id),i=es(e.game_id),s=pu(n,t,i),a=mu(n,t,i),o=n.rounds.filter(h=>!h.off_scoreboard),c=eo(t,s,i,a),l=c.map(h=>h.team),[u,d]=U.useState(0);U.useEffect(()=>{if(d(0),l.length===0)return;const h=setInterval(()=>d(_=>_>=l.length?_:_+1),2200);return()=>clearInterval(h)},[l.length,e.round_number]);const f=U.useRef(null),p=an([l.length,o.length],{shrinkBefore:f}),m=U.useMemo(()=>{const h=new Map(t.map(y=>{const b=s.get(y.id)??0,E=(a.get(y.id)??[])[e.round_number]??0;return[y.id,b-E]})),_=new Map(t.map(y=>[y.id,(a.get(y.id)??[]).slice(0,e.round_number)]));return eo(t,h,i,_).map(y=>y.team)},[t,s,a,i,e.round_number]),x=U.useRef(new Map),M=U.useRef(null);if(U.useLayoutEffect(()=>{if(n.theme!=="classic"&&n.theme!=="potter"||l.length===0||u<l.length||M.current===e.round_number||(M.current=e.round_number,!(typeof document<"u"&&document.documentElement.classList.contains("fx-force-motion"))&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const _=new Map(m.map((b,E)=>[b.id,E]));l.forEach((b,E)=>{const S=x.current.get(b.id);if(!S)return;const w=(_.get(b.id)??E)-E;if(w===0)return;const A=S.getBoundingClientRect().height;S.style.transition="none",S.style.transform=`translateY(${w*A}px)`,S.classList.add("sb-flip"),S.offsetHeight,requestAnimationFrame(()=>{S.style.transition="",S.style.transform=""})});const y=setTimeout(()=>{x.current.forEach(b=>b.classList.remove("sb-flip"))},900);return()=>clearTimeout(y)},[u,l,m,n.theme,e.round_number]),n.theme==="theatre")return r.jsxs(r.Fragment,{children:[r.jsx(uc,{rows:c,scores:a,pack:n,round:e.round_number,revealed:u}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:e})})]});if(Rt(n.theme)){const h=o.map(S=>n.rounds.indexOf(S)),_=Wm(h,e.round_number,c.map(S=>h.map(T=>(a.get(S.team.id)??[])[T]??0))),y=h.slice(0,_),b=h.some(S=>S<e.round_number),E={kind:"regular",title:"Табло",sub:`после раунда ${_} из ${o.length}`,flip:!1,cols:y.map(S=>Nt(n,S)),rows:mc(c,a,y,qn,b?{order:m.map(S=>S.id)}:void 0)};return r.jsxs(r.Fragment,{children:[r.jsx(xc,{view:E,reveal:u,flipKey:b?String(e.round_number):null}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:e})})]})}if(n.theme==="ny_book"){const h=!((g=n.rounds[e.round_number])!=null&&g.off_scoreboard);return r.jsx(U0,{rows:c,revealed:u,total:_=>s.get(_.team.id)??0,delta:_=>h?(a.get(_.team.id)??[])[e.round_number]??0:null,actions:r.jsx(Jt,{pack:n,gameState:e})})}return r.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[r.jsx("div",{className:"mono-tag",children:"ПОЛОЖЕНИЕ КОМАНД"}),r.jsx("h2",{className:"sb-title",ref:f,children:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),r.jsx("div",{className:"sb-table-wrap",children:r.jsxs("table",{ref:p,className:`score-table${Uc(l.length)}`,children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),o.map((h,_)=>r.jsxs("th",{children:["Р",_+1]},h.id)),r.jsx("th",{children:"Σ"})]})}),r.jsx("tbody",{children:l.map((h,_)=>{const y=c.find(S=>S.team.id===h.id),b=(y==null?void 0:y.place)??1,E=_>=l.length-u;return r.jsxs("tr",{ref:S=>{S?x.current.set(h.id,S):x.current.delete(h.id)},className:`sb-row${E?" is-in":" is-veiled"}${b===1?" leader":""}`,children:[r.jsxs("td",{children:[b<=3?r.jsx("span",{className:"sb-medal",children:r.jsx(oo,{theme:n.theme,place:b})}):b,(y==null?void 0:y.shared)&&r.jsx("span",{className:"sb-eq",children:"="})]}),r.jsx("td",{style:{color:h.color,fontFamily:"var(--font-display)"},children:n.theme==="ny_book"?r.jsx(Qi,{em:!0,ch:1.9,name:h.name,color:h.color,icon:h.icon}):r.jsx("span",{className:"sb-name",children:h.name})}),o.map(S=>{const T=a.get(h.id)??[];return r.jsx("td",{children:T[n.rounds.indexOf(S)]??0},S.id)}),r.jsx("td",{className:"total",children:s.get(h.id)??0})]},h.id)})})]})}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:e})})]})}function sw({pack:n,round:e,gameState:t}){const i=e.settings.break_after_minutes??10,[s,a]=U.useState(i*60);U.useEffect(()=>{const l=t.timer_started_at?new Date(t.timer_started_at).getTime():mt(),u=()=>a(Math.max(0,Math.round(i*60-(mt()-l)/1e3)));u();const d=setInterval(u,500);return()=>clearInterval(d)},[t.timer_started_at,i]);const o=String(Math.floor(s/60)).padStart(2,"0"),c=String(s%60).padStart(2,"0");return n.theme==="theatre"?r.jsxs(r.Fragment,{children:[r.jsx(Su,{seconds:s,total:i*60}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:t})})]}):Rt(n.theme)?r.jsxs(r.Fragment,{children:[r.jsx(zi,{view:{state:"break",clock:Nu(s),sub:"Антракт · скоро продолжим"},step:"break"}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:t})})]}):r.jsxs("div",{className:"host-screen grid-bg break-screen",children:[n.theme!=="potter"&&r.jsx("div",{className:"mono-tag accent",children:"АНТРАКТ"}),r.jsx(Rn,{theme:n.theme,lines:["ПЕРЕРЫВ"]}),r.jsx(Ur,{theme:n.theme}),n.theme==="potter"&&r.jsx(au,{left:s,seconds:i*60,low:s<=30}),r.jsxs("div",{className:"break-timer",children:[o,":",c]}),r.jsx("div",{className:"host-actions",children:r.jsx(Jt,{pack:n,gameState:t})})]})}function rw({pack:n,gameState:e}){var l,u;const[i,s]=U.useState(300);U.useEffect(()=>{const d=e.timer_started_at?new Date(e.timer_started_at).getTime():mt(),f=()=>s(Math.max(0,Math.round(5*60-(mt()-d)/1e3)));f();const p=setInterval(f,500);return()=>clearInterval(p)},[e.timer_started_at]),U.useEffect(()=>{var p,m;const d=((p=n.settings)==null?void 0:p.finale_music)??((m=n.settings)==null?void 0:m.bg_music);if(!d||document.hidden)return;const f=Zt();return f.src=Ze(d),f.loop=!0,f.volume=.55,f.play().catch(()=>{}),()=>{try{f.pause(),f.src=""}catch{}}},[(l=n.settings)==null?void 0:l.finale_music,(u=n.settings)==null?void 0:u.bg_music]);const a=Dn(Rt(n.theme)?e.game_id:null),o=String(Math.floor(i/60)).padStart(2,"0"),c=String(i%60).padStart(2,"0");return n.theme==="theatre"?r.jsxs(r.Fragment,{children:[r.jsx(Su,{counting:!0,seconds:i,total:5*60}),r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>void mr(e.pack_id,!0),children:"К итогам →"})})]}):Rt(n.theme)?r.jsxs(r.Fragment,{children:[r.jsx(zi,{view:{state:"antic",hues:a.map(d=>Cn(d.color)),title:"Подводим итоги",sub:"Скоро объявим победителей",clock:Nu(i)},step:`antic-${a.length>0}`}),r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>void mr(e.pack_id,!0),children:"К итогам →"})})]}):r.jsxs("div",{className:"host-screen grid-bg break-screen counting-screen",children:[r.jsx("div",{className:"mono-tag accent",children:"ПОДВОДИМ ИТОГИ"}),r.jsx(Rn,{theme:n.theme,lines:["СЧИТАЕМ","БАЛЛЫ"]}),r.jsx(Ur,{theme:n.theme}),n.theme==="potter"&&r.jsx(au,{left:i,seconds:5*60,low:i<=30}),r.jsxs("div",{className:"break-timer",children:[o,":",c]}),r.jsx("div",{className:"counting-sub",children:"Скоро объявим победителей"}),r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>void mr(e.pack_id,!0),children:"К итогам →"})})]})}function aw({pack:n,gameId:e,gameState:t}){var fe,Pe,Re,Ye,Ge,Ke,$e,Ve,ot,ht;const i=Dn(e),s=es(e),a=pu(n,i,s),o=mu(n,i,s),c=eo(i,a,s,o),l=uf(t),u=l==="bar",d=l==="secret",{game_id:f,round_number:p}=t,m=((fe=Yr(t))==null?void 0:fe.epoch)??0,x=t.question_index??0,[M,g]=U.useState(!((Pe=n.settings)!=null&&Pe.show_final_cinematic));U.useEffect(()=>{var je,ae;const ve=((je=n.settings)==null?void 0:je.finale_music)??((ae=n.settings)==null?void 0:ae.bg_music);if(!ve||document.hidden||!M)return;const xe=Zt();return xe.src=Ze(ve),xe.loop=!0,xe.volume=.55,xe.play().catch(()=>{}),()=>{try{xe.pause(),xe.src=""}catch{}}},[(Re=n.settings)==null?void 0:Re.finale_music,(Ye=n.settings)==null?void 0:Ye.bg_music,M]);const h=U.useRef(null),_=an([c.length],{shrinkBefore:h,minScale:.3}),y=n.rounds.map((ve,xe)=>({r:ve,i:xe})).filter(ve=>!ve.r.off_scoreboard),b=y.map(({r:ve,i:xe})=>{var N;let je=null,ae=-1/0;for(const ee of i){const Y=((N=o.get(ee.id))==null?void 0:N[xe])??0;Y>ae&&(ae=Y,je=ee)}return{round:ve,idx:xe,team:je,score:ae}}),E=3e3,S=1e4,T=b.length,w=()=>void Kr(Jc(t),x+1).catch(ut);U.useEffect(()=>{if(!hf({bookFin:d,bar:u,step:x,winnerStep:T,cinematicDone:M}))return;const ve=x===T?S:E,xe={game_id:f,round_number:p,phase:"finale",question_index:x,finaleEpoch:m};let je=!1;const ae=setTimeout(()=>void Zc(xe,x+1,()=>je).catch(ut),ve);return()=>{je=!0,clearTimeout(ae)}},[d,u,x,T,M,f,p,m]);const[A,I]=U.useState(0);U.useEffect(()=>{if(I(0),d||c.length===0)return;let ve=!1,xe=0,je;const ae=()=>{ve||(xe+=1,I(xe),!(xe>=c.length)&&(je=setTimeout(ae,Math.max(320,900-90*xe))))};return je=setTimeout(ae,Math.max(320,900-90*xe)),()=>{ve=!0,clearTimeout(je)}},[c.length,x,u,d]);const P=d?ff(n,i,s):null,C=P?pf(P):"",D=U.useMemo(()=>P,[C]),O=D?mf(D,x):0,j=!!((Ge=Yr(t))!=null&&Ge.auto),q=((Ke=Yr(t))==null?void 0:Ke.gapSec)??15,$=lu(),[te,oe]=U.useState(null),pe=U.useCallback(ve=>oe({step:ve,sig:C,at:mt()}),[C]);U.useEffect(()=>{oe(null)},[O,C]),U.useEffect(()=>{var Y,R;if(!D||!te||te.step!==O||te.sig!==C||!M)return;const ve=xf(D,O,j);if(ve.kind!=="auto")return;const xe=((Y=D.steps[O])==null?void 0:Y.kind)==="race"&&((R=D.steps[O+1])==null?void 0:R.kind)==="veil"?ve.delayMs:q*1e3,je=Math.max(te.at,mt());let ae,N=!1;const ee=()=>{const v=vf(je,xe,mt());if(v>0){ae=setTimeout(ee,Math.min(v,1e3));return}Zc({game_id:f,round_number:p,question_index:x,phase:"finale",finaleEpoch:m},O+1,()=>N).catch(ut)};return ae=setTimeout(ee,Math.min(xe,1e3)),()=>{N=!0,clearTimeout(ae)}},[D,C,te,O,x,j,q,M,f,p,m]);const ge=U.useRef(0),ye=Rt(n.theme);if(!M)return n.theme==="theatre"?r.jsx(hm,{onDone:()=>g(!0)}):ye?r.jsx(v0,{hues:i.map(ve=>Cn(ve.color)),onDone:()=>g(!0)}):r.jsx(B1,{onDone:()=>g(!0)});if(D){const ve=Jc(t),xe=D.steps.length-1,je=gf(D,O),ae=_f(D,O,(te==null?void 0:te.step)===O&&te.sig===C),N=r.jsxs(r.Fragment,{children:[O<xe&&r.jsx("button",{className:"ghost",onClick:()=>{confirm("Пропустить анимацию и сразу показать итоговую таблицу?")&&Kr({...ve,question_index:void 0},xe).catch(ut)},children:"⏭ Закончить сразу"}),je&&r.jsx("button",{onClick:()=>{if(ae&&Date.now()-ge.current>6e3){ge.current=Date.now(),$.show("Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.");return}Kr(ve,O+1).catch(ut)},children:je}),O>=xe&&r.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ji()},children:"⟲ Новая игра"}),r.jsx(du,{text:$.text})]});return n.theme!=="ny_book"?r.jsx(ow,{pack:n,plan:D,step:O,onDone:pe,teams:i,actions:N}):r.jsx(H0,{plan:D,step:O,onDone:pe,actions:N,teams:i.map(ee=>({id:ee.id,name:ee.name,color:ee.color,icon:ee.icon}))})}if(n.theme==="theatre"){const ve=u?new Set(c.filter(xe=>xe.place<=3).map(xe=>xe.place)).size:T+1;return r.jsxs(r.Fragment,{children:[r.jsx(um,{pack:n,rows:c,scores:o,bar:u,step:x,revealed:A,winners:b}),r.jsx("div",{className:"host-actions",children:x<ve?r.jsx("button",{onClick:w,children:"Дальше →"}):r.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ji()},children:"⟲ Новая игра"})})]})}if(ye){const ve=r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ji()},children:"⟲ Новая игра"})}),xe=y.map(ee=>ee.i),je={kind:"final",title:"Итоги игры",sub:"разбивка по раундам",flip:!1,cols:xe.map(ee=>Nt(n,ee)),rows:mc(c,o,xe,qn)},ae=r.jsxs(r.Fragment,{children:[r.jsx(xc,{view:je,reveal:A,flipKey:null}),ve]}),N=w;if(u){const ee=[...new Set(c.map(v=>v.place))].filter(v=>v<=3).sort((v,F)=>F-v);if(x>=ee.length)return ae;const Y=new Set(ee.slice(0,x+1)),R=$m(c,qn,Cn).filter(v=>Y.has(v.place));return r.jsx(zi,{view:{state:"medals",slots:R},step:`medals-${x}`,only:ee[x]-1,onClick:N})}if(x<T){const ee=b.map(Y=>({n:Nt(n,Y.idx),name:Y.round.title_lines.join(" ").replace(/\s+/g," ").trim(),team:Y.team?{name:Y.team.name,color:qn(Y.team.color)}:null,pts:Y.team?Y.score:0}));return r.jsx(zi,{view:{state:"retro",cards:ee,shown:x+1},step:`retro-${x}`,only:x,onClick:N})}if(x===T){const ee=c.filter(Y=>Y.place===1);return r.jsx(zi,{view:{state:"winner",names:ee.map(Y=>({name:Y.team.name,color:qn(Y.team.color)})),sum:(($e=ee[0])==null?void 0:$e.total)??0,hues:i.map(Y=>Cn(Y.color))},step:"winner",onClick:N})}return ae}const Ue=["#ffd700","#ff2fa0","#00e5ff","#b6ff3c","#ff8c42"],be=r.jsx(r.Fragment,{children:Array.from({length:5},(ve,xe)=>r.jsxs("div",{className:"fw-burst",style:{left:`${12+xe*19}%`,top:`${18+xe%3*14}%`},children:[r.jsx("span",{className:"fw-flash",style:{background:`radial-gradient(circle, ${Ue[xe%Ue.length]}55, transparent 70%)`,"--dur":`${2.2+xe*.3}s`,"--delay":`${xe*.45}s`}}),Array.from({length:10},(je,ae)=>r.jsx("span",{className:"fw-spark",style:{background:Ue[(xe+ae)%Ue.length],"--a":`${ae*36}deg`,"--dur":`${2.2+xe*.3}s`,"--delay":`${xe*.45}s`}},ae))]},xe))}),ke=n.theme==="ny_book",re=ke?` bk-fin bk-fin-v${Zp()}`:"",V=ke?[...Jp]:["РЕЗУЛЬТАТЫ"],ie=r.jsxs("div",{className:"fin-breakdown",children:[r.jsx("div",{className:"mono-tag",children:"РАЗБИВКА ПО РАУНДАМ"}),r.jsx("div",{className:"fin-table-wrap",children:r.jsxs("table",{ref:_,className:`fin-table${Uc(c.length)}`,style:{"--half":Math.ceil(c.length/2)},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),n.rounds.map((ve,xe)=>!ve.off_scoreboard&&r.jsxs("th",{children:["Р",Nt(n,xe),ke&&r.jsx("small",{className:"fin-rname",children:ve.title_lines.join(" ").replace(/\s+/g," ").trim()})]},ve.id)),r.jsx("th",{children:ke?"Итого":"Σ"})]})}),r.jsx("tbody",{children:c.map(({team:ve,place:xe,shared:je},ae)=>{const N=ae>=c.length-A;return r.jsxs("tr",{style:{"--tc":ve.color},className:`fin-row${xe<=3?" top3":""}${xe===1?" fin-first":""}${N?" is-in":" is-veiled"}`,children:[r.jsxs("td",{className:"fin-pos",children:[xe<=3&&r.jsx(gc,{place:xe}),xe,je&&r.jsx("span",{className:"sb-eq",children:"="})]}),r.jsx("td",{style:{color:ve.color},children:n.theme==="ny_book"?r.jsx(Qi,{em:!0,ch:1.9,name:ve.name,color:ve.color,icon:ve.icon}):r.jsx("span",{className:"sb-name",children:ve.name})}),n.rounds.map((ee,Y)=>{var R;return!ee.off_scoreboard&&r.jsx("td",{children:((R=o.get(ve.id))==null?void 0:R[Y])??0},ee.id)}),r.jsx("td",{children:r.jsx("b",{children:a.get(ve.id)??0})})]},ve.id)})})]})})]});if(u){const ve=[...new Set(c.map(ae=>ae.place))].filter(ae=>ae<=3).sort((ae,N)=>N-ae);if(x>=ve.length)return r.jsxs("div",{className:`host-screen grid-bg fin-screen${re}`,children:[be,r.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),r.jsx(Rn,{ref:h,theme:n.theme,lines:V}),ie,r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ji()},children:"⟲ Новая игра"})})]});const xe=ve[x],je=c.filter(ae=>ae.place===xe);return r.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:w,children:[xe===1&&be,r.jsx("div",{className:"mono-tag",children:"НАГРАЖДЕНИЕ"}),r.jsxs("div",{className:`fin-award p${xe}`,children:[r.jsxs("div",{className:"fin-award-place",children:[xe," МЕСТО"]}),r.jsx("div",{className:"fin-award-medal",children:r.jsx(oo,{theme:n.theme,place:xe})}),je.length>0?je.map(ae=>ke?r.jsxs("div",{className:"fin-award-name bk-aw",children:[ae.team.icon&&r.jsx(mi,{className:"bk-aw-mark",icon:ae.team.icon,color:ae.team.color}),ae.team.name]},ae.team.id):r.jsx("div",{className:"fin-award-name",style:{color:ae.team.color},children:ae.team.name},ae.team.id)):r.jsx("div",{className:"fin-award-name",children:"—"})]})]})}if(x<T){const ve=b[x];return r.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:w,children:[r.jsx("div",{className:"mono-tag",children:"ВСПОМИНАЕМ ИГРУ"}),r.jsxs("div",{className:"fin-slide",children:[r.jsxs("div",{className:"fin-slide-round",children:["Раунд ",Nt(n,ve.idx)," · ",ve.round.title_lines.join(" ")]}),r.jsx("div",{className:"fin-slide-label",children:"лучший результат"}),ke&&ve.team?r.jsxs("div",{className:"fin-slide-team bk-aw",children:[ve.team.icon&&r.jsx(mi,{className:"bk-aw-mark",icon:ve.team.icon,color:ve.team.color}),ve.team.name]}):r.jsx("div",{className:"fin-slide-team",style:{color:(Ve=ve.team)==null?void 0:Ve.color},children:((ot=ve.team)==null?void 0:ot.name)??"—"})]}),r.jsx("div",{className:"fin-progress",children:r.jsx("i",{style:{animationDuration:"3s"}})},x),r.jsx("div",{className:"fin-dots",children:b.map((xe,je)=>r.jsx("span",{className:je===x?"on":""},je))})]})}if(x===T){const ve=c.filter(xe=>xe.place===1);return r.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:w,children:[be,r.jsx("div",{className:"mono-tag",children:ve.length>1?"ПОБЕДИТЕЛИ ИГРЫ":"ПОБЕДИТЕЛЬ ИГРЫ"}),r.jsxs("div",{className:"fin-award p1",children:[r.jsx("div",{className:"fin-award-medal",children:r.jsx(oo,{theme:n.theme,place:1})}),ve.length>0?ve.map(xe=>ke?r.jsxs("div",{className:"fin-award-name bk-aw",children:[xe.team.icon&&r.jsx(mi,{className:"bk-aw-mark",icon:xe.team.icon,color:xe.team.color}),xe.team.name]},xe.team.id):r.jsx("div",{className:"fin-award-name",style:{color:xe.team.color},children:xe.team.name},xe.team.id)):r.jsx("div",{className:"fin-award-name",children:"—"}),r.jsx("div",{className:"fin-award-score",children:((ht=ve[0])==null?void 0:ht.total)??0})]}),r.jsx("div",{className:"fin-progress",children:r.jsx("i",{style:{animationDuration:"10s"}})},"w")]})}return r.jsxs("div",{className:`host-screen grid-bg fin-screen${re}`,children:[be,r.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),r.jsx(Rn,{ref:ke?h:void 0,theme:n.theme,lines:V}),ie,r.jsx("div",{className:"host-actions",children:r.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ji()},children:"⟲ Новая игра"})})]})}function ow({pack:n,teams:e,plan:t,step:i,onDone:s,actions:a}){var g,h;const o=Du(t,i,s),c=an([t,o],{minScale:.3}),l=(h=(g=Object.values(o.rows).find(_=>{var y;return!_.drum&&((y=_.delta)==null?void 0:y.sub)}))==null?void 0:g.delta)==null?void 0:h.sub,u=o.label||(o.flash?t.finalOrder.filter(_=>t.place.get(_)===1).length>1?"Победители игры":"Победитель игры":l?`Тайный победитель · ${l}`:"Тайный победитель"),d=_=>Math.round(_*100)/100,f=new Map(e.map(_=>[_.id,_])),p=o.table?t.finalOrder:[...t.teamIds].sort((_,y)=>o.rows[_].slot-o.rows[y].slot),m=p.flatMap(_=>{var T;const y=f.get(_);if(!y)return[];const b=o.rows[_],E=o.table?t.place.get(_):b.rank,S=o.table?t.total.get(_):b.score;return[{team:y,place:E??0,total:d(S??0),shared:o.table&&p.some(w=>w!==_&&t.place.get(w)===E),delta:b.drum?"…":((T=b.delta)==null?void 0:T.text)??"",hidden:S==null}]}),x=new Map((o.table?t.table.rows:[]).map(_=>[_.id,t.scoredIdx.reduce((y,b,E)=>(y[b]=d(_.parts[E]),y),[])])),M=r.jsx("div",{className:"host-actions",children:a});if(n.theme==="theatre")return o.table?r.jsxs(r.Fragment,{children:[r.jsx(uc,{rows:m,scores:x,pack:n,revealed:m.length}),M]}):r.jsxs(r.Fragment,{children:[r.jsx(Qt,{title:"Финал игры",label:u,children:r.jsx("section",{className:"th-fin-scene th-fin-board",children:r.jsxs("table",{ref:c,className:"th-fin-table",style:{"--th-fin-rows":Math.max(5,m.length)},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{className:"th-fin-place",children:"Место"}),r.jsx("th",{className:"th-fin-name",children:"Команда"}),r.jsx("th",{children:"Баллы"}),r.jsx("th",{children:"Итого"})]})}),r.jsx("tbody",{children:m.map(_=>r.jsxs("tr",{className:"th-fin-line","data-place":_.place,children:[r.jsx("td",{className:"th-fin-place",children:_.place||"·"}),r.jsx("td",{className:"th-fin-name",children:_.team.name}),r.jsx("td",{children:_.delta}),r.jsx("td",{children:_.hidden?"?":_.total})]},_.team.id))})]})})}),M]});if(Rt(n.theme)){const _=o.table?t.scoredIdx:[],y=mc(m,x,_,qn);return r.jsxs(r.Fragment,{children:[r.jsx(xc,{reveal:y.length,flipKey:null,view:{kind:"final",title:"Финал игры",sub:u,flip:!1,cols:_.map(b=>Nt(n,b)),rows:y.map((b,E)=>({...b,secret:o.table?void 0:{hidden:m[E].hidden,delta:m[E].delta}}))}}),M]})}return r.jsxs("div",{className:"host-screen grid-bg fin-screen",children:[r.jsx("div",{className:"mono-tag",children:u}),r.jsx("div",{className:"fin-breakdown",children:r.jsx("div",{className:"fin-table-wrap",children:r.jsxs("table",{ref:c,className:`fin-table${Uc(m.length)}`,style:{"--half":Math.ceil(m.length/2)},children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{}),r.jsx("th",{children:"Команда"}),o.table?t.table.cols.map(_=>r.jsxs("th",{children:["Р",_.num]},_.idx)):r.jsx("th",{children:"Баллы"}),r.jsx("th",{children:"Σ"})]})}),r.jsx("tbody",{children:m.map(_=>r.jsxs("tr",{className:`fin-row is-in${_.place===1?" fin-first":""}`,style:{"--tc":_.team.color},children:[r.jsx("td",{className:"fin-pos",children:_.place||"·"}),r.jsx("td",{className:"sb-name",children:_.team.name}),o.table?t.scoredIdx.map(y=>{var b;return r.jsx("td",{children:(b=x.get(_.team.id))==null?void 0:b[y]},y)}):r.jsx("td",{children:_.delta}),r.jsx("td",{children:r.jsx("b",{children:_.hidden?"?":_.total})})]},_.team.id))})]})})}),M]})}export{ww as HostScreen,Wb as stopAllMedia};
