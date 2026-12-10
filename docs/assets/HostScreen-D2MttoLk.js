const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MazeRound-B7tbMNqh.js","assets/index-d4iAJvf8.js","assets/vendor-BbIxR9j-.js","assets/index-CxGr_cHq.css","assets/AnswerScreen-Dkn7vkP_.js","assets/Hint-Dx36n30t.js","assets/index-zSO0Awh4.js","assets/localPin-DkJiSnQz.js","assets/pollLoop-BPx8gArJ.js","assets/jeopardyActions-CmKEIFn2.js","assets/MelStar-CSthPAFD.js","assets/shell-CGXiDmCZ.js","assets/shell-C4EZmTMT.css","assets/useMazeAutoJudge-BavslEho.js","assets/startScores-C9gUqJVI.js","assets/duelView-BamO-xFd.js","assets/mazeView-DtMnEeSB.js","assets/DuelRound-BwZNCBje.js","assets/useEnsureDuelSeed-DgSA6C7u.js"])))=>i.map(i=>d[i]);
import{j as a,s as Ch,a as pt,_ as kd,b as Nh}from"./index-d4iAJvf8.js";import{u as Ph,R as Lh,a as Ih,s as Dh,b as Fh}from"./useGameState-DCQvZFMI.js";import{r as F}from"./vendor-BbIxR9j-.js";import{c as Kt,t as Vi,h as An,m as Uh,u as bs,a as zd,S as xn,s as Bc,R as Oh,B as Bh,b as kh,d as zh,i as jh,e as jd,f as Zo,D as Gh,g as Ki,j as Hh,N as Vh,k as Gd,l as qn,n as Wh,o as $h,p as Xh,v as Hn,w as gr,q as hs,r as $a,x as Hd,A as Jo,y as Qo,T as ec,Q as kc,z as Bi,C as qh,E as zc,F as fs,G as Yh,M as Kh,H as Zh,J as Jh,I as Qh,K as fn,L as Vd,O as ef,P as tf,U as oi,V as jc,W as nf,X as Gc,Y as Hc,Z as sf,_ as rf,$ as af,a0 as Xa,a1 as ci,a2 as of,a3 as cf,a4 as lf,a5 as df,a6 as uf,a7 as hf,a8 as Vc,a9 as ff,aa as pf,ab as mf,ac as xf,ad as Wc,ae as gf,af as Wd,ag as _f,ah as vf,ai as Mf}from"./AnswerScreen-Dkn7vkP_.js";import{m as st,u as $d,s as $c,c as yf,p as bf,r as wf,a as Xd,b as Sf,d as Xc,l as qa,e as qd,f as Yd,g as Kd,h as Ef,i as Tf}from"./jeopardyActions-CmKEIFn2.js";import{t as _r,T as fi,n as Af,a as li,l as Rf,b as Cf,c as Nf,u as Ln,g as Pf,i as jr,s as Lf,d as If,e as mi,f as yt,q as mt,m as As,h as Zt,j as _s,r as Wi,k as Zd,o as Lr,p as ps,v as Df,w as Ff,x as Jd,y as Ya,z as Zi,A as Uf,B as Of,C as Gr,D as Bf,N as qc,E as kf,S as zf,F as Hr,G as Rs,H as jf,M as Gf,I as Vr,J as Wr,K as Yc,L as Hf,O as Qd,P as Vf,Q as Kc,R as eu,U as Zc,V as Ka,W as ii,X as Wf,Y as $f,Z as Xf}from"./Hint-Dx36n30t.js";import{l as qf,N as Cs,a as Jc,b as Qc,S as Yf,T as Kf,i as tu,c as Zf,d as Jf,e as Qf,f as Ct,R as ep,r as tp,g as np,B as ip}from"./MelStar-CSthPAFD.js";import{u as sp,F as rp,g as ot,f as ap}from"./shell-CGXiDmCZ.js";import{Q as vr}from"./QrCode-CELJ0IFw.js";import{f as nu,F as iu,u as op}from"./fromQuestion-BGeFA-NA.js";import{s as $r,a as cp,F as lp,c as Xr,e as dp,r as up,v as Ns,m as hp,b as fp,L as pp,d as Za,l as mp,f as xp,g as gp,h as _p,i as vp,j as el,n as Mp,k as yp,o as tl,p as bp,q as wp}from"./voiceStatus-CqkLcBMa.js";import{C as nl}from"./CrosswordView-kX0SZL7e.js";import{room as su}from"./index-zSO0Awh4.js";import"./pollLoop-BPx8gArJ.js";import"./localPin-DkJiSnQz.js";function il({pack:n}){var e,t;return F.useEffect(()=>{var l,d;const i=((l=n==null?void 0:n.settings)==null?void 0:l.lobby_music)??((d=n==null?void 0:n.settings)==null?void 0:d.bg_music);if(!i)return;const s=Kt();s.src=st(i),s.loop=!0,s.volume=.45;let r=!1,o=!1;const c=()=>{o||r||(o=!0,s.play().then(()=>{if(r)try{s.pause(),s.src=""}catch{}}).catch(()=>{}),window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c))};return s.play().then(()=>{if(o=!0,r)try{s.pause(),s.src=""}catch{}}).catch(()=>{r||(window.addEventListener("pointerdown",c),window.addEventListener("keydown",c))}),()=>{r=!0,window.removeEventListener("pointerdown",c),window.removeEventListener("keydown",c);try{s.pause(),s.src=""}catch{}}},[(e=n==null?void 0:n.settings)==null?void 0:e.lobby_music,(t=n==null?void 0:n.settings)==null?void 0:t.bg_music]),null}const Sp=["stands_crowd.webp","village_mid.webp","village_2.webp","spruce_set.webp","butterfly.webp"];let qr=!1;function Ep(n,e=fetch){if(!qr){qr=!0;for(const t of Sp)e(`${n}arena/${t}`).then(i=>i.blob()).catch(()=>{qr=!1})}}let Ps=null;const Tp=1e-4;function sl(){try{if(Ps){Ps.state==="suspended"&&Ps.resume().catch(()=>{});return}const n=window.AudioContext??window.webkitAudioContext;if(!n)return;const e=new n,t=Math.max(1,Math.floor(e.sampleRate*2)),i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);for(let c=0;c<t;c++)s[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=i,r.loop=!0;const o=e.createGain();o.gain.value=Tp,r.connect(o),o.connect(e.destination),r.start(),Ps=e,e.state==="suspended"&&e.resume().catch(()=>{})}catch{}}function Ap(){const n=()=>sl();return sl(),window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),()=>{window.removeEventListener("pointerdown",n),window.removeEventListener("keydown",n)}}function ru({hue:n,id:e}){const t=`hsl(${n} 90% 88%)`,i=`hsl(${n} 78% 62%)`,s=`hsl(${n} 60% 26%)`;return a.jsxs("svg",{className:"b-lan",viewBox:"-60 0 120 170","aria-hidden":!0,children:[a.jsxs("defs",{children:[a.jsxs("radialGradient",{id:`bl-${e}`,cx:"50%",cy:"58%",r:"60%",children:[a.jsx("stop",{offset:"0",stopColor:"#fffdf0"}),a.jsx("stop",{offset:".22",stopColor:t}),a.jsx("stop",{offset:".62",stopColor:i}),a.jsx("stop",{offset:"1",stopColor:s})]}),a.jsxs("radialGradient",{id:`bg-${e}`,children:[a.jsx("stop",{offset:"0",stopColor:`hsl(${n} 95% 76%)`,stopOpacity:".65"}),a.jsx("stop",{offset:"1",stopColor:`hsl(${n} 95% 60%)`,stopOpacity:"0"})]})]}),a.jsx("ellipse",{className:"glow",cx:"0",cy:"92",rx:"92",ry:"98",fill:`url(#bg-${e})`}),a.jsx("g",{className:"cordg",children:a.jsx("line",{className:"cord",x1:"0",y1:"0",x2:"0",y2:"34",stroke:"#c9a566",strokeWidth:"2.4"})}),a.jsx("g",{transform:"translate(0 34)",children:a.jsxs("g",{className:"lbody",children:[a.jsx("ellipse",{cx:"0",cy:"4",rx:"13",ry:"5",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"1.6"}),a.jsx("path",{d:"M 0 8 C 32 12 46 54 31 96 C 23 116 9 128 0 134 C -9 128 -23 116 -31 96 C -46 54 -32 12 0 8 Z",fill:`url(#bl-${e})`,stroke:"#d9b36a",strokeWidth:"2"}),a.jsxs("g",{className:"ribs",fill:"none",stroke:"#d9b36a",strokeWidth:"1.8",opacity:".85",children:[a.jsx("path",{d:"M 0 8 C 14 40 14 100 0 134"}),a.jsx("path",{d:"M 0 8 C -14 40 -14 100 0 134"}),a.jsx("path",{d:"M 0 8 C 28 40 30 96 0 134"}),a.jsx("path",{d:"M 0 8 C -28 40 -30 96 0 134"})]}),a.jsx("ellipse",{cx:"-14",cy:"44",rx:"6",ry:"14",fill:"#fff",opacity:".35",transform:"rotate(14 -14 44)"}),a.jsx("path",{d:"M -10 136 L 0 156 L 10 136 Z",fill:"#d9b36a",opacity:".9"}),a.jsx("path",{d:"M -18 130 L -14 150 L -6 134 Z M 18 130 L 14 150 L 6 134 Z",fill:"#b88c46",opacity:".8"})]})})]})}const at={x:960,y:592,rx:250,ry:270},cr=704,lr=1216,Rp=[{py:322,ey:200},{py:474,ey:420},{py:626,ey:630}],Cp=[{py:304,ey:188},{py:424,ey:366},{py:544,ey:522},{py:664,ey:664}],Np=n=>n<=12?Rp:Cp,Ja=(n,e,t,i)=>{const s=n[t],r=e<0?cr:lr,o=e<0?-30:1950,c=(i-r)/(o-r);return s.py+(s.ey-s.py)*c+Math.sin(c*Math.PI)*38},Pp=n=>n<=4?44:n<=6?38:n<=9?34:n<=12?31:n<=16?27:24;function Lp(n){const e=Np(n),t=e.length,i=Math.ceil(n/2),s=Math.max(1,Math.ceil(i/t)),r=c=>(n<=6?580:570)-c*(s===2?300:215),o=[];for(let c=0;c<n;c++){const l=c%2?1:-1,d=Math.floor(c/2),u=Math.floor(d/t),f=d%t,p=l<0?r(u):1920-r(u);o.push({x:p,ay:Ja(e,l,f,p),side:l,k:f,col:u})}return{slots:o,ropes:e,cols:s,sc:n<=6?1.15:n<=12?.8:n<=16?.72:.62,nameW:s===1?270:s===2?204:150,fs:Pp(n)}}const Ip=(n,e)=>`M ${at.x} ${at.y} C ${at.x+(n-at.x)*.2} ${at.y-260}, ${n-(n-at.x)*.35} ${e-180}, ${n} ${e}`,Yr={Q:.735,U:.694,I:.304,Z:.599," ":.25,P:.577,A:.647,R:.616,T:.575,Y:.638},Dp=n=>{const e=(n-380)/1160;return 66+Math.sin(Math.max(0,Math.min(1,e))*Math.PI)*54},Fp=(()=>{let i=960-[..."QUIZ PARTY"].reduce((s,r)=>s+Yr[r]*170+12,-12)/2;return[..."QUIZ PARTY"].flatMap((s,r)=>{const o=i+Yr[s]*170/2;return i+=Yr[s]*170+12,s===" "?[]:[{c:s,i:r,x:o}]})})(),Qa=24,rl=Array.from({length:Qa},(n,e)=>{const t=e/Qa*Math.PI*2-Math.PI/2;return{x:at.x+Math.cos(t)*at.rx,y:at.y+Math.sin(t)*at.ry}}),tc=n=>Math.min(Qa,4+n*2);function Up({teams:n,layout:e,fresh:t,qr:i,qrLit:s,litN:r,wait:o,rootRef:c,children:l}){const d=sp(),{slots:u,ropes:f,sc:p,nameW:m}=e,x=[-1,1].flatMap(h=>f.flatMap((M,S)=>Array.from({length:9},(y,E)=>{const b=h<0?cr:lr,N=b+h*(40+E*76);return{x:N,y:Ja(f,h,S,N)+4,o:S*9+E+(h<0?0:1)}}))).sort((h,M)=>h.o-M.o),v=Array.from({length:9},(h,M)=>{const S=M/8;return{x:960+(M%2?14:-14)*(1-S*.4),y:1040-S*190,w:120-S*70,h:24-S*12}}),g=r;return a.jsxs("div",{className:"lb3 lb3-b s1",ref:c,children:[!d&&a.jsx(rp,{rects:[],hazeK:0}),a.jsx("div",{className:"b-grade"}),a.jsxs("svg",{className:"lb3-bg b-bg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsxs("defs",{children:[a.jsxs("radialGradient",{id:"bMoonG",children:[a.jsx("stop",{offset:"0",stopColor:"#fff7dc",stopOpacity:".95"}),a.jsx("stop",{offset:".3",stopColor:"#ffe6a8",stopOpacity:".5"}),a.jsx("stop",{offset:"1",stopColor:"#ffe6a8",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:"bMoon",cx:"40%",cy:"38%",r:"70%",children:[a.jsx("stop",{offset:"0",stopColor:"#fffdf2"}),a.jsx("stop",{offset:".6",stopColor:"#f3e2ae"}),a.jsx("stop",{offset:"1",stopColor:"#c9b27a"})]}),a.jsxs("linearGradient",{id:"bWood",x1:"0",y1:"0",x2:"1",y2:"0",children:[a.jsx("stop",{offset:"0",stopColor:"#1a0f08"}),a.jsx("stop",{offset:".35",stopColor:"#6b4526"}),a.jsx("stop",{offset:".6",stopColor:"#4a2e18"}),a.jsx("stop",{offset:"1",stopColor:"#140b06"})]}),a.jsxs("linearGradient",{id:"bText",x1:"0",y1:"0",x2:"0",y2:"1",children:[a.jsx("stop",{offset:"0",stopColor:"#fffbe6"}),a.jsx("stop",{offset:".5",stopColor:"#ffe29a"}),a.jsx("stop",{offset:"1",stopColor:"#f0b350"})]}),a.jsxs("radialGradient",{id:"bPool",children:[a.jsx("stop",{offset:"0",stopColor:"#ffd98a",stopOpacity:".5"}),a.jsx("stop",{offset:"1",stopColor:"#ffd98a",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:"bGoldG",children:[a.jsx("stop",{offset:"0",stopColor:"#ffd68a",stopOpacity:".3"}),a.jsx("stop",{offset:"1",stopColor:"#ffd68a",stopOpacity:"0"})]}),a.jsx("filter",{id:"bBlur2",children:a.jsx("feGaussianBlur",{stdDeviation:"5"})}),a.jsxs("filter",{id:"bNoise",x:"0",y:"0",width:"100%",height:"100%",children:[a.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.02 0.3",numOctaves:"3",seed:"3"}),a.jsx("feColorMatrix",{type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -1"})]})]}),a.jsx("circle",{cx:at.x,cy:at.y,r:"430",fill:"url(#bMoonG)",opacity:".5"}),a.jsx("g",{transform:`translate(${at.x} ${at.y})`,children:a.jsxs("g",{className:"b-moon",children:[a.jsx("circle",{r:"210",fill:"url(#bMoon)"}),a.jsx("circle",{cx:"-70",cy:"-50",r:"34",fill:"#cdb67f",opacity:".5"}),a.jsx("circle",{cx:"50",cy:"40",r:"52",fill:"#cdb67f",opacity:".38"}),a.jsx("circle",{cx:"-20",cy:"96",r:"22",fill:"#cdb67f",opacity:".45"}),a.jsx("circle",{cx:"94",cy:"-84",r:"20",fill:"#cdb67f",opacity:".4"})]})}),v.map((h,M)=>a.jsxs("g",{className:"b-stones",children:[a.jsx("ellipse",{cx:h.x,cy:h.y,rx:h.w,ry:h.h,fill:"#17352c",stroke:"#0a1d17",strokeWidth:"2"}),a.jsx("ellipse",{className:"b-stone",cx:h.x,cy:h.y,rx:h.w*.9,ry:h.h*.8,fill:"url(#bPool)",opacity:M<2+Math.min(1,n.length/12)*7?.9:.18})]},M)),a.jsxs("g",{className:"b-ringg",children:[[cr,lr].map((h,M)=>a.jsxs("g",{children:[a.jsx("rect",{x:h-32,y:"250",width:"64",height:"590",rx:"14",fill:"url(#bWood)"}),[0,1,2,3,4,5,6].map(S=>a.jsx("path",{d:`M ${h-32} ${300+S*80} h 64`,stroke:"#0a0502",strokeWidth:"3",opacity:".6"},S)),a.jsx("rect",{x:h-32,y:"250",width:"64",height:"590",rx:"14",filter:"url(#bNoise)",opacity:".5"}),a.jsx("rect",{x:h-42,y:"236",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"}),a.jsx("rect",{x:h-42,y:"826",width:"84",height:"26",rx:"10",fill:"#8a6428",stroke:"#d9b36a",strokeWidth:"2.4"})]},M)),a.jsx("ellipse",{cx:at.x,cy:at.y,rx:at.rx,ry:at.ry,fill:"none",stroke:"#0e0804",strokeWidth:"38"}),a.jsx("ellipse",{cx:at.x,cy:at.y,rx:at.rx,ry:at.ry,fill:"none",stroke:"url(#bWood)",strokeWidth:"30"}),[0,1,2].map(h=>a.jsx("ellipse",{cx:at.x,cy:at.y,rx:at.rx+(h-1)*7,ry:at.ry+(h-1)*7,fill:"none",stroke:h===1?"#9b6a3a":"#2f1c0e",strokeWidth:"3",strokeDasharray:h===1?"70 22":"40 40",opacity:".8"},h)),rl.filter((h,M)=>M%2===0).map((h,M)=>a.jsxs("g",{transform:`translate(${h.x} ${h.y}) rotate(${M*47%360})`,children:[a.jsx("ellipse",{cx:"14",cy:"-6",rx:"15",ry:"6",fill:"#2f7a4a",stroke:"#144a2a",strokeWidth:"1.2"}),a.jsx("ellipse",{cx:"-12",cy:"7",rx:"12",ry:"5",fill:"#3f9a5c",stroke:"#144a2a",strokeWidth:"1.2"})]},`l${M}`)),rl.map((h,M)=>a.jsx("g",{transform:`translate(${h.x} ${h.y})`,children:a.jsx("circle",{className:`b-rb${M<g?" on":""}`,r:"8",fill:"#ffe2a0",opacity:M<g?1:.28,style:{filter:"drop-shadow(0 0 7px #ffc766)"}})},M))]}),a.jsx("g",{className:"b-ropes",fill:"none",stroke:"#c9a566",strokeWidth:"2.4",opacity:".85",children:[-1,1].flatMap(h=>f.map((M,S)=>{const y=h<0?cr:lr,E=h<0?-30:1950,b=Array.from({length:21},(N,w)=>{const T=y+(E-y)*(w/20);return`${T.toFixed(0)} ${Ja(f,h,S,T).toFixed(0)}`});return a.jsx("path",{d:`M ${b.join(" L ")}`},`${h}${S}`)}))}),x.map((h,M)=>a.jsx("circle",{className:"b-bulb",cx:h.x,cy:h.y,r:"4.5",fill:"#ffe2a0",opacity:M<10+n.length*4?.9:.25,style:{filter:"drop-shadow(0 0 6px #ffc766)"}},M)),u.map((h,M)=>a.jsx("ellipse",{cx:h.x,cy:h.ay+80,rx:"140",ry:"120",fill:"url(#bPool)",opacity:".35"},`p${n[M].id}`)),a.jsx("g",{className:"b-gold",opacity:"0",children:a.jsx("ellipse",{cx:"960",cy:at.y,rx:"980",ry:"500",fill:"url(#bGoldG)"})}),u.map((h,M)=>a.jsx("path",{className:"b-spark","data-id":n[M].id,d:Ip(h.x,h.ay),pathLength:1,fill:"none",stroke:"#fff6cf",strokeWidth:"7",strokeLinecap:"round",strokeDasharray:"0.07 1.2",opacity:"0",style:{filter:"drop-shadow(0 0 10px #ffd37a)"}},`k${n[M].id}`)),a.jsxs("g",{className:"b-logo",children:[a.jsx("path",{className:"b-swag",d:"M 380 66 C 640 140 1280 140 1540 66",fill:"none",stroke:"#c9a566",strokeWidth:"3"}),Array.from({length:15},(h,M)=>{const S=M/14,y=380+S*1160,E=66+Math.sin(S*Math.PI)*54+4;return a.jsx("circle",{className:"b-swag",cx:y,cy:E+2,r:"5",fill:"#ffe2a0",style:{filter:"drop-shadow(0 0 6px #ffc766)"}},M)}),Fp.map(h=>a.jsxs("g",{children:[a.jsx("line",{className:"b-cordL",x1:h.x,y1:Dp(h.x)+2,x2:h.x,y2:"112",stroke:"#c9a566",strokeWidth:"2"}),a.jsx("text",{className:"b-letter-glow",x:h.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"#ffd98a",filter:"url(#bBlur2)",opacity:".85",children:h.c}),a.jsx("text",{className:"b-letter",x:h.x,y:"214",textAnchor:"middle",fontFamily:"Philosopher, sans-serif",fontWeight:"700",fontSize:"170",fill:"url(#bText)",stroke:"#8a5a22",strokeWidth:"3",children:h.c})]},h.i))]})]}),i&&a.jsxs("div",{className:"b-stand",style:{left:64,top:806,"--lit":s?1:.3},children:[a.jsxs("svg",{viewBox:"0 0 270 270","aria-hidden":!0,children:[a.jsx("ellipse",{className:"b-aura",cx:"135",cy:"125",rx:"200",ry:"170",fill:"url(#bPool)",opacity:s?1:0}),a.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"#2a1a0e",stroke:"#d9b36a",strokeWidth:"4"}),a.jsx("rect",{x:"14",y:"6",width:"242",height:"256",rx:"18",fill:"none",stroke:"#ffe2a0",strokeWidth:"2",opacity:"var(--lit)",style:{filter:"drop-shadow(0 0 8px #ffc766)"}}),[34,80,135,190,236].map((h,M)=>a.jsx("circle",{cx:h,cy:M%2?16:20,r:"4.5",fill:"#ffe2a0",opacity:".75",style:{filter:"drop-shadow(0 0 5px #ffc766)"}},M))]}),a.jsx("div",{className:"b-qrbox",children:i}),a.jsx("div",{className:"b-qrcap",children:"Сканируй, чтобы играть"})]}),u.map((h,M)=>{const S=n[M];return a.jsxs("div",{className:`b-team side${h.side<0?"L":"R"}${t.has(S.id)?" fresh":""}`,"data-id":S.id,style:{left:h.x,top:h.ay,"--tc":Vi(S.hue),"--sc":p,"--nm":`${S.name.length>26?Math.round(e.fs*.84):e.fs}px`,"--nw":`${m}px`},children:[a.jsx("div",{className:"b-scale",children:a.jsx(ru,{hue:S.hue,id:S.id})}),a.jsx("div",{className:"nm",children:a.jsx("span",{children:S.name})})]},S.id)}),o&&a.jsx("div",{className:"b-wait",children:"ждём команды…"}),l]})}const si=3.4,Mr=.11,yr=.8,al=.9;function Op(n){const e=n.reduce((r,o)=>r+o.length,0);let t=2166136261;for(const r of n.flat())for(let o=0;o<r.length;o++)t^=r.charCodeAt(o),t=Math.imul(t,16777619);const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=Array.from({length:e},(r,o)=>o);for(let r=e-1;r>0;r--){const o=Math.floor(i()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s}function nc(n){const e=n.flatMap((t,i)=>t.map((s,r)=>({name:s,gi:i,j:r})));return{people:e,order:Op(n),N:e.length,groups:n}}function au(n,e){const t=Math.max(1,...e.map(s=>s.length)),i=Math.min(n,4);return s=>{const r=1100+(s%i-(i-1)/2)*410;if(n<=4)return{cx:r,names:650,sigil:330,size:190,pitch:Math.max(28,Math.min(52,380/t))};const o=t<=4;return s<4?{cx:r,names:o?420:300,sigil:o?210:130,size:o?140:110,pitch:Math.max(26,Math.min(44,(o?140:250)/t))}:{cx:r,names:o?780:740,sigil:o?570:575,size:o?140:110,pitch:Math.max(26,Math.min(44,280/t))}}}const Bp=(n,e,t)=>{const i=n*Math.PI*2+e*Math.PI*6;return{x:1030+Math.cos(i)*(t>4?760:700),y:540+Math.sin(i)*230-Math.sin(e*Math.PI)*30}};function kp(n,e,t,i){F.useEffect(()=>{if(!t||!t.length||!i)return;const{people:s,order:r,N:o}=nc(t),c=t.length,l=au(c,t),d=s.map(f=>{const p=l(f.gi);return{x:p.cx,y:p.names+f.j*p.pitch}}),u=()=>{const f=n()+(i==="done"||i==="back"?20:0),p=o*Mr+yr,m=Math.max(0,Math.min(1,(f-al)/(si+p-al))),x=i==="intro"?0:Math.max(0,Math.min(1,(f-si)/p));e.current.forEach((v,g)=>{if(!v)return;const h=Math.max(0,Math.min(1,(x*p-r[g]*Mr)/yr)),M=h*h*(3-2*h),S=Bp(r[g]/o,m,c),y=d[g];v.style.transform=`translate(${S.x+(y.x-S.x)*M-y.x}px, ${S.y+(y.y-S.y)*M-y.y}px) scale(${.82+.18*M})`,v.style.opacity=String(i==="back"?0:Math.min(1,m*14)),v.classList.toggle("landed",M>.98)})};return ot.ticker.add(u),u(),()=>ot.ticker.remove(u)},[t,i])}function zp({groups:n,pills:e}){const{people:t}=nc(n),i=n.length,s=au(i,n),r=t.length;return a.jsxs("div",{className:`rz3 rz-B${i>4?" k8":""}`,children:[a.jsxs("div",{className:"rz-head",children:[a.jsx("b",{children:"Составы команд"}),a.jsxs("span",{children:[i," · ",r," чел."]})]}),n.map((o,c)=>{const l=s(c),d=An(_r(c));return a.jsxs("div",{className:"rz-grp","data-g":c,style:{left:l.cx-190,top:l.sigil,width:380},children:[a.jsx("div",{className:"rz-sg b-sg",style:{height:l.size},children:a.jsx(ru,{hue:d,id:`sg${c}`})}),a.jsxs("div",{className:"rz-gn",style:{color:Vi(d)},children:["Команда ",c+1]})]},c)}),t.map((o,c)=>{const l=s(o.gi);return a.jsx("span",{ref:d=>{d&&(e.current[c]=d)},className:"rz-n",style:{left:l.cx-115,top:l.names+o.j*l.pitch-20,opacity:0,"--tc":Vi(An(_r(o.gi)))},children:o.name},c)})]})}function jp(n,e,t,i,s,r){const{groups:o,order:c,people:l,N:d}=nc(t);if(i==="back"){n.fromTo(e(s),{opacity:0},{opacity:1,duration:1.2,stagger:.05},.5).fromTo(e(".rz-veil"),{opacity:1},{opacity:0,duration:1.2,ease:"power2.inOut"},.3).fromTo(e(".rz-head, .rz-grp"),{opacity:1},{opacity:0,duration:.8,stagger:.04},.2);return}if(i==="done"){n.set(e(s),{opacity:0},0).set(e(".rz-veil, .rz-head, .rz-grp"),{opacity:1},0).fromTo(e(".rz-grp .rz-gn"),{opacity:.35,scale:.92},{opacity:1,scale:1,duration:.7,stagger:.12,ease:"back.out(2)"},.3).fromTo(e(".rz-grp .rz-sg"),{filter:"brightness(1.9)"},{filter:"brightness(1)",duration:1.2,stagger:.12},.3).to({},{duration:2.4},0);return}if(n.to(e(s),{opacity:0,duration:.8},.1).fromTo(e(".rz-veil"),{opacity:0},{opacity:1,duration:.8},.1).fromTo(e(".rz-head"),{opacity:0,y:14},{opacity:1,y:0,duration:.6},.5),i==="intro"){n.to({},{duration:4.6},0);return}n.fromTo(e(".rz-grp"),{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.1},si-1),o.forEach((u,f)=>{const p=Math.max(...u.map((m,x)=>c[l.findIndex(v=>v.gi===f&&v.j===x)]))*Mr+yr;n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-sg`),{filter:"brightness(1)"},{filter:"brightness(1.9)",duration:.4,yoyo:!0,repeat:1},si+p),r==null||r(si+p,f),n.fromTo(e(`.rz-grp[data-g="${f}"] .rz-gn`),{scale:.9},{scale:1,duration:.5,ease:"back.out(2)"},si+p)}),n.to({},{duration:si+d*Mr+yr+.8},.1)}const ic=n=>`.b-team[data-id="${CSS.escape(n)}"]`;function Gp(n,e,t,i=0){n.fromTo(e(".b-bg"),{opacity:0},{opacity:1,duration:1},i).fromTo(e(".b-moon"),{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.4,ease:"power2.out",transformOrigin:"0px 0px"},i+.2).fromTo(e(".b-ringg"),{opacity:0},{opacity:1,duration:1},i+.5).fromTo(e(".b-rb"),{opacity:0,scale:0},{opacity:s=>{var r;return(r=e(".b-rb")[s])!=null&&r.classList.contains("on")?1:.28},scale:1,duration:.4,stagger:{each:.045,from:"start"},ease:"back.out(3)",transformOrigin:"0px 0px"},i+.8).fromTo(e(".b-swag, .b-cordL"),{opacity:0},{opacity:1,duration:.8},i+1).fromTo(e(".b-letter"),{opacity:0,y:-50},{opacity:1,y:0,duration:.7,stagger:.07,ease:"back.out(1.6)"},i+1.2).fromTo(e(".b-letter-glow"),{opacity:.2},{opacity:1,duration:1,stagger:.05},i+1.9).fromTo(e(".b-stand"),{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power2.out"},i+.9),t.wait&&n.fromTo(e(".b-wait"),{opacity:0,y:10},{opacity:1,y:0,duration:.8},i+2.2),t.settled&&n.fromTo(e(".b-team:not(.fresh)"),{opacity:0},{opacity:1,duration:1.2,stagger:.06},i+.9)}function Hp(n,e,t,i,s){const r=ic(t),o=tc(i);n.set(e(r),{visibility:"visible"},s).fromTo(e(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},s).fromTo(e(".b-rb"),{scale:1},{scale:1.9,duration:.25,yoyo:!0,repeat:1,stagger:.012,transformOrigin:"0px 0px"},s).fromTo(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{strokeDashoffset:.08,opacity:1},{strokeDashoffset:-1,duration:.85,ease:"power1.inOut"},s+.15).to(e(`.b-spark[data-id="${CSS.escape(t)}"]`),{opacity:0,duration:.2},s+.85).fromTo(e(`${r} .cordg`),{scaleY:0},{scaleY:1,duration:.45,ease:"power2.out",transformOrigin:"0px 0px"},s+.9).fromTo(e(`${r} .lbody`),{scale:.18,opacity:0,y:-10},{scale:1,opacity:1,y:0,duration:.8,ease:"back.out(1.7)",transformOrigin:"0px 0px"},s+1.2).fromTo(e(`${r} .ribs`),{scaleX:.2},{scaleX:1,duration:.7,ease:"power2.out",transformOrigin:"0px 0px"},s+1.3).fromTo(e(`${r} .glow`),{opacity:0},{opacity:1,duration:.9},s+1.4).fromTo(e(`${r} .b-lan`),{rotation:-5},{rotation:0,duration:1.6,ease:"elastic.out(1,0.35)",transformOrigin:"50% 0%"},s+1.7).fromTo(e(`${r} .nm`),{clipPath:"inset(0 100% 0 0)",opacity:0},{clipPath:"inset(0 0% 0 0)",opacity:1,duration:.8,ease:"power1.inOut"},s+1.8).to(e(".b-rb"),{opacity:c=>c<o?1:.28,duration:.5},s+.3)}function Kr(n,e,t,i){const s=ic(t);n.to(e(`${s} .glow`),{opacity:.08,duration:1},i).to(e(`${s} .lbody`),{filter:"saturate(.2) brightness(.45)",y:10,duration:1.2},i).to(e(`${s} .nm`),{opacity:.38,duration:1},i)}function Vp(n,e,t,i){const s=ic(t);n.to(e(`${s} .glow`),{opacity:1,duration:.8},i).to(e(`${s} .lbody`),{filter:"none",y:0,duration:.9},i).to(e(`${s} .nm`),{opacity:1,duration:.8},i)}function Zr(n,e,t){n.fromTo(e(".b-stand"),{"--lit":.3},{"--lit":1,duration:1.1},t).fromTo(e(".b-aura"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:1.2,transformOrigin:"50% 50%"},t)}function Wp(n,e,t){n.to(e(".b-stand"),{"--lit":.3,duration:.8},t).to(e(".b-aura"),{opacity:0,duration:.8},t)}function $p(n,e,t,i){n.to(e(".b-rb"),{opacity:s=>s<tc(t)?1:.28,duration:.6},i)}function Xp(n,e,t,i=0){n.to(e(".b-team .nm"),{opacity:0,duration:.7},i+1).to(e(".b-team"),{x:s=>{var r;return(at.x-(((r=t[s])==null?void 0:r.x)??at.x))*.9},y:s=>{var r;return(at.y-(((r=t[s])==null?void 0:r.y)??at.y))*.9},scale:.15,opacity:0,duration:1.5,stagger:.06,ease:"power2.in",transformOrigin:"0px 0px"},i+1.1).to(e(".b-stand, .b-wait"),{opacity:0,y:40,duration:.9},i+1.6).to(e(".b-bulb, .b-ropes, .b-stones"),{opacity:0,duration:1},i+2.2).to(e(".b-logo"),{opacity:0,y:-80,duration:1,ease:"power2.in"},i+2.4).to(e(".b-rb"),{opacity:0,duration:.8,stagger:.02},i+2.5).to(e(".b-moon"),{scale:1.5,y:-130,opacity:0,duration:1.8,ease:"power2.in",transformOrigin:"0px 0px"},i+3).to(e(".b-ringg"),{y:100,opacity:0,duration:1.6,ease:"power2.in"},i+3.4).to(e(".b-grade"),{opacity:0,duration:1.4},i+3.6)}function qp({value:n,ink:e="#0d1a15"}){return a.jsx("div",{className:"fo-qr",children:a.jsx(vr,{value:n,quiet:!0,ink:e,title:"QR для подключения"})})}const Yp=".b-team, .b-wait";function Kp({teams:n,playerUrl:e,paper:t,groups:i,groupsOpen:s,onGroupsOpen:r,onGroupsClose:o,leaving:c,onLeft:l}){const d=F.useRef(null),u=F.useMemo(()=>n.map(P=>({id:P.id,name:P.name,hue:An(P.color),alive:P.alive})),[n]),f=F.useMemo(()=>Lp(u.length),[u.length]),p=F.useMemo(()=>ot.utils.selector(d),[]),m=F.useRef(new Set(u.map(P=>P.id))),[,x]=F.useState(0),v=new Set(u.filter(P=>!m.current.has(P.id)).map(P=>P.id)),g=F.useRef(new Map(u.map(P=>[P.id,P.alive]))),h=F.useRef(new Set),M=F.useRef(tc(u.length)),S=i.map(P=>P.join(",")).join("|"),y=i.length>0&&s,[E,b]=F.useState(i.length?s?"done":"back":void 0),N=F.useRef(null),w=F.useRef([]);kp(()=>{var P;return((P=N.current)==null?void 0:P.time())??0},w,i.length?i:null,E),F.useLayoutEffect(()=>{const P=ot.timeline();return Gp(P,p,{settled:!i.length,wait:u.length===0&&!i.length}),u.filter(O=>!O.alive).forEach(O=>{const B=ot.timeline();Kr(B,p,O.id,0),B.progress(1)}),()=>{P.kill()}},[]),F.useLayoutEffect(()=>{const P=u.filter(B=>!m.current.has(B.id)&&!h.current.has(B.id));P.forEach((B,z)=>{h.current.add(B.id);const Y=ot.timeline({onComplete:()=>{m.current.add(B.id),h.current.delete(B.id),x(X=>X+1)}});Hp(Y,p,B.id,u.length,z*.35),B.alive||Kr(Y,p,B.id,2.6+z*.35)}),u.forEach(B=>{const z=g.current.get(B.id);if(z!==void 0&&z!==B.alive&&m.current.has(B.id)){const Y=ot.timeline();B.alive?Vp(Y,p,B.id,0):Kr(Y,p,B.id,0)}g.current.set(B.id,B.alive)}),!P.length&&u.length!==m.current.size&&$p(ot.timeline(),p,u.length,0);const O=new Set(u.map(B=>B.id));m.current.forEach(B=>{O.has(B)||m.current.delete(B)})},[u.map(P=>`${P.id}:${P.alive}`).join("|")]);const T=F.useRef(y),I=F.useRef(S),R=F.useRef(!0);return F.useLayoutEffect(()=>{if(!i.length){b(void 0),T.current=!1,I.current=S,R.current=!1;return}const P=I.current!==S,O=T.current;I.current=S,T.current=y;const B=z=>{var te;(te=N.current)==null||te.kill();const Y=ot.timeline();jp(Y,p,i,z,Yp,ue=>{Y.fromTo(p(".b-moon"),{filter:"brightness(1)"},{filter:"brightness(1.16)",duration:.3,yoyo:!0,repeat:1},ue)}),N.current=Y,b(z);const X=ot.timeline();z==="back"?Zr(X,p,.2):Zr(X,p,0)};if(R.current){R.current=!1,B(y?"done":"back");return}y&&(P||!O)?B(P?"run":"done"):!y&&O&&B("back")},[S,y]),F.useEffect(()=>{i.length?Zr(ot.timeline(),p,0):Wp(ot.timeline(),p,0)},[i.length]),F.useEffect(()=>{if(!y)return;const P=O=>{O.key==="Escape"&&o()};return addEventListener("keydown",P),()=>removeEventListener("keydown",P)},[y,o]),F.useLayoutEffect(()=>{if(!c)return;const P=f.slots.map((B,z)=>({id:u[z].id,x:B.x,y:B.ay})),O=ot.timeline({onComplete:()=>l==null?void 0:l()});return Xp(O,p,P,0),()=>{O.kill()}},[c]),a.jsxs(Up,{teams:u,layout:f,fresh:v,qr:t?null:a.jsx(qp,{value:e}),qrLit:i.length>0,litN:M.current,wait:u.length===0&&!t&&!i.length,rootRef:d,children:[i.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"rz-veil",onClick:y?o:void 0,style:{pointerEvents:y?"auto":"none"}}),a.jsx(zp,{groups:i,pills:w})]}),i.length>0&&!y&&a.jsx("button",{type:"button",className:"lb3-grp-btn",onClick:r,children:"СОСТАВЫ КОМАНД"})]})}function ou({rects:n,srcs:e,fs:t,panel:i}){const s=F.useRef(null);return F.useEffect(()=>{const r=s.current.getContext("2d"),o=Uh({rects:n,srcs:e,panel:i},40),c=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,1920,1080),o(r,t)};return ot.ticker.add(c),()=>ot.ticker.remove(c)},[n,e,t,i]),a.jsx("canvas",{ref:s,className:"s4-cv",width:1920,height:1080,"aria-hidden":!0})}function dr(n,e,t,i,s){const r=Math.min(i/n.w,s/n.h),o=Math.round(n.w*r),c=Math.round(n.h*r);return{x:Math.round(e-o/2),y:t,w:o,h:c}}const Zp=n=>n<60?`~${n} мин`:`~${Math.floor(n/60)} ч ${n%60?`${n%60} мин`:""}`.trim();function Jp(n){var d;const e=n.slide,t=(e.body??"").split(`
`).map(u=>u.trim()).filter(Boolean),i=e.images??[],s=e.show_rounds&&n.rounds.length?n.rounds.map((u,f)=>({n:f+1,name:u.name,count:u.count})):null,r=e.show_stats&&n.stats?n.stats:null,o=r?[[r.roundsCount,"раундов"],[r.questionsCount,"вопросов"],...r.hasMiniGame?[[1,"мини-игра"]]:[],...r.musicTracks>0?[[r.musicTracks,"треков"]]:[],[Zp(r.totalMinutes),"на игру"]]:null;if(i.length>1||i.length===1&&(s||o||t.length===0))return null;const c=i.length===1&&n.image?{src:n.image.src,w:n.image.w,h:n.image.h}:null;if(i.length===1&&!c)return null;const l=t.length===0?"rstats":c?"rimg":t.length>5?"dense":"rules";return{title:(e.title??"").trim()||"ПРАВИЛА",lines:t,rounds:s,stats:o,note:((d=e.note)==null?void 0:d.trim())||null,photo:c,layout:l}}function cu(n,e){const t=n<=8;let i=t?84:66,s=t?9:5;const r=t?200:168;if(n>12){const m=(1060-r)/n;s=m>=44?4:3,i=Math.floor(m-s)}const o=t?790:760,c=t?76:58,l=t?60:46,d=1150-o,u=e>0?Math.min(c,Math.floor(d/e)):c,f=Math.max(14,Math.min(l,u-Math.max(6,Math.round(u*.2)),i-8)),p=n>12||u<c||f<l;return{big:t,rh:i,gap:s,y0:r,brLeft:o,step:u,berry:f,custom:p,nameFs:i>=60?27:Math.max(14,Math.floor(i*.6)),medFs:Math.min(30,Math.round(i*.43)),totFs:Math.min(44,Math.round(i*.78)),berryFs:Math.min(t?32:26,Math.round(f*.56)),colFs:Math.min(24,Math.max(13,Math.round(f*.55)))}}function Qp(n,e,t){let i=n.filter(s=>s<=e).length;return t.forEach(s=>s.forEach((r,o)=>{r!==0&&o+1>i&&(i=o+1)})),Math.min(i,n.length)}function lu(n,e,t,i,s){const r=s?new Map(s.order.map((o,c)=>[o,c])):null;return n.map((o,c)=>{const l=e.get(o.team.id)??[],d=r==null?void 0:r.get(o.team.id);return{id:o.team.id,name:o.team.name,color:i(o.team.color),place:o.place,sum:o.total,scores:t.map(u=>l[u]??0),...s?{delta:d==null?0:d-c,prevIdx:d}:{}}})}function em(n,e,t){return[...new Set(n.map(s=>s.place))].filter(s=>s<=3).sort((s,r)=>s-r).map(s=>{var o;const r=n.filter(c=>c.place===s);return{k:s-1,place:s,sum:((o=r[0])==null?void 0:o.total)??0,names:r.map(c=>({name:c.team.name,color:e(c.team.color),hue:t(c.team.color)}))}})}function tm(n){if(n<=0)return[];const e=Math.ceil(n/6),t=Math.ceil(n/e),i=Math.min(280,Math.floor((1800-(t-1)*20)/t)),s=i+20,r=e===1?0:e===2?380:270,o=e===1?400:e===2?240:200;return Array.from({length:n},(c,l)=>{const d=Math.floor(l/t),u=l%t,f=Math.min(t,n-d*t);return{x:(n===6?60:Math.round((1920-(f*s-20))/2))+u*s,y:o+d*r,w:i}})}function nm(n,e){return!n||!e||n===e?null:e==="finale"?"bloom":n==="lobby"&&(e==="info"||e==="intro"||e==="round_intro")?"vine":n==="info"&&e==="round_intro"?"wind":n==="round_intro"&&e==="question"?"fly":e==="scoreboard"?"petal":n==="scoreboard"&&e==="break"?"mist":null}const du=n=>`${String(Math.floor(Math.max(0,n)/60)).padStart(2,"0")}:${String(Math.max(0,n)%60).padStart(2,"0")}`,Jr=n=>n%10===1&&n%100!==11?"балл":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"балла":"баллов";function im(n){if(n<=0)return{cols:1,rowH:84,fz:32};const e=n<=7?1:n<=16?2:3,t=Math.ceil(n/e),i=Math.min(84,Math.floor((800-(t-1)*10)/t));return{cols:e,rowH:i,fz:Math.min(32,Math.max(15,Math.round(i*.42)))}}function sm(n){switch(n){case"crossword":return"crossword";case"jeopardy":return"jeopardy";case"melody":return"melody";case"anagram":return"anagram";case"sprint":return"sprint";case"blitz":return"blitz";case"four_pics":return"reveal";default:return"standard"}}const rm=n=>Math.min(112,Math.floor(1500/Math.max(1,...n.map(e=>e.length)))),am=n=>Math.max(0,...n.map(e=>e.length))>24;function om(n,e=20){if(!am(n))return n;const t=[];for(const i of n){let s="";for(const r of i.split(/\s+/).filter(Boolean))s&&(s+" "+r).length>e?(t.push(s),s=r):s=s?s+" "+r:r;s&&t.push(s)}return t}const cm="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function lm({v:n,onReady:e}){const t=n.lines,i=n.layout==="dense",s=n.layout==="rimg"&&!!n.photo,r=n.stats,o=F.useMemo(()=>({grow:[0],reveal:[0],bloom:[0],pulse:0}),[]),c=n.photo,l=F.useMemo(()=>c?[dr(c,1560,250,560,600)]:[],[c]),d=t.length>7?29:t.length>5?34:40,u=JSON.stringify(n),f=bs(),{root:p}=zd(e,(g,h)=>{g.fromTo(h(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(h(".ru-vine"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.6,ease:"power2.inOut"},.2).fromTo(h(".ru-pl"),{opacity:0,x:-24,clipPath:"inset(0 100% 0 0 round 40px)"},{opacity:1,x:0,clipPath:"inset(0 0% 0 0 round 40px)",duration:.6,stagger:i?.3:.45,ease:"power2.out"},.9);const M=.9+t.length*(i?.3:.45);g.fromTo(h(".ru-rd"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.1},.9).fromTo(h(".ru-st"),{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,stagger:.12,ease:"back.out(2)"},1.6).fromTo(h(".ru-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},M),s&&g.fromTo(o.grow,{0:0},{0:1,duration:1.1,ease:"power2.inOut"},.4).fromTo(o.reveal,{0:0},{0:1,duration:.95,ease:"power2.inOut"},1.4).fromTo(o,{pulse:0},{pulse:1.15,duration:1.1},.4)},null,[u,o]),m=[{x:60,y:30,w:1160,h:980},{x:1250,y:180,w:620,h:780}],x=t.length===0,v=s?!1:!!n.rounds;return F.useLayoutEffect(()=>{const g=p.current;if(!g)return;const h=N=>g.querySelector(N),M=h(".ru-note"),S=M?M.offsetTop-12:1060,y=h(".ru-title");if(y){y.style.fontSize=x?"170px":"";const N=h(".ru-right"),w=x&&N&&N.offsetHeight>0?N.offsetLeft:1880;let T=parseFloat(getComputedStyle(y).fontSize)||120;for(;y.offsetLeft+y.offsetWidth>w&&T>48;)T-=4,y.style.fontSize=`${T}px`}const E=h(".ru-list");if(E){E.style.setProperty("--fz",`${d}px`);let N=d;for(;E.offsetTop+E.offsetHeight>S&&N>18;)N-=1,E.style.setProperty("--fz",`${N}px`)}const b=h(".ru-right");if(b){b.style.transform="";const N=b.offsetHeight,w=S-b.offsetTop;N>w&&N>0&&(b.style.transformOrigin="0 0",b.style.transform=`scale(${Math.max(.4,w/N).toFixed(3)})`)}},[u,d,f,x,p]),a.jsxs(xn,{rects:m,n:null,rootRef:p,cls:`s5 ru ru-${n.layout}`,children:[a.jsx("h1",{className:"ru-title",style:x?{fontSize:170,top:330}:void 0,children:n.title.split("").map((g,h)=>a.jsx("span",{className:"ch",children:g===" "?" ":g},h))}),!x&&a.jsx("svg",{className:"ru-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:a.jsx("path",{className:"ru-vine",d:"M 66 190 C 40 330 96 450 60 620 S 96 880 70 1010"})}),!x&&a.jsx("ol",{className:"ru-list",style:{"--fz":`${d}px`},children:t.map((g,h)=>a.jsxs("li",{className:"ru-pl",children:[a.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:cm})}),a.jsx("span",{className:"idx",children:String(h+1).padStart(2,"0")}),a.jsx("span",{className:"t",children:g})]},h))}),a.jsxs("div",{className:`ru-right${s?" img":""}`,children:[v&&n.rounds&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"ru-h",children:"Раунды вечера"}),a.jsx("ul",{className:"ru-rounds",children:n.rounds.map((g,h)=>a.jsxs("li",{className:"ru-rd",children:[a.jsx("b",{children:g.n}),a.jsx("span",{children:g.name}),g.count>0&&a.jsxs("em",{children:[g.count," вопр."]})]},h))})]}),r&&a.jsx("div",{className:"ru-stats",children:r.map(([g,h],M)=>a.jsxs("div",{className:"ru-st",children:[a.jsx("b",{className:String(g).length>5?"sm":"",children:g}),a.jsx("span",{children:h})]},M))})]}),s&&c&&a.jsxs(a.Fragment,{children:[a.jsx(ou,{rects:l,srcs:[c.src],fs:o}),c.caption&&a.jsx("div",{className:"ru-cap",style:{left:l[0].x,width:l[0].w,top:l[0].y+l[0].h+28},children:c.caption})]}),n.note&&a.jsx("div",{className:"ru-note",children:n.note})]})}const dm={crossword:"#ffd98a",standard:"#7ff2d8",jeopardy:"#c9b6ff",melody:"#8fc8ff",anagram:"#ffc27a"},um={sprint:{cls:"spA",emblem:kh},blitz:{cls:"bz bzC",mood:"calm",emblem:Bh},reveal:{cls:"rv rvA",emblem:Oh}};function hm({id:n}){if(n==="crossword")return a.jsxs("svg",{className:"em em-cw",viewBox:"0 0 290 270",width:"270","aria-hidden":!0,children:[a.jsx("path",{className:"vn vh",d:"M 4 184 L 284 184"}),a.jsx("path",{className:"vn vv",d:"M 90 14 L 90 262"}),[..."РОМАН"].map((c,l)=>a.jsxs("g",{className:"ce r",transform:`translate(${14+l*50} 162)`,children:[a.jsx("rect",{width:44,height:44,rx:"6"}),a.jsx("text",{x:44/2,y:44/2+1,children:c})]},"r"+l)),[..."ГЕРОЙ"].map((c,l)=>l===3?null:a.jsxs("g",{className:"ce c",transform:`translate(64 ${12+l*50})`,children:[a.jsx("rect",{width:44,height:44,rx:"6"}),a.jsx("text",{x:44/2,y:44/2+1,children:c})]},"c"+l))]});if(n==="standard")return a.jsx("svg",{className:"em em-q",viewBox:"0 40 220 220",width:"180","aria-hidden":!0,children:a.jsx("g",{transform:"translate(110 222)",children:a.jsxs("g",{className:"qb",children:[Array.from({length:8},(i,s)=>a.jsx("g",{transform:`rotate(${s*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-22",rx:"9",ry:"20"})},s)),a.jsx("circle",{r:"8"})]})})});if(n==="jeopardy")return a.jsx("svg",{className:"em em-jp",viewBox:"0 0 260 260",width:"240","aria-hidden":!0,children:a.jsxs("g",{transform:"translate(130 130)",children:[[["100",-45],["200",45],["300",135],["400",225]].map(([i,s],r)=>a.jsx("g",{transform:`rotate(${s})`,children:a.jsxs("g",{className:"jpt","data-i":r,children:[a.jsx("path",{d:"M 0 -26 C -34 -50 -38 -98 0 -112 C 38 -98 34 -50 0 -26 Z"}),a.jsx("g",{transform:"translate(0 -72)",children:a.jsx("text",{textAnchor:"middle",dominantBaseline:"middle",style:{transform:`rotate(${-s}deg)`},children:i})})]})},r)),a.jsx("circle",{r:"24",className:"jpc"})]})});if(n==="melody")return a.jsxs("svg",{className:"em em-ml",viewBox:"0 0 290 240",width:"270","aria-hidden":!0,children:[a.jsx("path",{className:"ms",d:"M 14 44 C 90 6 200 6 276 46"}),[60,145,230].map((i,s)=>a.jsx("g",{transform:`translate(${i} ${30+(s===1?-4:6)})`,children:a.jsxs("g",{className:"bell","data-i":s,children:[a.jsx("path",{className:"bs",d:"M 0 0 L 0 26"}),a.jsx("path",{className:"bc",d:"M -34 96 C -30 60 -18 34 0 30 C 18 34 30 60 34 96 C 20 90 -20 90 -34 96 Z"}),a.jsx("circle",{className:"bk",cy:"102",r:"7"})]})},s)),[[40,150],[250,120],[150,180]].map(([i,s],r)=>a.jsx("text",{className:"nt",x:i,y:s,"data-i":r,children:"♪"},r))]});const e="ЛЕТО",t=[2,0,3,1];return a.jsxs("svg",{className:"em em-an",viewBox:"0 0 270 230",width:"250","aria-hidden":!0,children:[[...e].map((i,s)=>a.jsx("path",{className:"cup",d:`M ${16+s*62} 168 C ${16+s*62+4} 196 ${16+s*62+22} 206 ${16+s*62+28} 206 C ${16+s*62+36} 206 ${16+s*62+52} 196 ${16+s*62+56} 168 C ${16+s*62+40} 178 ${16+s*62+16} 178 ${16+s*62} 168 Z`},s)),[...e].map((i,s)=>a.jsx("g",{transform:`translate(${44+s*62} 120)`,children:a.jsxs("g",{className:"sd","data-o":t[s],"data-i":s,children:[a.jsx("circle",{r:"25"}),a.jsx("text",{y:"2",children:i})]})},s))]})}function fm(n,e,t){jh(n,e);const i=.9;t==="crossword"&&n.fromTo(e(".em .vn"),{strokeDashoffset:300,opacity:1},{strokeDashoffset:0,duration:.9,stagger:.25,ease:"power2.out"},i).fromTo(e(".em .ce.r"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.3).fromTo(e(".em .ce.c"),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},i+.9),t==="standard"&&n.fromTo(e(".em .qb"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},i+.2),t==="jeopardy"&&n.fromTo(e(".em .jpt"),{scale:0,opacity:0},{scale:1,opacity:1,svgOrigin:"0 0",duration:.5,stagger:.18,ease:"back.out(2)"},i).to(e('.em .jpt[data-i="1"]'),{y:-22,duration:.6,ease:"sine.inOut",yoyo:!0,repeat:1},i+1.2),t==="melody"&&n.fromTo(e(".em .bell"),{rotation:-26,opacity:0},{rotation:0,opacity:1,svgOrigin:"0 0",duration:1.2,stagger:.25,ease:"elastic.out(1,0.35)"},i).fromTo(e(".em .nt"),{opacity:0,y:14},{opacity:1,y:-16,duration:.7,stagger:.2},i+.8),t==="anagram"&&n.fromTo(e(".em .sd"),{y:-150,opacity:0},{y:0,opacity:1,duration:.7,stagger:.16,ease:"bounce.out"},i).fromTo(e(".em .cup"),{opacity:0},{opacity:1,duration:.4,stagger:.1},i-.2)}function pm({kind:n,intro:e,onReady:t}){const i=um[n],s=om(e.titleLines),r=rm(s),o=`${n}|${JSON.stringify(e)}`,c=bs(),{root:l}=zd(t,(u,f)=>fm(u,f,n),null,[o]);F.useLayoutEffect(()=>{const u=l.current;if(!u)return;const f=u.querySelector(".s1-intro-main"),p=u.querySelector(".s1-intro-title"),m=u.querySelector(".s1-intro-rules");m&&Bc([...m.querySelectorAll(".t")],()=>m.offsetTop+m.offsetHeight<=1050,22);const x=m?m.offsetLeft:1880,v=()=>Math.max(0,...[...(p==null?void 0:p.querySelectorAll(".ln"))??[]].map(g=>[...g.children].reduce((h,M)=>h+M.offsetWidth,0)));f&&p&&Bc([p],()=>{const g=f.offsetLeft+f.clientWidth/2,h=i?Math.min(v(),f.clientWidth):v();return g+h/2<=x&&g-h/2>=20&&f.offsetTop+f.offsetHeight<=1050},40)},[o,c,l,i]);const d=a.jsx(zh,{intro:s===e.titleLines?e:{...e,titleLines:s},emblem:i?i.emblem:a.jsx(hm,{id:n})});return i?a.jsx(xn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:i.cls,moodOverride:i.mood,children:d}):a.jsx(xn,{rects:[{x:460,y:300,w:1e3,h:520}],n:null,rootRef:l,cls:`rv ri ri-${n}`,children:a.jsx("div",{style:{"--acc":dm[n],"--tfs":`${r}px`},children:d})})}const mm="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",xm=["","gold","silver","bronze"];function gm({v:n,rootRef:e,reveal:t}){const{rows:i,flip:s,cols:r}=n,o=i.length,c=r.length,l=cu(o,c),{big:d,rh:u,gap:f,y0:p,custom:m}=l,x=Array.from({length:c},(b,N)=>Math.max(0,...i.map(w=>w.scores[N]??0))),v=t!==void 0,g=b=>!v||b>=o-t,h=bs(),M=i.map(b=>b.name).join("|");F.useLayoutEffect(()=>{const b=e.current;b&&b.querySelectorAll(".bd-nm").forEach(N=>{N.style.fontSize=m?`${l.nameFs}px`:"";let w=parseFloat(getComputedStyle(N).fontSize)||27;for(;N.offsetHeight>u-4&&w>12;)w-=1,N.style.fontSize=`${w}px`})},[M,u,m,l.nameFs,h,e]);const S=[{x:200,y:20,w:1520,h:1040}],y=i.map((b,N)=>N>0&&i[N-1].place===b.place?N:-1).filter(b=>b>=0),E=b=>m?b:void 0;return a.jsxs(xn,{rects:S,n:null,rootRef:e,cls:`s5 bd bd-${n.kind}${d?" big":""}${v?" bd-game":""}${v&&t>=o?" all-in":""}`,children:[a.jsxs("div",{className:"bd-title",children:[a.jsx("b",{children:n.title}),a.jsx("span",{children:n.sub})]}),a.jsxs("div",{className:"bd-colh",style:{top:p-40},children:[r.map((b,N)=>a.jsx("i",{className:N===c-1&&s?"last":"",style:{left:m?l.brLeft+N*l.step:(d?790:760)+N*(d?76:58),width:m?l.berry:d?60:46,...m?{fontSize:l.colFs}:{}},children:b},N)),a.jsx("em",{children:"Σ"})]}),i.map((b,N)=>{const w=b.delta??0;return a.jsxs("div",{className:`bd-row${b.place<=3?" pod p"+b.place:""}${v&&g(N)?" is-in":""}`,"data-i":N,style:{top:p+N*(u+f),height:u,...m?{"--rh":`${u}px`}:{}},children:[a.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:mm})}),a.jsx("span",{className:`bd-med ${xm[b.place]??""}`,style:E({fontSize:l.medFs}),children:b.place}),a.jsx("span",{className:"bd-chip",style:w===0?{visibility:"hidden",...E({fontSize:Math.min(22,Math.round(u*.55))})}:E({fontSize:Math.min(22,Math.round(u*.55))}),children:w>0?`▲ ${w}`:`▼ ${-w}`}),a.jsx("span",{className:"bd-nm",style:{color:b.color},children:b.name}),a.jsx("span",{className:"bd-brs",style:E({left:l.brLeft,gap:l.step-l.berry}),children:Array.from({length:c},(T,I)=>{const R=b.scores[I]??0;return a.jsx("i",{className:`bd-bry${R===x[I]&&x[I]>0?" best":""}${R===0?" z":""}${s&&I===c-1?" last":""}`,style:E({width:l.berry,height:l.berry,fontSize:l.berryFs}),children:R},I)})}),a.jsx("span",{className:"bd-tot",style:E({fontSize:l.totFs}),children:s?a.jsxs(a.Fragment,{children:[a.jsx("b",{className:"a",children:b.prevSum??b.sum}),a.jsx("b",{className:"b",children:b.sum})]}):a.jsx("b",{children:b.sum})})]},b.id)}),y.map(b=>a.jsxs("svg",{className:`bd-knot${v&&g(b-1)?" is-in":""}`,style:{top:p+b*(u+f)-f-12,...m?{width:Math.min(70,u+4)}:{}},viewBox:"0 0 60 30","aria-hidden":!0,children:[a.jsx("path",{d:"M 6 4 C 20 4 18 26 30 26 C 42 26 40 4 54 4"}),a.jsx("circle",{cx:"30",cy:"15",r:"6"})]},b))]})}function ns({hue:n,o:e=1}){const t=`hsl(${n} 55% 74%)`,i=`hsl(${n} 40% 28%)`;return a.jsxs("svg",{className:"lb-fl",viewBox:"-90 -82 180 250","aria-hidden":!0,children:[a.jsx("path",{className:"stem",d:"M 0 56 C -10 100 10 130 0 164"}),a.jsx("path",{className:"lf",d:"M 0 112 C -30 100 -50 112 -56 126 C -34 130 -14 126 0 112 Z"}),a.jsx("path",{className:"lf",d:"M 0 128 C 30 114 50 124 58 138 C 34 144 14 140 0 128 Z"}),a.jsx("g",{transform:"translate(0 0)",children:a.jsxs("g",{className:"bl",style:{transform:`scale(${e})`},children:[Array.from({length:8},(s,r)=>a.jsx("g",{transform:`rotate(${r*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-36",rx:"19",ry:"38",style:{fill:t,stroke:i}})},r)),a.jsx("circle",{r:"17",className:"ct"})]})})]})}const Ls=n=>Math.sin(n*91.7+13.1)*43758.5453%1,_m=[32,352,205,150,270,12,185,48,320,95,228,0],ol=(n,e)=>n.length?n[e%n.length]:_m[e%12];function vm(n,e,t,i){const s=t.state;s==="last"&&n.fromTo(e(".fl-lab, .fl-q"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6,stagger:.15},.2).fromTo(e(".fl-ans .l"),{opacity:0,scale:.25,y:40},{opacity:1,scale:1,y:0,duration:.55,stagger:.13,ease:"back.out(2)"},1.1).fromTo(e(".fl-vine"),{strokeDashoffset:1200},{strokeDashoffset:0,duration:1.6,ease:"power1.inOut"},2).fromTo(e(".fl-dawn"),{opacity:0},{opacity:1,duration:2.4,ease:"power1.in"},2.4).fromTo(e(".fl-go"),{opacity:0,x:-20},{opacity:1,x:0,duration:.6},3.4),s==="antic"&&(n.fromTo(e(".fl-bud"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.6,stagger:.07,ease:"back.out(1.6)"},.2).fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.6).fromTo(e(".fl-orb"),{x:0,y:0,opacity:0},{opacity:1,x:r=>0*r,duration:.01},.8),e(".fl-orb").forEach((r,o)=>{const c=o/30*Math.PI*2,l=520+o%5*60;n.fromTo(r,{x:Math.cos(c)*l,y:Math.sin(c)*l*.5},{x:0,y:0,duration:2.6,ease:"power2.in"},1+o%10*.08)}),n.fromTo(e(".fl-pod"),{scale:.7},{scale:1.1,duration:3,ease:"power2.in"},1).fromTo(e(".fl-pod"),{rotation:-3},{rotation:3,duration:.12,yoyo:!0,repeat:15,ease:"none"},2.6).fromTo(e(".fl-flash"),{opacity:0},{opacity:.9,duration:.5,yoyo:!0,repeat:1},4.2)),s==="medals"&&(i===void 0?[2,1,0]:[i]).forEach((o,c)=>{const l=.5+c*1.5;n.fromTo(e(`.fl-md[data-k="${o}"] .stem`),{scaleY:0},{scaleY:1,duration:.7,ease:"power2.out",transformOrigin:"50% 100%"},l).fromTo(e(`.fl-md[data-k="${o}"] .bl`),{scale:.2},{scale:1,svgOrigin:"0 0",duration:.9,ease:"back.out(1.8)"},l+.5).fromTo(e(`.fl-md[data-k="${o}"] .disc, .fl-md[data-k="${o}"] .nm, .fl-md[data-k="${o}"] .pt`),{opacity:0,y:14},{opacity:1,y:0,duration:.55,stagger:.12},l+1.1)}),s==="retro"&&t.cards.forEach((r,o)=>{if(i!==void 0&&o!==i)return;const c=i===void 0?o:0;n.fromTo(e(`.fl-rc[data-i="${o}"]`),{opacity:0,y:40,scale:.9},{opacity:1,y:0,scale:1,duration:.6,ease:"back.out(1.5)"},.4+c*.7).fromTo(e(`.fl-rc[data-i="${o}"] .win`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.5},.8+c*.7)}),s==="winner"&&n.fromTo(e(".fl-rays"),{opacity:0,rotation:-30},{opacity:1,rotation:0,duration:2,ease:"power2.out"},.1).fromTo(e(".fl-big .stem"),{scaleY:0},{scaleY:1,duration:.8,ease:"power2.out",transformOrigin:"50% 100%"},.3).fromTo(e(".fl-big .bl"),{scale:.15},{scale:1,svgOrigin:"0 0",duration:1.6,ease:"back.out(1.5)"},.9).fromTo(e(".fl-w1"),{opacity:0,y:-14},{opacity:1,y:0,duration:.7},2).fromTo(e(".fl-w2 .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.04,ease:"back.out(1.8)"},2.3).fromTo(e(".fl-w3"),{opacity:0},{opacity:1,duration:.7},3.2).fromTo(e(".fl-pet"),{opacity:0,y:-80},{opacity:.95,y:r=>120+r%7*120,rotation:r=>r%2?160:-160,duration:3.4,stagger:.07,ease:"sine.out"},2.2),s==="party"&&(n.fromTo(e(".fl-lant"),{y:1200,opacity:0},{y:0,opacity:1,duration:3.6,stagger:.12,ease:"power2.out"},.2).fromTo(e(".fl-th .ch"),{opacity:0,y:36,rotation:-7},{opacity:1,y:0,rotation:0,duration:.6,stagger:.05,ease:"back.out(1.8)"},1).fromTo(e(".fl-pod3 > *"),{opacity:0,y:14},{opacity:1,y:0,duration:.5,stagger:.2},2.4),e(".fl-fw").forEach((r,o)=>n.fromTo(r,{scale:0,opacity:1},{scale:1,duration:1.1,ease:"power2.out"},1.2+o*.5).to(r,{opacity:0,duration:1.2},1.9+o*.5))),s==="break"&&n.fromTo(e(".fl-t1, .fl-t2"),{opacity:0,y:12},{opacity:1,y:0,duration:.6,stagger:.3},.2).fromTo(e(".fl-clock"),{opacity:0,scale:.8},{opacity:1,scale:1,duration:.8,ease:"back.out(1.6)"},.6)}const Qr=n=>n.split("").map((e,t)=>a.jsx("span",{className:"ch",children:e===" "?" ":e},t));function Mm({v:n,rootRef:e}){const t=n.state,i=t==="winner"||t==="party"||t==="medals"||t==="last",s="hues"in n?n.hues:[],r=s.join(","),o=F.useMemo(()=>Array.from({length:46},(u,f)=>({x:120+Math.abs(Ls(f))*1680,d:Math.abs(Ls(f+7))*3,s:.6+Math.abs(Ls(f+3))*.9,h:ol(s,f),y:90+Math.abs(Ls(f+11))*880})),[r]),c=bs(),l=JSON.stringify(n);F.useLayoutEffect(()=>{const u=e.current;if(!u)return;u.querySelectorAll(".fl-md").forEach(p=>{const m=p.querySelector(".nm"),x=p.querySelector(".pt");if(!m||!x)return;m.style.fontSize="";let v=parseFloat(getComputedStyle(m).fontSize)||38;for(;m.offsetTop+m.offsetHeight+50>1070&&v>16;)v-=2,m.style.fontSize=`${v}px`;const g=m.offsetTop+m.offsetHeight+8;x.offsetTop<g&&(x.style.top=`${g}px`)});const f=u.querySelector(".fl-w2");if(f){const p=f.style.fontSize;let m=parseFloat(p)||100;const x=f.querySelector(":scope > div")?[...f.querySelectorAll(":scope > div")]:[f],v=()=>Math.max(0,...x.map(g=>[...g.querySelectorAll(":scope > .ch")].reduce((h,M)=>h+M.offsetWidth,0)));for(;(v()>f.clientWidth||f.offsetHeight>170)&&m>30;)m-=4,f.style.fontSize=`${m}px`}},[l,c,e]);const d=[{x:300,y:200,w:1400,h:700}];return a.jsxs(xn,{rects:d,n:null,rootRef:e,cls:`s5 fl fl-${t}`,moodOverride:i?"warning":void 0,children:[n.state==="last"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-dawn"}),a.jsxs("div",{className:"fl-lab",style:{left:120,width:1500,top:120},children:["Последний ответ · раунд ",n.round," · вопрос ",n.q," из ",n.of]}),a.jsx("div",{className:"fl-q",style:{left:120,width:1500,top:180},children:n.text}),a.jsx("div",{className:"fl-ans",style:{left:120,width:1500,top:380},children:n.answer.toUpperCase().split("").map((u,f)=>a.jsx("span",{className:"l",children:u},f))}),a.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:a.jsx("path",{className:"fl-vine",d:"M 220 740 C 520 790 760 700 1020 750 S 1500 800 1780 740"})}),a.jsx("div",{className:"fl-go",children:"Подводим итоги →"})]}),n.state==="antic"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:90},children:n.title??"Подводим итоги"}),a.jsx("div",{className:"fl-t2",style:{left:300,width:1500,top:190},children:n.sub??"Скоро объявим победителей"}),n.hues.map((u,f)=>{const p=f/n.hues.length*Math.PI*2-Math.PI/2;return a.jsx("div",{className:"fl-bud",style:{left:1100+Math.cos(p)*640-40,top:590+Math.sin(p)*300-40},children:a.jsx(ns,{hue:u,o:.38})},f)}),a.jsx("div",{className:"fl-pod",style:{left:1010,top:490},children:a.jsx(ns,{hue:46,o:.5})}),Array.from({length:30},(u,f)=>a.jsx("i",{className:"fl-orb",style:{left:1091,top:581}},f)),a.jsx("div",{className:"fl-flash"}),n.clock&&a.jsx("div",{className:"fl-clock fl-clock-sm",children:n.clock})]}),n.state==="medals"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:50},children:"Награждение"}),n.slots.map(u=>{var v;const[f,p]=[[1100,250],[560,330],[1640,420]][u.k]??[1100,250],m=["gold","silver","bronze"][u.k],x=u.names.length>1||u.names.some(g=>g.name.length>20);return a.jsxs("div",{className:"fl-md","data-k":u.k,style:{left:f-200,top:0,width:400},children:[a.jsx("div",{className:"stem",style:{left:197,top:p+90,height:720-p}}),a.jsx("div",{className:"fl-fw1",style:{left:100,top:p-100},children:a.jsx(ns,{hue:((v=u.names[0])==null?void 0:v.hue)??46,o:1})}),a.jsx("div",{className:`disc ${m}`,style:{left:160,top:p-10},children:u.place}),a.jsx("div",{className:"nm",style:{top:800,color:u.names.length===1?u.names[0].color:void 0},children:u.names.length===1?u.names[0].name:u.names.map((g,h)=>a.jsx("div",{style:{color:g.color},children:g.name},h))}),a.jsxs("div",{className:"pt",style:{top:800+(x?118:70)},children:[u.sum," ",Jr(u.sum)]})]},u.k)})]}),n.state==="retro"&&(()=>{const u=tm(n.cards.length),f=n.cards.length!==6,p=[...new Set(u.map(m=>m.y))];return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:300,width:1500,top:p.length>1?40:60},children:"Победители раундов"}),a.jsx("svg",{className:"fl-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:p.map(m=>a.jsx("path",{className:"fl-limb",d:"M 70 380 C 500 340 1400 420 1850 360",transform:m!==400?`translate(0 ${m-400})`:void 0},m))}),n.cards.map((m,x)=>{var v,g;return x>=(n.shown??n.cards.length)?null:a.jsxs("div",{className:"fl-rc","data-i":x,style:{left:u[x].x,top:u[x].y,...f&&u[x].w!==280?{width:u[x].w}:{},...p.length>2?{minHeight:230}:{}},children:[a.jsx("i",{className:"cord"}),a.jsx("b",{className:"rn",children:m.n}),a.jsx("span",{className:"rname",children:m.name}),a.jsx("span",{className:"win",style:{color:(v=m.team)==null?void 0:v.color},children:((g=m.team)==null?void 0:g.name)??"—"}),a.jsxs("em",{children:[m.pts," ",Jr(m.pts)]})]},x)})]})})(),n.state==="winner"&&a.jsxs(a.Fragment,{children:[a.jsx("svg",{className:"fl-rays",viewBox:"-960 -540 1920 1080","aria-hidden":!0,children:Array.from({length:16},(u,f)=>a.jsx("path",{d:"M 0 0 L -60 -1200 L 60 -1200 Z",transform:`rotate(${f*22.5})`},f))}),a.jsx("div",{className:"fl-w1",style:{left:300,width:1500,top:60},children:n.names.length>1?"ПОБЕДИТЕЛИ":"ПОБЕДИТЕЛЬ"}),a.jsxs("div",{className:"fl-big",style:{left:770,top:150},children:[a.jsx("div",{className:"stem"}),a.jsx(ns,{hue:46,o:1})]}),a.jsx("div",{className:"fl-w2",style:{left:300,width:1500,top:700,fontSize:n.names.length>1||n.names.some(u=>u.name.length>20)?64:100},children:n.names.length===1?Qr(n.names[0].name):n.names.map((u,f)=>a.jsx("div",{children:Qr(u.name)},f))}),a.jsxs("div",{className:"fl-w3",style:{left:300,width:1500,top:880},children:[n.sum," ",Jr(n.sum)]}),o.map((u,f)=>a.jsx("i",{className:"fl-pet",style:{left:u.x,top:-40,"--h":u.h,transform:`scale(${u.s})`}},f))]}),n.state==="party"&&a.jsxs(a.Fragment,{children:[Array.from({length:5},(u,f)=>a.jsx("div",{className:"fl-fw",style:{left:260+f*350,top:180+f%2*150},children:Array.from({length:14},(p,m)=>a.jsx("i",{style:{transform:`rotate(${m*25.7}deg) translateY(-110px)`,background:Vi(ol(s,f*3+m))}},m))},f)),o.slice(0,26).map((u,f)=>a.jsx("div",{className:"fl-lant",style:{left:u.x,top:u.y,transform:`scale(${u.s*.9})`},children:a.jsx(ns,{hue:u.h,o:1})},f)),a.jsx("div",{className:"fl-th",style:{left:300,width:1500,top:380},children:Qr("Спасибо за игру!")}),a.jsx("div",{className:"fl-pod3",style:{left:300,width:1500,top:560},children:n.top.map((u,f)=>a.jsxs("span",{style:{color:u.color},children:[a.jsx("b",{children:f+1}),u.name]},f))})]}),n.state==="break"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"fl-t1",style:{left:210,width:1500,top:150},children:"Перерыв"}),a.jsx("div",{className:"fl-t2",style:{left:210,width:1500,top:270},children:n.sub}),a.jsx("div",{className:"fl-clock",children:n.clock})]})]})}const Is=n=>Math.abs(Math.sin(n*91.7+13.1)*43758.5453%1),ym=()=>Array.from({length:40},(n,e)=>({y:60+Is(e)*960,d:Is(e+5)*.5,s:.7+Is(e+9),r:Is(e+3)*360}));function bm({state:n,bits:e}){return a.jsxs(a.Fragment,{children:[n==="vine"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tr-veil"}),a.jsx("svg",{className:"tr-vine",viewBox:"0 0 1920 1080","aria-hidden":!0,children:Array.from({length:7},(t,i)=>a.jsx("path",{d:`M ${130+i*280} -20 C ${60+i*280} 260 ${230+i*280} 420 ${130+i*280} 560 S ${60+i*280} 860 ${150+i*280} 1100`},i))})]}),n==="wind"&&e.slice(0,26).map((t,i)=>a.jsx("i",{className:"tr-leaf",style:{top:t.y,transform:`scale(${t.s})`}},i)),n==="fly"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"tr-flash"}),Array.from({length:36},(t,i)=>a.jsx("i",{className:"tr-orb",style:{left:960,top:540}},i))]}),n==="petal"&&e.map((t,i)=>a.jsx("i",{className:"tr-pet",style:{top:t.y-140,"--h":i*37%360}},i)),n==="mist"&&[0,1,2,3].map(t=>a.jsx("div",{className:"tr-fog",style:{top:t*270}},t)),n==="bloom"&&a.jsxs("svg",{className:"tr-iris",viewBox:"-300 -300 600 600","aria-hidden":!0,children:[Array.from({length:8},(t,i)=>a.jsx("g",{transform:`rotate(${i*45})`,children:a.jsx("ellipse",{className:"p",cx:"0",cy:"-150",rx:"60",ry:"150"})},i)),a.jsx("circle",{r:"46",fill:"#f0c055"})]})]})}function wm(n,e,t,i){t==="vine"&&n.set(e(".tr-vine path"),{strokeDashoffset:0},0).set(e(".tr-veil"),{opacity:1},0).to(e(".tr-vine path"),{strokeDashoffset:-1400,duration:.7,stagger:.06,ease:"power2.in"},.1).to(e(".tr-veil"),{opacity:0,duration:.5},.2),t==="wind"&&n.fromTo(e(".tr-leaf"),{x:-400,opacity:0,rotation:s=>s*40},{x:2400,opacity:1,rotation:s=>s*40+540,duration:1.5,stagger:.03,ease:"power1.inOut"},0),t==="fly"&&(e(".tr-orb").forEach((s,r)=>n.fromTo(s,{x:0,y:0,opacity:1,scale:.4},{x:Math.cos(r)*(300+r%7*120),y:Math.sin(r)*(200+r%5*90),scale:1.2,duration:.9,ease:"power2.out"},0).to(s,{opacity:0,duration:.6},.8)),n.fromTo(e(".tr-flash"),{opacity:.95},{opacity:0,duration:.45},0)),t==="petal"&&n.fromTo(e(".tr-pet"),{x:-200,opacity:0},{x:s=>2100+s%4*80,opacity:1,y:s=>i[s].y+140,rotation:s=>i[s].r+500,duration:1.7,stagger:.025,ease:"sine.inOut"},0),t==="mist"&&n.set(e(".tr-fog"),{xPercent:0},0).to(e(".tr-fog"),{xPercent:110,duration:.8,stagger:.1,ease:"power2.in"},.1),t==="bloom"&&n.set(e(".tr-iris"),{scale:1,rotation:50},0).to(e(".tr-iris"),{scale:3.2,opacity:0,rotation:90,duration:.8,ease:"power2.out"},0)}function Sm({kind:n,onDone:e}){const t=F.useRef(null),i=F.useMemo(ym,[]),s=F.useRef(e);return s.current=e,F.useLayoutEffect(()=>{const r=ot.utils.selector(t),o=ot.timeline({onComplete:()=>s.current()});return wm(o,r,n,i),()=>{o.kill()}},[n,i]),a.jsx("div",{ref:t,className:`s5 tr tr-ov tr-${n}`,"aria-hidden":!0,children:a.jsx(bm,{state:n,bits:i})})}const uu=n=>{n.tl.play()};function Em({view:n}){return a.jsx("div",{className:"fo-screen",children:a.jsx(lm,{v:n,onReady:uu})})}function Tm({kind:n,intro:e}){return a.jsx("div",{className:"fo-screen",children:a.jsx(pm,{kind:n,intro:e,onReady:uu})})}function hu({view:n,reveal:e,flipKey:t}){const i=F.useRef(null);Zo(i,"in",(d,u)=>{d.fromTo(u(".bd-title"),{opacity:0,y:-14},{opacity:1,y:0,duration:.6},.1).fromTo(u(".bd-colh"),{opacity:0},{opacity:1,duration:.5},.4)});const s=n.rows.length,r=s>0&&e>=s,o=cu(s,n.cols.length),c=F.useRef(null),l=F.useRef(n.rows);return l.current=n.rows,F.useLayoutEffect(()=>{if(!r||!t||c.current===t||!i.current||(c.current=t,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const d=ot.utils.selector(i),u=ot.timeline({delay:.6});l.current.forEach((f,p)=>{const m=((f.prevIdx??p)-p)*(o.rh+o.gap);m&&u.fromTo(d(`.bd-row[data-i="${p}"]`),{y:m},{y:0,duration:1.3,ease:"power3.inOut",clearProps:"transform"},0)})},[r,t]),a.jsx("div",{className:"fo-screen",children:a.jsx(gm,{v:n,rootRef:i,reveal:e})})}function ki({view:n,step:e,only:t,onClick:i}){const s=F.useRef(null),r=F.useRef(n);return r.current=n,Zo(s,e,(o,c)=>vm(o,c,r.current,t)),a.jsx("div",{className:"fo-screen",onClick:i,children:a.jsx(Mm,{v:n,rootRef:s})})}function Am({hues:n,onDone:e}){const t=F.useRef(e);return t.current=e,F.useEffect(()=>{const i=setTimeout(()=>t.current(),5600);return()=>clearTimeout(i)},[]),a.jsx(ki,{view:{state:"antic",hues:n},step:"antic"})}function Rm({num:n,paper:e,startedAt:t,seconds:i,teams:s}){const r=F.useRef(null),o=jd(t,i,!0);Zo(r,"in",(f,p)=>{f.fromTo(p(".ru-title .ch"),{opacity:0,y:30,rotation:-6},{opacity:1,y:0,rotation:0,duration:.55,stagger:.05,ease:"back.out(1.8)"},.1).fromTo(p(".at5-sub"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},.5).fromTo(p(".at5-timer"),{clipPath:"inset(100% -40% 0 -40%)"},{clipPath:"inset(0% -40% 0 -40%)",duration:1.3,ease:"power2.out"},.2).fromTo(p(".at5-t"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.05},.8)});const c=im((s==null?void 0:s.length)??0),l=bs(),d=(s??[]).map(f=>f.name).join("|");F.useLayoutEffect(()=>{var f;(f=r.current)==null||f.querySelectorAll(".at5-t .nm").forEach(p=>{p.style.fontSize="";const m=p.parentElement;let x=parseFloat(getComputedStyle(p).fontSize)||30;for(;p.offsetHeight>m.clientHeight-6&&x>12;)x-=1,p.style.fontSize=`${x}px`})},[d,l,c.rowH,c.fz]);const u=e?"Сдавайте бланки":"Отвечайте!";return a.jsx("div",{className:"fo-screen",children:a.jsxs(xn,{rects:e?[{x:560,y:160,w:800,h:880}]:[{x:60,y:30,w:600,h:1e3},{x:680,y:220,w:1200,h:830}],n:t?o.left:null,rootRef:r,cls:`s5 ru at5${e?" paper":""}`,children:[a.jsx("h1",{className:"ru-title",children:u.split("").map((f,p)=>a.jsx("span",{className:"ch",children:f===" "?" ":f},p))}),a.jsxs("div",{className:"at5-sub",children:["Раунд ",n," · ",e?"передайте бланки ведущему":"капитаны отправляют ответы с телефонов"]}),a.jsx("div",{className:"at5-timer",children:a.jsx(Gh,{n:o.left,total:i,size:e?420:380,seeds:24,stem:e?530:585})}),s&&a.jsx("ul",{className:"at5-teams",style:{gridTemplateColumns:`repeat(${c.cols}, 1fr)`,gridAutoRows:c.rowH,"--fz":`${c.fz}px`},children:s.map(f=>a.jsxs("li",{className:`at5-t${f.done?" done":""}`,children:[a.jsx("span",{className:"nm",style:{color:f.color},children:f.name}),a.jsxs("em",{children:[f.got,"/",f.total]})]},f.id))})]})})}function Cm({q:n,roundName:e,qno:t,seconds:i}){const s=F.useMemo(()=>nu(n,st,""),[n.id,n.question_text,JSON.stringify(n.media),JSON.stringify(n.answer)]);return a.jsx("div",{className:"fo-screen",children:a.jsx(iu,{q:s,roundName:e,qno:t,startedAt:null,seconds:i,reveal:!1,calm:!0,from:"D"})})}function Nm({on:n,phase:e}){const t=F.useRef(e),[i,s]=F.useState(null);F.useLayoutEffect(()=>{const o=n?nm(t.current,e):null;t.current=e,o&&(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches||s(c=>({kind:o,n:((c==null?void 0:c.n)??0)+1})))},[n,e]);const r=F.useCallback(()=>s(null),[]);return!n||!i?null:a.jsx(Sm,{kind:i.kind,onDone:r},i.n)}function Pm({teams:n,paper:e}){const t=qf(n.length);if(t.mode==="invite")return a.jsxs("div",{className:"bk-teams is-invite",children:[a.jsx("div",{className:"bk-teams-head",children:a.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"})}),a.jsx("p",{className:"bk-invite-big",children:"Ждём первую команду"}),a.jsx("p",{className:"bk-invite-sub",children:e?"Ведущий впишет названия — они появятся на этой странице":"Отсканируйте код слева — название вашей команды появится здесь"})]});const i=n.length,s=i<=4?1:i<=16?2:3,r=Math.ceil(i/s),o=600,c=8,l=Math.max(52,Math.min(s===1?150:120,Math.floor((o-c*(r-1))/r))),d=i>s*8?n.slice(0,s*8-1):n,u=i-d.length;return a.jsxs("div",{className:`bk-teams is-${t.mode} bk-tcards`,style:{"--cols":s,"--per":r,"--ch":l},children:[a.jsxs("div",{className:"bk-teams-head",children:[a.jsx("span",{children:"КОМАНДЫ ЗА СТОЛОМ"}),a.jsx("b",{children:n.length})]}),a.jsxs("ol",{className:"bk-teams-grid bk-tc-grid",style:{gridTemplateColumns:`repeat(${s}, minmax(0, 1fr))`,gridAutoFlow:"row",gridTemplateRows:"none",gap:`${c}px 14px`,alignContent:"start"},children:[d.map(f=>a.jsx("li",{className:"bk-tc-item",children:a.jsx(Ki,{scene:!0,name:f.name,ch:l,color:f.color,icon:f.icon,away:!f.alive})},f.id)),u>0&&a.jsxs("li",{className:"bk-tc-item bk-tc-more",children:["+",u," ещё"]})]})]})}function Lm(){return a.jsx("div",{className:"bk-ribbon","aria-hidden":"true"})}function Im({paper:n}){return n?a.jsxs("div",{className:`bk-invite${n?" is-paper":""}`,children:[a.jsx("p",{className:"bk-invite-title",children:"Добро пожаловать!"}),a.jsx("p",{className:"bk-invite-text",children:"Бланки — на столах. Впишите название команды и передайте ведущему."})]}):null}function Dm({lit:n,children:e}){return a.jsxs("div",{className:`bk-qr${n?" is-lit":""}`,children:[a.jsx("div",{className:"bk-qr-card"}),a.jsx("div",{className:"bk-qr-tile",children:e})]})}function Fm({theme:n,teams:e,playerUrl:t,showQr:i,lit:s}){return n==="ny_book"?a.jsxs(a.Fragment,{children:[a.jsxs(Cs,{where:Jc,children:[a.jsx(Lm,{}),a.jsx(Pm,{teams:e,paper:!i}),a.jsx(Im,{paper:!i})]}),i&&a.jsx(Cs,{where:Qc,children:a.jsx(Dm,{lit:s,children:a.jsx(vr,{value:t,quiet:!0,ink:"#2a1a12",title:"QR для подключения",className:"ny-qr-svg"})})})]}):a.jsxs(a.Fragment,{children:[e.length>0&&a.jsx(Cs,{where:Jc,children:a.jsx(Yf,{teams:e})}),i&&a.jsx(Cs,{where:Qc,children:a.jsx(Kf,{lit:s,children:a.jsx(vr,{value:t,quiet:!0,ink:"#0b1735",title:"QR для подключения",className:"ny-qr-svg"})})})]})}const Um={1:["#f6d56a","#b8861b","#7b5410"],2:["#eef2f6","#9aa7b4","#5b6671"],3:["#ecae7a","#a8612c","#6b3a17"]};function sc({place:n}){const[e,t,i]=Um[n],s=`fm${n}`;let r="";for(let o=0;o<10;o++){const c=o*Math.PI/5-Math.PI/2,l=o%2?7:17;r+=`${o?"L":"M"}${(50+Math.cos(c)*l).toFixed(1)} ${(54+Math.sin(c)*l).toFixed(1)}`}return a.jsxs("svg",{className:`fin-medal m${n}`,viewBox:"0 0 100 124","aria-hidden":"true",children:[a.jsx("defs",{children:a.jsxs("radialGradient",{id:s,cx:"35%",cy:"30%",children:[a.jsx("stop",{offset:"0",stopColor:e}),a.jsx("stop",{offset:".6",stopColor:t}),a.jsx("stop",{offset:"1",stopColor:i})]})}),a.jsx("path",{d:"M30 56 L18 120 L40 108 L50 123 L60 108 L82 120 L70 56Z",fill:"#b3263a",stroke:"#7a1626",strokeWidth:"2"}),a.jsx("circle",{cx:"50",cy:"48",r:"40",fill:`url(#${s})`,stroke:i,strokeWidth:"3"}),a.jsx("circle",{cx:"50",cy:"48",r:"31",fill:"none",stroke:"rgba(255,255,255,.55)",strokeWidth:"2"}),a.jsx("path",{d:`${r}Z`,transform:"translate(0 -6)",fill:"rgba(255,255,255,.92)"})]})}function xi(n){if(!Number.isFinite(n))return"0";const e=Math.round(n*100)/100;return String(Object.is(e,-0)?0:e)}function Om(n){if(n==null||!Number.isFinite(n))return null;const e=Math.round(n*100)/100;return e===0?{text:"0",kind:"zero"}:e>0?{text:`+${xi(e)}`,kind:"up"}:{text:`−${xi(-e)}`,kind:"dn"}}const Bm=n=>n<=5?"l":n<=10?"m":"s";function km(n){return{cols:2,perCol:Math.max(1,Math.ceil(n/2))}}function zm(n){const e=n.slice(0,3),t=n.slice(3),i=e.length===3?[e[1],e[0],e[2]]:e.length===2?[e[1],e[0]]:e;return{podium:e,rest:t,podiumOrder:i,size:Bm(n.length),list:km(t.length)}}function fu({name:n,icon:e,color:t,hi:i=.56,lo:s=.26,className:r=""}){const{text:o,onFit:c}=Hh(n,()=>Vh*Gd({w:window.innerWidth,h:window.innerHeight})),l=qn([o,i,s],{onFit:c,range:()=>{var u,f;const d=((f=(u=l.current)==null?void 0:u.parentElement)==null?void 0:f.clientHeight)??0;return{min:Math.max(9,d*s),max:Math.max(12,d*i)}}});return F.useLayoutEffect(()=>{const d=l.current,u=d==null?void 0:d.closest(".bkr-line");if(!d||!u)return;const f=()=>u.toggleAttribute("data-two",d.offsetHeight>parseFloat(getComputedStyle(d).lineHeight)*1.5);f();const p=new ResizeObserver(f);return p.observe(d),()=>p.disconnect()},[n]),a.jsxs("span",{className:`bkr-who${r?" "+r:""}`,children:[e&&a.jsx(fi,{className:"bkr-mark",icon:e,color:t}),a.jsx("span",{className:"bkr-nmbox",children:a.jsx("span",{className:"bkr-nm",ref:l,children:o})})]})}function jm({place:n,children:e}){return a.jsx("span",{className:`bkr-seal s${n}`,children:e})}function pu({delta:n}){const e=Om(n);return e?a.jsx("span",{className:`bkr-chip ${e.kind}`,children:e.text}):a.jsx("span",{className:"bkr-chip none","aria-hidden":"true"})}function Gm({kicker:n,title:e}){return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"bkr-kicker",children:n}),a.jsx("h2",{className:"bkr-h1",children:e})]})}function Hm({rows:n,plan:e,revealedFrom:t,total:i,delta:s,label:r}){return n.length===0?null:a.jsxs("div",{className:"bkr-rest",style:{"--rows":e.perCol,"--cols":e.cols},children:[r&&a.jsx("div",{className:"bkr-rest-label",children:r}),a.jsx("div",{className:"bkr-listbox",children:a.jsx("div",{className:"bkr-list",children:n.map((o,c)=>a.jsx("div",{className:`bkr-row ${t(c)?"is-in":"is-veiled"}`,children:a.jsxs("div",{className:"bkr-line",children:[a.jsx("span",{className:"bkr-place",children:o.place}),a.jsx(fu,{name:o.team.name,icon:o.team.icon,color:o.team.color,hi:.6,lo:.3}),a.jsx("span",{className:"bkr-score",children:xi(i(o))}),s&&a.jsx(pu,{delta:s(o)})]})},o.team.id))})})]})}function Vm({rows:n,revealed:e,total:t,delta:i,actions:s}){const r=zm(n),o=n.length,c=d=>n.indexOf(d),l=d=>d>=o-e;return a.jsxs("div",{className:"host-screen bkr-screen bkr-interim","data-size":r.size,"data-teams":o,children:[a.jsx(Gm,{kicker:"ПОЛОЖЕНИЕ КОМАНД",title:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),a.jsx("div",{className:"bkr-podium",children:r.podiumOrder.map(d=>a.jsxs("div",{className:`bkr-pod p${d.place} ${l(c(d))?"is-in":"is-veiled"}${c(d)===0?" is-lead":""}`,children:[a.jsx(sc,{place:Math.min(3,Math.max(1,d.place))}),a.jsx(fu,{name:d.team.name,icon:d.team.icon,color:d.team.color,hi:.55,lo:.26,className:"bkr-pod-who"}),a.jsxs("span",{className:"bkr-pod-sum",children:[a.jsx(jm,{place:d.place,children:xi(t(d))}),a.jsx(pu,{delta:i(d)})]})]},d.team.id))}),a.jsx(Hm,{rows:r.rest,plan:r.list,revealedFrom:d=>l(d+3),total:t,delta:i,label:r.rest.length>0&&r.size!=="s"?"ОСТАЛЬНЫЕ КОМАНДЫ":void 0}),a.jsx("div",{className:"host-actions",children:s})]})}function Wm({value:n,ms:e}){const[t,i]=F.useState(n),s=F.useRef(n);return F.useEffect(()=>{var u;const r=s.current,o=typeof window<"u"&&((u=window.matchMedia)==null?void 0:u.call(window,"(prefers-reduced-motion: reduce)").matches);if(n==null||r==null||o||r===n){s.current=n,i(n);return}const c=performance.now();let l=0;const d=()=>{const f=Math.min(1,(performance.now()-c)/e),p=f>=1?n:Math.round(r+(n-r)*(1-Math.pow(1-f,2)));s.current=p,i(p),f<1&&(l=requestAnimationFrame(d))};return l=requestAnimationFrame(d),()=>cancelAnimationFrame(l)},[n,e]),a.jsx(a.Fragment,{children:t==null?"?":xi(t)})}function $m({name:n}){const e=qn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.12),max:Math.max(12,t*.6)}}});return F.useLayoutEffect(()=>{const t=e.current,i=t==null?void 0:t.closest(".bkf-row");if(!t||!i)return;const s=()=>i.toggleAttribute("data-two",t.offsetHeight>parseFloat(getComputedStyle(t).lineHeight)*1.5);s();const r=new ResizeObserver(s);return r.observe(t),()=>r.disconnect()},[n]),a.jsx("span",{className:"bkf-nmbox",children:a.jsx("span",{className:"bkf-nm",ref:e,children:n})})}function Xm({name:n}){const e=qn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(8,t*.1),max:Math.max(12,t*.6)}}});return a.jsx("span",{className:"bkf-tnbox",children:a.jsx("span",{className:"bkf-tnm",ref:e,children:n})})}const qm=Array.from({length:10},(n,e)=>e);function Ym({team:n,r:e}){return a.jsxs("div",{className:"bkf-row","data-tone":e.tone,"data-drum":e.drum?"1":void 0,style:{"--slot":e.slot,"--f":e.frac},children:[a.jsx("span",{className:"bkf-rk",children:e.rank??"·"}),a.jsxs("div",{className:"bkf-fill",children:[a.jsxs("span",{className:"bkf-art","aria-hidden":"true",children:[a.jsx("span",{className:"bkf-capl"}),a.jsx("span",{className:"bkf-mid",children:qm.map(t=>a.jsx("i",{},t))}),a.jsx("span",{className:"bkf-capr"})]}),a.jsx(fi,{className:"bkf-mark",icon:n.icon,color:n.color}),a.jsx($m,{name:n.name}),e.delta&&a.jsxs("span",{className:`bkf-delta ${e.delta.kind}`,children:[e.delta.text,e.delta.sub&&a.jsx("small",{children:e.delta.sub})]},e.delta.key),a.jsx("span",{className:"bkf-sc",children:a.jsx(Wm,{value:e.score,ms:lp.grow})})]})]})}function Km({text:n}){const e=qn([n],{range:()=>{var i,s;const t=((s=(i=e.current)==null?void 0:i.parentElement)==null?void 0:s.clientHeight)??0;return{min:Math.max(14,t*.3),max:Math.max(20,t*.8)}}});return a.jsx("div",{className:"bkf-labelbox",children:a.jsx("h2",{className:"bkf-label",ref:e,children:n||" "})})}function Zm({plan:n,step:e,teams:t,onDone:i,actions:s}){const r=F.useMemo(()=>new Map(t.map(m=>[m.id,m])),[t]),[o,c]=F.useState(()=>$r(n,e)),l=F.useRef(i);l.current=i,F.useLayoutEffect(()=>{const m=cp(n,e);c($r(n,e));const x=m.frames.map(v=>window.setTimeout(()=>c(v),v.at));return x.push(window.setTimeout(()=>l.current(e),m.durationMs)),()=>x.forEach(v=>window.clearTimeout(v))},[n,e]);const d=n.teamIds.every(m=>o.rows[m])?o:$r(n,e),u=n.teamIds.length,f=n.steps[Math.min(e,n.steps.length-1)].kind==="race"||d.table,p=u<=6?"l":u<=8?"m":"s";return a.jsxs("div",{className:"host-screen bkr-screen bkf-screen","data-teams":u,"data-size":p,"data-table":d.table?"1":void 0,"data-flash":d.flash?"1":void 0,children:[a.jsx("span",{className:"bkf-vig","data-on":d.vig?"1":void 0,"aria-hidden":"true"}),d.flash&&a.jsx("span",{className:"bkf-flash","aria-hidden":"true"}),f&&a.jsx(Km,{text:d.label}),a.jsx("div",{className:"bkf-pips","aria-hidden":"true",children:d.pips.map((m,x)=>a.jsx("span",{className:`bkf-pip ${m.state}`,children:m.state==="secret"?"?":m.label},x))}),a.jsxs("div",{className:"bkf-stage",style:{"--n":u},children:[a.jsx("div",{className:"bkf-rows","data-hidden":d.table?"1":void 0,children:n.teamIds.map(m=>{const x=r.get(m);return x?a.jsx(Ym,{team:x,r:d.rows[m]},m):null})}),a.jsx("div",{className:"bkf-tblwrap","data-on":d.table?"1":void 0,children:a.jsxs("table",{className:"bkf-table",style:{"--n":u+1},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"n",children:"КОМАНДА"}),n.table.cols.map(m=>a.jsxs("th",{children:["Р",m.num]},m.idx)),a.jsx("th",{className:"t",children:"ИТОГО"})]})}),a.jsx("tbody",{children:n.table.rows.map(m=>{const x=r.get(m.id);return a.jsxs("tr",{className:n.place.get(m.id)===1?"w":void 0,children:[a.jsx("td",{className:"n",children:a.jsxs("span",{className:"bkf-tn",children:[x&&a.jsx(fi,{className:"bkf-tmark",icon:x.icon,color:x.color}),a.jsx(Xm,{name:(x==null?void 0:x.name)??""})]})}),m.parts.map((v,g)=>a.jsx("td",{className:m.best[g]?"best":void 0,children:xi(v)},g)),a.jsx("td",{className:"t",children:xi(m.total)})]},m.id)})})]})})]}),a.jsx("div",{className:"host-actions",children:s})]})}function Jm(n){const e=Math.max(1,Math.floor(n));return e===1?{cols:1,ch:120,fs:32,cell:560}:e===2?{cols:2,ch:110,fs:30,cell:430}:e===3?{cols:3,ch:96,fs:26,cell:296}:e===4?{cols:2,ch:92,fs:26,cell:430}:e<=6?{cols:3,ch:84,fs:25,cell:0}:e<=8?{cols:4,ch:76,fs:22,cell:0}:e===9?{cols:3,ch:66,fs:21,cell:0}:e<=12?{cols:4,ch:62,fs:20,cell:0}:e<=18?{cols:6,ch:50,fs:19,cell:0,tight:!0}:{cols:6,ch:44,fs:17,cell:0,tight:!0}}function Qm(n){const e=n%10,t=n%100;return e===1&&t!==11?"команда":e>=2&&e<=4&&(t<12||t>14)?"команды":"команд"}function e0({groups:n,onClose:e}){const t=n.reduce((r,o)=>r+o.length,0),i=Jm(n.length),s=F.useRef(null);return F.useEffect(()=>{const r=s.current,o=r==null?void 0:r.firstElementChild;if(!r||!o)return;const c=Math.max(.5,11/i.fs),l=()=>{let u=1;for(o.style.setProperty("--gm-k","1");r.scrollHeight>r.clientHeight+2&&u>c+.001;)u=Math.max(c,u-.04),o.style.setProperty("--gm-k",u.toFixed(2));r.dataset.over=r.scrollHeight>r.clientHeight+2?"1":"0"};l();const d=typeof ResizeObserver<"u"?new ResizeObserver(l):null;return d==null||d.observe(r),window.addEventListener("resize",l),()=>{d==null||d.disconnect(),window.removeEventListener("resize",l)}},[n,i.fs]),a.jsxs(Wh,{theme:"ny_book",kind:"grp",load:"l",onClose:e,children:[a.jsxs("div",{className:"bk-gm-head",children:[a.jsxs("div",{className:"bk-gm-titles",children:[a.jsx("h2",{className:"bk-gm-title",children:"СОСТАВЫ КОМАНД"}),a.jsxs("span",{className:"bk-gm-sum",children:[n.length," ",Qm(n.length)," · ",t," чел."]})]}),a.jsx("button",{className:"bk-gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),a.jsx("div",{className:"bk-gm-scroll",ref:s,children:a.jsx("div",{className:"bk-gm-grid","data-count":n.length,style:{"--gm-cols":i.cols,"--gm-fs":i.fs,"--gm-cw":i.cell?`calc(${i.cell} * var(--u))`:"1fr",...i.tight?{"--gm-gy":8,"--gm-in":4,"--gm-pb":6}:{}},children:n.map((r,o)=>a.jsxs("div",{className:"bk-gm-team",children:[a.jsx(Ki,{name:`Команда ${o+1}`,ch:i.ch,color:_r(o)}),r.length?a.jsx("p",{className:"bk-gm-players",children:r.map((c,l)=>a.jsx("span",{className:"bk-gm-p",children:$h(c,!0)},l))}):a.jsx("p",{className:"bk-gm-players is-empty",children:"состав пока пуст"})]},o))})})]})}function t0(n){const e=Math.max(0,Math.floor(n));return e===0?{cols:1,ch:0,timer:330,title:150,width:0}:e===1?{cols:1,ch:190,timer:300,title:140,width:760}:e===2?{cols:2,ch:170,timer:300,title:140,width:1400}:e===3?{cols:3,ch:160,timer:290,title:130,width:1500}:e===4?{cols:2,ch:150,timer:270,title:130,width:1300}:e<=6?{cols:3,ch:140,timer:250,title:120,width:1500}:e<=8?{cols:3,ch:124,timer:230,title:110,width:1500}:e<=12?{cols:3,ch:100,timer:200,title:100,width:1500}:e<=16?{cols:4,ch:100,timer:180,title:90,width:1500}:e<=20?{cols:4,ch:90,timer:150,title:80,width:1560}:e<=24?{cols:4,ch:80,timer:130,title:70,width:1560}:{cols:6,ch:56,timer:120,title:66,width:1560}}function cl({lines:n,size:e="lg"}){const t=F.useMemo(()=>n.map(l=>Xh(l)),[n]),[i,s]=e==="lg"?[30,132]:[30,64],[r,o]=F.useState(0);F.useEffect(()=>{const l=[window.setTimeout(()=>o(1),400),window.setTimeout(()=>o(2),1600)];return()=>l.forEach(clearTimeout)},[]);const c=qn([t.join("|"),e,r],{range:()=>{const l=Gd({w:window.innerWidth,h:window.innerHeight});return{min:i*l,max:s*l}}});return a.jsxs("div",{className:`bk-rt bk-rt-${e}`,children:[a.jsx("div",{className:"bk-rt-box",children:a.jsx("div",{ref:c,className:"bk-rt-h",role:"heading","aria-level":1,lang:"ru",children:t.map((l,d)=>a.jsxs("span",{className:"bk-rt-line",children:[l,a.jsx("br",{})]},d))})}),a.jsxs("div",{className:"bk-rt-rule","aria-hidden":"true",children:[a.jsx("i",{}),a.jsx("b",{children:"❖"}),a.jsx("i",{})]})]})}const mu="qp-fx-enabled",n0=4e3,i0={classic:520,potter:700};function s0(){try{const n=localStorage.getItem(mu);return n===null?!0:n==="1"}catch{return!0}}function r0(n){try{localStorage.setItem(mu,n?"1":"0")}catch{}}function a0(){return typeof location<"u"&&location.href.includes("nofx=1")}function o0({theme:n,trigger:e,hud:t}){const[i,s]=F.useState(s0),r=F.useRef(null),o=F.useRef(0),[c,l]=F.useState(null);F.useEffect(()=>(document.documentElement.classList.toggle("fx-force-motion",i),()=>{document.documentElement.classList.remove("fx-force-motion")}),[i]),F.useEffect(()=>{const u=r.current===null;if(r.current=e,u||!i||n==="new_year"||a0())return;const f=Date.now();f-o.current<n0||(o.current=f,l(f))},[e]),F.useEffect(()=>{if(c===null)return;const u=(i0[n]??300)+50,f=setTimeout(()=>l(null),u);return()=>clearTimeout(f)},[c,n]);const d=n==="classic"||n==="potter";return a.jsxs(a.Fragment,{children:[d&&a.jsx("button",{type:"button",className:"fx-toggle","aria-pressed":i,title:i?"Эффекты перехода включены — выключить":"Эффекты перехода выключены — включить",onClick:()=>s(u=>{const f=!u;return r0(f),f}),children:"✨"}),c!==null&&n==="classic"&&a.jsx(l0,{},c),c!==null&&n==="potter"&&a.jsx(d0,{},c),n==="classic"&&t&&a.jsx(c0,{label:t},t)]})}function c0({label:n}){const[e,t]=F.useState(()=>90+Math.floor(Math.random()*10));return F.useEffect(()=>{const i=setInterval(()=>t(90+Math.floor(Math.random()*10)),1400);return()=>clearInterval(i)},[]),a.jsxs("div",{className:"fx-hud","aria-hidden":"true",children:["SYS://",n," · SIG ",e,"%"]})}function l0(){return a.jsxs("div",{className:"fx-flash fx-cyber","aria-hidden":"true",children:[a.jsx("span",{className:"fx-beam"}),a.jsx("span",{className:"fx-rgb"})]})}function d0(){const n=Array.from({length:22},(e,t)=>t);return a.jsx("div",{className:"fx-flash fx-potter","aria-hidden":"true",children:n.map(e=>a.jsx("span",{className:"fx-mote",style:{"--a":`${Math.round(e/n.length*360)}deg`,"--d":`${40+e%5*16}px`,animationDelay:`${e%4*.015}s`}},e))})}const ll=["🥇","🥈","🥉"];function eo({theme:n,place:e}){return n==="classic"?a.jsx(u0,{place:e}):n==="potter"?a.jsx(f0,{place:e}):n==="new_year"?a.jsx(h0,{place:e}):n==="ny_book"?a.jsx(sc,{place:e>=1&&e<=3?e:3}):a.jsx("span",{className:"award-emoji",children:ll[e-1]??ll[2]})}function u0({place:n}){return a.jsxs("div",{className:`award-hex p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"ah-orbit"}),a.jsx("span",{className:"ah-face",children:a.jsx("b",{children:n})})]})}function h0({place:n}){return a.jsxs("div",{className:`award-bauble p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"ab-cap"}),a.jsxs("span",{className:"ab-ball",children:[a.jsx("span",{className:"ab-shine"}),a.jsx("b",{children:n})]})]})}function f0({place:n}){return a.jsxs("div",{className:`award-merlin p${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"am-ribbon"}),a.jsxs("span",{className:"am-disc",children:[a.jsx("span",{className:"am-shine"}),a.jsx("b",{children:n})]})]})}function p0(n){return[...n].sort((e,t)=>{const i=e.created_at?Date.parse(e.created_at):0,s=t.created_at?Date.parse(t.created_at):0;return i!==s?i-s:e.id<t.id?-1:e.id>t.id?1:0})}function ea({rules:n,delay:e,minScale:t=.5}){const i=qn([n.join("|")],{items:".rule-item",minScale:t});return a.jsxs("div",{className:"rules-frame","data-count":n.length,children:[a.jsx("div",{className:"rules-frame-label",children:"ПРАВИЛА"}),a.jsx("div",{className:"rules-fit",children:a.jsx("div",{className:"rules-body",ref:i,children:n.map((s,r)=>a.jsxs("div",{className:"rule-item",style:{animationDelay:`${e(r)}s`},children:[a.jsx("span",{className:"idx",children:String(r+1).padStart(2,"0")}),s]},r))})})]})}function dl({path:n}){const[e]=F.useState(()=>Hn(n)),t=F.useRef(null);return F.useEffect(()=>{const i=t.current;return i?gr(i,"правила раунда"):void 0},[]),a.jsx("audio",{ref:t,autoPlay:!0,src:e})}const m0=25e3,x0=3,Kn=new Map;function g0(){const n=globalThis;return n.OfflineAudioContext??n.webkitOfflineAudioContext??null}async function _0(n){var o;const e=g0();if(!e)return{ok:!1,reason:"unsupported"};let t;const i=new AbortController,s=setTimeout(()=>i.abort(),m0);try{const c=await fetch(n,{signal:i.signal});if(!c.ok)return{ok:!1,reason:"network"};const l=Number(c.headers.get("content-length"));if(l&&Xr({bytes:l})){try{await((o=c.body)==null?void 0:o.cancel())}catch{}return{ok:!1,reason:"too_big"}}t=await c.arrayBuffer()}catch{return{ok:!1,reason:"network"}}finally{clearTimeout(s)}const r=Xr({bytes:t.byteLength});if(r)return{ok:!1,reason:r};try{const c=await new e(2,1,44100).decodeAudioData(t),l=Xr({durationSec:c.duration});if(l)return{ok:!1,reason:l};const d=[];for(let f=0;f<c.numberOfChannels;f++)d.push(c.getChannelData(f));const u=dp(up(d),c.sampleRate);return{ok:!0,url:URL.createObjectURL(new Blob([u],{type:"audio/wav"}))}}catch{return{ok:!1,reason:"decode"}}}function xu(n,e){const t=Kn.get(n);if(t)return t;const i=_0(e);for(Kn.set(n,i),i.then(s=>{s.ok||Kn.delete(n)});Kn.size>x0;){const s=Kn.keys().next().value,r=Kn.get(s);Kn.delete(s),r==null||r.then(o=>{o.ok&&URL.revokeObjectURL(o.url)})}return i}const v0=15e3;async function M0(n){const e=n.prepare??xu;let t;const i=new Promise(o=>{t=setTimeout(()=>o({ok:!1,reason:"network"}),n.waitMs??v0)});let s;try{s=await Promise.race([e(n.path,n.src),i])}finally{clearTimeout(t)}if(n.isCancelled())return;if(!s.ok){n.report({state:"failed",reason:s.reason});return}const r=Kt();r.src=s.url,n.onAudio(r),n.report({state:"ok"}),r.play().then(()=>{if(n.isCancelled())try{r.pause(),r.src=""}catch{}}).catch(()=>{})}const ul=/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i;function Ds(n,e=0){const t=[];return e===0&&n.rules_audio&&t.push(n.rules_audio),n.mechanic==="melody_duel"||n.mechanic==="maze"||n.questions.filter(i=>!i.hidden).forEach((i,s)=>{if(s<e)return;const r=i.media;if(r){r.voice&&t.push(r.voice);for(const o of r.question??[])ul.test(o)&&t.push(o);for(const o of r.answer??[])ul.test(o)&&t.push(o)}}),t}function y0(n,e,t){const i=n.rounds,s=Math.min(Math.max(e,0),Math.max(i.length-1,0)),r=[];i[s]&&r.push(...Ds(i[s],t));for(let o=s+1;o<i.length;o++)r.push(...Ds(i[o]));for(let o=0;o<s;o++)r.push(...Ds(i[o]));return i[s]&&t>0&&r.push(...Ds(i[s],0)),[...new Set(r)]}const b0=2e3,w0=1500;function S0(){const n=hs.status(),e=$a.get(),t={state:fp(n.done,n.failed,n.total),done:n.done,failed:n.failed,total:n.total};return e.count>0&&(t.stalls=e.count,t.maxStallSec=Math.round(e.maxMs/100)/10),t}function E0(n,e){var g,h,M,S,y;const t=(e==null?void 0:e.pack_id)??null,i=(e==null?void 0:e.round_number)??0,s=(e==null?void 0:e.question_index)??0,r=F.useMemo(()=>n&&t?y0(n,i,s):[],[n,t,i,s]);F.useEffect(()=>{hs.setList(r)},[r]),F.useEffect(()=>{const E=()=>{document.hidden||hs.kick()};return document.addEventListener("visibilitychange",E),()=>document.removeEventListener("visibilitychange",E)},[]);const o=F.useRef(Math.random().toString(36).slice(2,8)),c=F.useRef(e);c.current=e;const l=F.useRef(0),d=F.useRef(null),u=F.useRef(null),f=F.useRef(!1);F.useEffect(()=>{const E=()=>{var O;u.current=null;const T=c.current;if(!T||f.current)return;const I=S0(),R=Ns(I),P=(O=T.melody)==null?void 0:O.voice;(I.total===0?!P:(P==null?void 0:P.by)===o.current&&Ns(P)===R)||(f.current=!0,l.current=Date.now(),$d(T,B=>{const z=B.voice;if(!hp(z,o.current,pt()))return null;if(I.total===0){if(!z)return null;const Y={...B};return delete Y.voice,Y}return z&&z.by===o.current&&Ns(z)===R?null:{...B,voice:{...I,retry:z==null?void 0:z.retry,by:o.current,at:Ch()}}}).catch(()=>{}).finally(()=>{f.current=!1}))},b=()=>{if(u.current!=null)return;const T=Math.max(w0,l.current+b0-Date.now());u.current=window.setTimeout(E,T)};d.current=b;const N=hs.subscribe(b),w=$a.subscribe(b);return b(),()=>{N(),w(),d.current=null,u.current!=null&&(clearTimeout(u.current),u.current=null)}},[]);const p=`${((h=(g=e==null?void 0:e.melody)==null?void 0:g.voice)==null?void 0:h.by)??""}|${Ns((M=e==null?void 0:e.melody)==null?void 0:M.voice)}`;F.useEffect(()=>{var E;(E=d.current)==null||E.call(d)},[p]);const m=e==null?void 0:e.game_id;F.useEffect(()=>{$a.reset()},[m]);const x=(y=(S=e==null?void 0:e.melody)==null?void 0:S.voice)==null?void 0:y.retry,v=F.useRef(x);F.useEffect(()=>{x!==v.current&&(v.current=x,x!=null&&hs.retryFailed())},[x])}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rc="185",T0=0,hl=1,A0=2,ur=1,R0=2,ms=3,$n=0,Gt=1,Sn=2,Rn=0,zi=1,gi=2,fl=3,pl=4,C0=5,ri=100,N0=101,P0=102,L0=103,I0=104,D0=200,F0=201,U0=202,O0=203,to=204,no=205,B0=206,k0=207,z0=208,j0=209,G0=210,H0=211,V0=212,W0=213,$0=214,io=0,so=1,ro=2,$i=3,ao=4,oo=5,co=6,lo=7,gu=0,X0=1,q0=2,pn=0,_u=1,vu=2,Mu=3,yu=4,bu=5,wu=6,Su=7,Eu=300,_i=301,Xi=302,ta=303,na=304,Ir=306,uo=1e3,En=1001,ho=1002,Nt=1003,Y0=1004,Fs=1005,Dt=1006,ia=1007,di=1008,$t=1009,Tu=1010,Au=1011,vs=1012,ac=1013,gn=1014,un=1015,Nn=1016,oc=1017,cc=1018,Ms=1020,Ru=35902,Cu=35899,Nu=1021,Pu=1022,nn=1023,Pn=1026,ui=1027,Lu=1028,lc=1029,vi=1030,dc=1031,uc=1033,hr=33776,fr=33777,pr=33778,mr=33779,fo=35840,po=35841,mo=35842,xo=35843,go=36196,_o=37492,vo=37496,Mo=37488,yo=37489,br=37490,bo=37491,wo=37808,So=37809,Eo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,No=37815,Po=37816,Lo=37817,Io=37818,Do=37819,Fo=37820,Uo=37821,Oo=36492,Bo=36494,ko=36495,zo=36283,jo=36284,wr=36285,Go=36286,K0=3200,Ho=0,Z0=1,Gn="",Yt="srgb",Sr="srgb-linear",Er="linear",ct="srgb",Si=7680,ml=519,J0=512,Q0=513,ex=514,hc=515,tx=516,nx=517,fc=518,ix=519,xl=35044,gl="300 es",hn=2e3,ys=2001;function sx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rx(){const n=Tr("canvas");return n.style.display="block",n}const _l={};function vl(...n){const e="THREE."+n.shift();console.log(e,...n)}function Iu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Iu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Iu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){const e=n.join(" ");e in _l||(_l[e]=!0,He(...n))}function ax(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const ox={[io]:so,[ro]:co,[ao]:lo,[$i]:oo,[so]:io,[co]:ro,[lo]:ao,[oo]:$i};class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,Vo=180/Math.PI;function ws(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function cx(n,e){return(n%e+e)%e}function ra(n,e,t){return(1-t)*n+t*e}function is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Sc=class Sc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sc.prototype.isVector2=!0;let tt=Sc;class Ji{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,c){let l=i[s+0],d=i[s+1],u=i[s+2],f=i[s+3],p=r[o+0],m=r[o+1],x=r[o+2],v=r[o+3];if(f!==v||l!==p||d!==m||u!==x){let g=l*p+d*m+u*x+f*v;g<0&&(p=-p,m=-m,x=-x,v=-v,g=-g);let h=1-c;if(g<.9995){const M=Math.acos(g),S=Math.sin(M);h=Math.sin(h*M)/S,c=Math.sin(c*M)/S,l=l*h+p*c,d=d*h+m*c,u=u*h+x*c,f=f*h+v*c}else{l=l*h+p*c,d=d*h+m*c,u=u*h+x*c,f=f*h+v*c;const M=1/Math.sqrt(l*l+d*d+u*u+f*f);l*=M,d*=M,u*=M,f*=M}}e[t]=l,e[t+1]=d,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const c=i[s],l=i[s+1],d=i[s+2],u=i[s+3],f=r[o],p=r[o+1],m=r[o+2],x=r[o+3];return e[t]=c*x+u*f+l*m-d*p,e[t+1]=l*x+u*p+d*f-c*m,e[t+2]=d*x+u*m+c*p-l*f,e[t+3]=u*x-c*f-l*p-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,l=Math.sin,d=c(i/2),u=c(s/2),f=c(r/2),p=l(i/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*u*f+d*m*x,this._y=d*m*f-p*u*x,this._z=d*u*x+p*m*f,this._w=d*u*f-p*m*x;break;case"YXZ":this._x=p*u*f+d*m*x,this._y=d*m*f-p*u*x,this._z=d*u*x-p*m*f,this._w=d*u*f+p*m*x;break;case"ZXY":this._x=p*u*f-d*m*x,this._y=d*m*f+p*u*x,this._z=d*u*x+p*m*f,this._w=d*u*f-p*m*x;break;case"ZYX":this._x=p*u*f-d*m*x,this._y=d*m*f+p*u*x,this._z=d*u*x-p*m*f,this._w=d*u*f+p*m*x;break;case"YZX":this._x=p*u*f+d*m*x,this._y=d*m*f+p*u*x,this._z=d*u*x-p*m*f,this._w=d*u*f-p*m*x;break;case"XZY":this._x=p*u*f-d*m*x,this._y=d*m*f-p*u*x,this._z=d*u*x+p*m*f,this._w=d*u*f+p*m*x;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],c=t[5],l=t[9],d=t[2],u=t[6],f=t[10],p=i+c+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(i>c&&i>f){const m=2*Math.sqrt(1+i-c-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(c>f){const m=2*Math.sqrt(1+c-i-f);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-c);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,c=t._x,l=t._y,d=t._z,u=t._w;return this._x=i*u+o*c+s*d-r*l,this._y=s*u+o*l+r*c-i*d,this._z=r*u+o*d+i*l-s*c,this._w=o*u-i*c-s*l-r*d,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let l=1-t;if(c<.9995){const d=Math.acos(c),u=Math.sin(d);l=Math.sin(l*d)/u,t=Math.sin(t*d)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ec=class Ec{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,c=e.z,l=e.w,d=2*(o*s-c*i),u=2*(c*t-r*s),f=2*(r*i-o*t);return this.x=t+l*d+o*f-c*u,this.y=i+l*u+c*d-r*f,this.z=s+l*f+r*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*o-i*l,this.z=i*c-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ec.prototype.isVector3=!0;let J=Ec;const aa=new J,Ml=new Ji,Tc=class Tc{constructor(e,t,i,s,r,o,c,l,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,d)}set(e,t,i,s,r,o,c,l,d){const u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[3],l=i[6],d=i[1],u=i[4],f=i[7],p=i[2],m=i[5],x=i[8],v=s[0],g=s[3],h=s[6],M=s[1],S=s[4],y=s[7],E=s[2],b=s[5],N=s[8];return r[0]=o*v+c*M+l*E,r[3]=o*g+c*S+l*b,r[6]=o*h+c*y+l*N,r[1]=d*v+u*M+f*E,r[4]=d*g+u*S+f*b,r[7]=d*h+u*y+f*N,r[2]=p*v+m*M+x*E,r[5]=p*g+m*S+x*b,r[8]=p*h+m*y+x*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8];return t*o*u-t*c*d-i*r*u+i*c*l+s*r*d-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8],f=u*o-c*d,p=c*l-u*r,m=d*r-o*l,x=t*f+i*p+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=f*v,e[1]=(s*d-u*i)*v,e[2]=(c*i-s*o)*v,e[3]=p*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-c*t)*v,e[6]=m*v,e[7]=(i*l-d*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,c){const l=Math.cos(r),d=Math.sin(r);return this.set(i*l,i*d,-i*(l*o+d*c)+o+e,-s*d,s*l,-s*(-d*o+l*c)+c+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oa.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tc.prototype.isMatrix3=!0;let We=Tc;const oa=new We,yl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lx(){const n={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sr]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}const Qe=lx();function Cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ei;class dx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ei===void 0&&(Ei=Tr("canvas")),Ei.width=e.width,Ei.height=e.height;const s=Ei.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ei}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Tr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cn(t[i]/255)*255):t[i]=Cn(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ux=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let hx=0;const la=new J;class Ft extends yi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=En,s=En,r=Dt,o=di,c=nn,l=$t,d=Ft.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=ws(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(la).x}get height(){return this.source.getSize(la).y}get depth(){return this.source.getSize(la).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uo:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uo:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Eu;Ft.DEFAULT_ANISOTROPY=1;const Ac=class Ac{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,d=l[0],u=l[4],f=l[8],p=l[1],m=l[5],x=l[9],v=l[2],g=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(x+g)<.1&&Math.abs(d+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(d+1)/2,y=(m+1)/2,E=(h+1)/2,b=(u+p)/4,N=(f+v)/4,w=(x+g)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=N/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=N/r,s=w/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(f-v)/M,this.z=(p-u)/M,this.w=Math.acos((d+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ac.prototype.isVector4=!0;let gt=Ac;class fx extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},r=new Ft(s),o=i.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mn extends fx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Du extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class px extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pr=class Pr{constructor(e,t,i,s,r,o,c,l,d,u,f,p,m,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,l,d,u,f,p,m,x,v,g)}set(e,t,i,s,r,o,c,l,d,u,f,p,m,x,v,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=c,h[13]=l,h[2]=d,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=x,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),o=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),d=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=o*u,m=o*f,x=c*u,v=c*f;t[0]=l*u,t[4]=-l*f,t[8]=d,t[1]=m+x*d,t[5]=p-v*d,t[9]=-c*l,t[2]=v-p*d,t[6]=x+m*d,t[10]=o*l}else if(e.order==="YXZ"){const p=l*u,m=l*f,x=d*u,v=d*f;t[0]=p+v*c,t[4]=x*c-m,t[8]=o*d,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=m*c-x,t[6]=v+p*c,t[10]=o*l}else if(e.order==="ZXY"){const p=l*u,m=l*f,x=d*u,v=d*f;t[0]=p-v*c,t[4]=-o*f,t[8]=x+m*c,t[1]=m+x*c,t[5]=o*u,t[9]=v-p*c,t[2]=-o*d,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){const p=o*u,m=o*f,x=c*u,v=c*f;t[0]=l*u,t[4]=x*d-m,t[8]=p*d+v,t[1]=l*f,t[5]=v*d+p,t[9]=m*d-x,t[2]=-d,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,m=o*d,x=c*l,v=c*d;t[0]=l*u,t[4]=v-p*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-d*u,t[6]=m*f+x,t[10]=p-v*f}else if(e.order==="XZY"){const p=o*l,m=o*d,x=c*l,v=c*d;t[0]=l*u,t[4]=-f,t[8]=d*u,t[1]=p*f+v,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=c*u,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,xx)}lookAt(e,t,i){const s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Un.crossVectors(i,Vt),Un.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Un.crossVectors(i,Vt)),Un.normalize(),Us.crossVectors(Vt,Un),s[0]=Un.x,s[4]=Us.x,s[8]=Vt.x,s[1]=Un.y,s[5]=Us.y,s[9]=Vt.y,s[2]=Un.z,s[6]=Us.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[4],l=i[8],d=i[12],u=i[1],f=i[5],p=i[9],m=i[13],x=i[2],v=i[6],g=i[10],h=i[14],M=i[3],S=i[7],y=i[11],E=i[15],b=s[0],N=s[4],w=s[8],T=s[12],I=s[1],R=s[5],P=s[9],O=s[13],B=s[2],z=s[6],Y=s[10],X=s[14],te=s[3],ue=s[7],pe=s[11],me=s[15];return r[0]=o*b+c*I+l*B+d*te,r[4]=o*N+c*R+l*z+d*ue,r[8]=o*w+c*P+l*Y+d*pe,r[12]=o*T+c*O+l*X+d*me,r[1]=u*b+f*I+p*B+m*te,r[5]=u*N+f*R+p*z+m*ue,r[9]=u*w+f*P+p*Y+m*pe,r[13]=u*T+f*O+p*X+m*me,r[2]=x*b+v*I+g*B+h*te,r[6]=x*N+v*R+g*z+h*ue,r[10]=x*w+v*P+g*Y+h*pe,r[14]=x*T+v*O+g*X+h*me,r[3]=M*b+S*I+y*B+E*te,r[7]=M*N+S*R+y*z+E*ue,r[11]=M*w+S*P+y*Y+E*pe,r[15]=M*T+S*O+y*X+E*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],c=e[5],l=e[9],d=e[13],u=e[2],f=e[6],p=e[10],m=e[14],x=e[3],v=e[7],g=e[11],h=e[15],M=l*m-d*p,S=c*m-d*f,y=c*p-l*f,E=o*m-d*u,b=o*p-l*u,N=o*f-c*u;return t*(v*M-g*S+h*y)-i*(x*M-g*E+h*b)+s*(x*S-v*E+h*N)-r*(x*y-v*b+g*N)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],l=e[2],d=e[6],u=e[10];return t*(o*u-c*d)-i*(r*u-c*l)+s*(r*d-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],d=e[7],u=e[8],f=e[9],p=e[10],m=e[11],x=e[12],v=e[13],g=e[14],h=e[15],M=t*c-i*o,S=t*l-s*o,y=t*d-r*o,E=i*l-s*c,b=i*d-r*c,N=s*d-r*l,w=u*v-f*x,T=u*g-p*x,I=u*h-m*x,R=f*g-p*v,P=f*h-m*v,O=p*h-m*g,B=M*O-S*P+y*R+E*I-b*T+N*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return e[0]=(c*O-l*P+d*R)*z,e[1]=(s*P-i*O-r*R)*z,e[2]=(v*N-g*b+h*E)*z,e[3]=(p*b-f*N-m*E)*z,e[4]=(l*I-o*O-d*T)*z,e[5]=(t*O-s*I+r*T)*z,e[6]=(g*y-x*N-h*S)*z,e[7]=(u*N-p*y+m*S)*z,e[8]=(o*P-c*I+d*w)*z,e[9]=(i*I-t*P-r*w)*z,e[10]=(x*b-v*y+h*M)*z,e[11]=(f*y-u*b-m*M)*z,e[12]=(c*T-o*R-l*w)*z,e[13]=(t*R-i*T+s*w)*z,e[14]=(v*S-x*E-g*M)*z,e[15]=(u*E-f*S+p*M)*z,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,c=e.y,l=e.z,d=r*o,u=r*c;return this.set(d*o+i,d*c-s*l,d*l+s*c,0,d*c+s*l,u*c+i,u*l-s*o,0,d*l-s*c,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,c=t._z,l=t._w,d=r+r,u=o+o,f=c+c,p=r*d,m=r*u,x=r*f,v=o*u,g=o*f,h=c*f,M=l*d,S=l*u,y=l*f,E=i.x,b=i.y,N=i.z;return s[0]=(1-(v+h))*E,s[1]=(m+y)*E,s[2]=(x-S)*E,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(p+h))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(x+S)*N,s[9]=(g-M)*N,s[10]=(1-(p+v))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ti.set(s[0],s[1],s[2]).length();const c=Ti.set(s[4],s[5],s[6]).length(),l=Ti.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jt.copy(this);const d=1/o,u=1/c,f=1/l;return Jt.elements[0]*=d,Jt.elements[1]*=d,Jt.elements[2]*=d,Jt.elements[4]*=u,Jt.elements[5]*=u,Jt.elements[6]*=u,Jt.elements[8]*=f,Jt.elements[9]*=f,Jt.elements[10]*=f,t.setFromRotationMatrix(Jt),i.x=o,i.y=c,i.z=l,this}makePerspective(e,t,i,s,r,o,c=hn,l=!1){const d=this.elements,u=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s);let x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(c===hn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(c===ys)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=p,d[12]=0,d[1]=0,d[5]=f,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=v,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,r,o,c=hn,l=!1){const d=this.elements,u=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s);let x,v;if(l)x=1/(o-r),v=o/(o-r);else if(c===hn)x=-2/(o-r),v=-(o+r)/(o-r);else if(c===ys)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=0,d[12]=p,d[1]=0,d[5]=f,d[9]=0,d[13]=m,d[2]=0,d[6]=0,d[10]=x,d[14]=v,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pr.prototype.isMatrix4=!0;let _t=Pr;const Ti=new J,Jt=new _t,mx=new J(0,0,0),xx=new J(1,1,1),Un=new J,Us=new J,Vt=new J,wl=new _t,Sl=new Ji;class Xn{constructor(e=0,t=0,i=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],c=s[8],l=s[1],d=s[5],u=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Fu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gx=0;const El=new J,Ai=new Ji,vn=new _t,Os=new J,ss=new J,_x=new J,vx=new Ji,Tl=new J(1,0,0),Al=new J(0,1,0),Rl=new J(0,0,1),Cl={type:"added"},Mx={type:"removed"},Ri={type:"childadded",child:null},da={type:"childremoved",child:null};class Bt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new J,t=new Xn,i=new Ji,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new We}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(Tl,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return El.copy(e).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tl,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Os.copy(e):Os.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(ss,Os,this.up):vn.lookAt(Os,ss,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(vn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cl),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mx),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cl),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,_x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let d=0,u=l.length;d<u;d++){const f=l[d];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,d=this.material.length;l<d;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){const c=o(e.geometries),l=o(e.materials),d=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),x=o(e.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(c){const l=[];for(const d in c){const u=c[d];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Bt.DEFAULT_UP=new J(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hi extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yx={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const c=this._targetRay,l=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),h=this._getHandJoint(d,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const u=d.joints["index-finger-tip"],f=d.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,x=.005;d.inputState.pinching&&p>m+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&p<=m-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=cx(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ha(o,r,e+1/3),this.g=ha(o,r,e),this.b=ha(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=Uu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Qe.workingToColorSpace(It.copy(this),e),Math.round(et(It.r*255,0,255))*65536+Math.round(et(It.g*255,0,255))*256+Math.round(et(It.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(It.copy(this),t);const i=It.r,s=It.g,r=It.b,o=Math.max(i,s,r),c=Math.min(i,s,r);let l,d;const u=(c+o)/2;if(c===o)l=0,d=0;else{const f=o-c;switch(d=u<=.5?f/(o+c):f/(2-o-c),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=d,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Yt){Qe.workingToColorSpace(It.copy(this),e);const t=It.r,i=It.g,s=It.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Bs);const i=ra(On.h,Bs.h,t),s=ra(On.s,Bs.s,t),r=ra(On.l,Bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Je;Je.NAMES=Uu;class Dr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new Dr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ou extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Qt=new J,Mn=new J,fa=new J,yn=new J,Ci=new J,Ni=new J,Nl=new J,pa=new J,ma=new J,xa=new J,ga=new gt,_a=new gt,va=new gt;class tn{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qt.subVectors(e,t),s.cross(Qt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qt.subVectors(s,t),Mn.subVectors(i,t),fa.subVectors(e,t);const o=Qt.dot(Qt),c=Qt.dot(Mn),l=Qt.dot(fa),d=Mn.dot(Mn),u=Mn.dot(fa),f=o*d-c*c;if(f===0)return r.set(0,0,0),null;const p=1/f,m=(d*l-c*u)*p,x=(o*u-c*l)*p;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,i,s,r,o,c,l){return this.getBarycoord(e,t,i,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(o,yn.y),l.addScaledVector(c,yn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(e,t,i,s){return Qt.subVectors(i,t),Mn.subVectors(e,t),Qt.cross(Mn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),Qt.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return tn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,c;Ci.subVectors(s,i),Ni.subVectors(r,i),pa.subVectors(e,i);const l=Ci.dot(pa),d=Ni.dot(pa);if(l<=0&&d<=0)return t.copy(i);ma.subVectors(e,s);const u=Ci.dot(ma),f=Ni.dot(ma);if(u>=0&&f<=u)return t.copy(s);const p=l*f-u*d;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ci,o);xa.subVectors(e,r);const m=Ci.dot(xa),x=Ni.dot(xa);if(x>=0&&m<=x)return t.copy(r);const v=m*d-l*x;if(v<=0&&d>=0&&x<=0)return c=d/(d-x),t.copy(i).addScaledVector(Ni,c);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return Nl.subVectors(r,s),c=(f-u)/(f-u+(m-x)),t.copy(s).addScaledVector(Nl,c);const h=1/(g+v+p);return o=v*h,c=p*h,t.copy(i).addScaledVector(Ci,o).addScaledVector(Ni,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ss{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ks.copy(i.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),zs.subVectors(this.max,rs),Pi.subVectors(e.a,rs),Li.subVectors(e.b,rs),Ii.subVectors(e.c,rs),Bn.subVectors(Li,Pi),kn.subVectors(Ii,Li),Zn.subVectors(Pi,Ii);let t=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-Zn.z,Zn.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,Zn.z,0,-Zn.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-Zn.y,Zn.x,0];return!Ma(t,Pi,Li,Ii,zs)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Pi,Li,Ii,zs))?!1:(js.crossVectors(Bn,kn),t=[js.x,js.y,js.z],Ma(t,Pi,Li,Ii,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bn=[new J,new J,new J,new J,new J,new J,new J,new J],en=new J,ks=new Ss,Pi=new J,Li=new J,Ii=new J,Bn=new J,kn=new J,Zn=new J,rs=new J,zs=new J,js=new J,Jn=new J;function Ma(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Jn.fromArray(n,r);const c=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),d=t.dot(Jn),u=i.dot(Jn);if(Math.max(-Math.max(l,d,u),Math.min(l,d,u))>c)return!1}return!0}const St=new J,Gs=new tt;let bx=0;class kt extends yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xl,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Bu extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ku extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Rt extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const wx=new Ss,as=new J,ya=new J;class Fr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(as,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(ya)),this.expandByPoint(as.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sx=0;const qt=new _t,ba=new Bt,Di=new J,Wt=new Ss,os=new Ss,At=new J;class Ut extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sx(e)?ku:Bu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];os.setFromBufferAttribute(c),this.morphTargetsRelative?(At.addVectors(Wt.min,os.min),Wt.expandByPoint(At),At.addVectors(Wt.max,os.max),Wt.expandByPoint(At)):(Wt.expandByPoint(os.min),Wt.expandByPoint(os.max))}Wt.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)At.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(At));if(t)for(let r=0,o=t.length;r<o;r++){const c=t[r],l=this.morphTargetsRelative;for(let d=0,u=c.count;d<u;d++)At.fromBufferAttribute(c,d),l&&(Di.fromBufferAttribute(e,d),At.add(Di)),s=Math.max(s,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const c=[],l=[];for(let w=0;w<i.count;w++)c[w]=new J,l[w]=new J;const d=new J,u=new J,f=new J,p=new tt,m=new tt,x=new tt,v=new J,g=new J;function h(w,T,I){d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,I),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),u.sub(d),f.sub(d),m.sub(p),x.sub(p);const R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(R),c[w].add(v),c[T].add(v),c[I].add(v),l[w].add(g),l[T].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,T=M.length;w<T;++w){const I=M[w],R=I.start,P=I.count;for(let O=R,B=R+P;O<B;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new J,y=new J,E=new J,b=new J;function N(w){E.fromBufferAttribute(s,w),b.copy(E);const T=c[w];S.copy(T),S.sub(E.multiplyScalar(E.dot(T))).normalize(),y.crossVectors(b,T);const R=y.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,R)}for(let w=0,T=M.length;w<T;++w){const I=M[w],R=I.start,P=I.count;for(let O=R,B=R+P;O<B;O+=3)N(e.getX(O+0)),N(e.getX(O+1)),N(e.getX(O+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new J,r=new J,o=new J,c=new J,l=new J,d=new J,u=new J,f=new J;if(e)for(let p=0,m=e.count;p<m;p+=3){const x=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),d.fromBufferAttribute(i,g),c.add(u),l.add(u),d.add(u),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(c,l){const d=c.array,u=c.itemSize,f=c.normalized,p=new d.constructor(l.length*u);let m=0,x=0;for(let v=0,g=l.length;v<g;v++){c.isInterleavedBufferAttribute?m=l[v]*c.data.stride+c.offset:m=l[v]*u;for(let h=0;h<u;h++)p[x++]=d[m++]}return new kt(p,u,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,s=this.attributes;for(const c in s){const l=s[c],d=e(l,i);t.setAttribute(c,d)}const r=this.morphAttributes;for(const c in r){const l=[],d=r[c];for(let u=0,f=d.length;u<f;u++){const p=d[u],m=e(p,i);l.push(m)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,l=o.length;c<l;c++){const d=o[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const d=i[l];e.data.attributes[l]=d.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],u=[];for(let f=0,p=d.length;f<p;f++){const m=d[f];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const d in s){const u=s[d];this.setAttribute(d,u.clone(t))}const r=e.morphAttributes;for(const d in r){const u=[],f=r[d];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,u=o.length;d<u;d++){const f=o[d];this.addGroup(f.start,f.count,f.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Ex=0;class Qi extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=zi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==to&&(i.blendSrc=this.blendSrc),this.blendDst!==no&&(i.blendDst=this.blendDst),this.blendEquation!==ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const c in r){const l=r[c];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wn=new J,wa=new J,Hs=new J,zn=new J,Sa=new J,Vs=new J,Ea=new J;class zu{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wa.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(wa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Hs),c=zn.dot(this.direction),l=-zn.dot(Hs),d=zn.lengthSq(),u=Math.abs(1-o*o);let f,p,m,x;if(u>0)if(f=o*l-c,p=o*c-l,x=r*u,f>=0)if(p>=-x)if(p<=x){const v=1/u;f*=v,p*=v,m=f*(f+o*p+2*c)+p*(o*f+p+2*l)+d}else p=r,f=Math.max(0,-(o*p+c)),m=-f*f+p*(p+2*l)+d;else p=-r,f=Math.max(0,-(o*p+c)),m=-f*f+p*(p+2*l)+d;else p<=-x?(f=Math.max(0,-(-o*r+c)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+d):p<=x?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+d):(f=Math.max(0,-(o*r+c)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+d);else p=o>0?-r:r,f=Math.max(0,-(o*p+c)),m=-f*f+p*(p+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wa).addScaledVector(Hs,p),m}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const i=wn.dot(this.direction),s=wn.dot(wn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),c=i-o,l=i+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,c,l;const d=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return d>=0?(i=(e.min.x-p.x)*d,s=(e.max.x-p.x)*d):(i=(e.max.x-p.x)*d,s=(e.min.x-p.x)*d),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(c=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(c=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,i,s,r){Sa.subVectors(t,e),Vs.subVectors(i,e),Ea.crossVectors(Sa,Vs);let o=this.direction.dot(Ea),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;zn.subVectors(this.origin,e);const l=c*this.direction.dot(Vs.crossVectors(zn,Vs));if(l<0)return null;const d=c*this.direction.dot(Sa.cross(zn));if(d<0||l+d>o)return null;const u=-c*zn.dot(Ea);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wn extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pl=new _t,Qn=new zu,Ws=new Fr,Ll=new J,$s=new J,Xs=new J,qs=new J,Ta=new J,Ys=new J,Il=new J,Ks=new J;class xt extends Bt{constructor(e=new Ut,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(r&&c){Ys.set(0,0,0);for(let l=0,d=r.length;l<d;l++){const u=c[l],f=r[l];u!==0&&(Ta.fromBufferAttribute(f,e),o?Ys.addScaledVector(Ta,u):Ys.addScaledVector(Ta.sub(t),u))}t.add(Ys)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(Ws.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Ws,Ll)===null||Qn.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Pl.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){const g=p[x],h=o[g.materialIndex],M=Math.max(g.start,m.start),S=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=M,E=S;y<E;y+=3){const b=c.getX(y),N=c.getX(y+1),w=c.getX(y+2);s=Zs(this,h,e,i,d,u,f,b,N,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=x,h=v;g<h;g+=3){const M=c.getX(g),S=c.getX(g+1),y=c.getX(g+2);s=Zs(this,o,e,i,d,u,f,M,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){const g=p[x],h=o[g.materialIndex],M=Math.max(g.start,m.start),S=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=M,E=S;y<E;y+=3){const b=y,N=y+1,w=y+2;s=Zs(this,h,e,i,d,u,f,b,N,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=x,h=v;g<h;g+=3){const M=g,S=g+1,y=g+2;s=Zs(this,o,e,i,d,u,f,M,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Tx(n,e,t,i,s,r,o,c){let l;if(e.side===Gt?l=i.intersectTriangle(o,r,s,!0,c):l=i.intersectTriangle(s,r,o,e.side===$n,c),l===null)return null;Ks.copy(c),Ks.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(Ks);return d<t.near||d>t.far?null:{distance:d,point:Ks.clone(),object:n}}function Zs(n,e,t,i,s,r,o,c,l,d){n.getVertexPosition(c,$s),n.getVertexPosition(l,Xs),n.getVertexPosition(d,qs);const u=Tx(n,e,t,i,$s,Xs,qs,Il);if(u){const f=new J;tn.getBarycoord(Il,$s,Xs,qs,f),s&&(u.uv=tn.getInterpolatedAttribute(s,c,l,d,f,new tt)),r&&(u.uv1=tn.getInterpolatedAttribute(r,c,l,d,f,new tt)),o&&(u.normal=tn.getInterpolatedAttribute(o,c,l,d,f,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:c,b:l,c:d,normal:new J,materialIndex:0};tn.getNormal($s,Xs,qs,p.normal),u.face=p,u.barycoord=f}return u}class Ax extends Ft{constructor(e=null,t=1,i=1,s,r,o,c,l,d=Nt,u=Nt,f,p){super(null,o,c,l,d,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Aa=new J,Rx=new J,Cx=new We;class ni{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Aa.subVectors(i,t).cross(Rx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cx.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new Fr,Nx=new tt(.5,.5),Js=new J;class mc{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hn,i=!1){const s=this.planes,r=e.elements,o=r[0],c=r[1],l=r[2],d=r[3],u=r[4],f=r[5],p=r[6],m=r[7],x=r[8],v=r[9],g=r[10],h=r[11],M=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(d-o,m-u,h-x,E-M).normalize(),s[1].setComponents(d+o,m+u,h+x,E+M).normalize(),s[2].setComponents(d+c,m+f,h+v,E+S).normalize(),s[3].setComponents(d-c,m-f,h-v,E-S).normalize(),i)s[4].setComponents(l,p,g,y).normalize(),s[5].setComponents(d-l,m-p,h-g,E-y).normalize();else if(s[4].setComponents(d-l,m-p,h-g,E-y).normalize(),t===hn)s[5].setComponents(d+l,m+p,h+g,E+y).normalize();else if(t===ys)s[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=Nx.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Js.x=s.normal.x>0?e.max.x:e.min.x,Js.y=s.normal.y>0?e.max.y:e.min.y,Js.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ur extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dl=new _t,Wo=new zu,Qs=new Fr,er=new J;class xc extends Bt{constructor(e=new Ut,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(s),Qs.radius+=r,e.ray.intersectsSphere(Qs)===!1)return;Dl.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(Dl);const c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,d=i.index,f=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=p,v=m;x<v;x++){const g=d.getX(x);er.fromBufferAttribute(f,g),Fl(er,g,l,s,e,t,this)}}else{const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=p,v=m;x<v;x++)er.fromBufferAttribute(f,x),Fl(er,x,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}}function Fl(n,e,t,i,s,r,o){const c=Wo.distanceSqToPoint(n);if(c<t){const l=new J;Wo.closestPointToPoint(n,l),l.applyMatrix4(i);const d=s.ray.origin.distanceTo(l);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ju extends Ft{constructor(e=[],t=_i,i,s,r,o,c,l,d,u){super(e,t,i,s,r,o,c,l,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gu extends Ft{constructor(e,t,i,s,r,o,c,l,d){super(e,t,i,s,r,o,c,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Ft{constructor(e,t,i=gn,s,r,o,c=Nt,l=Nt,d,u=Pn,f=1){if(u!==Pn&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:f};super(p,s,r,o,c,l,u,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Px extends qi{constructor(e,t=gn,i=_i,s,r,o=Nt,c=Nt,l,d=Pn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,c,l,d),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hu extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mi extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],d=[],u=[],f=[];let p=0,m=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function x(v,g,h,M,S,y,E,b,N,w,T){const I=y/N,R=E/w,P=y/2,O=E/2,B=b/2,z=N+1,Y=w+1;let X=0,te=0;const ue=new J;for(let pe=0;pe<Y;pe++){const me=pe*R-O;for(let be=0;be<z;be++){const Oe=be*I-P;ue[v]=Oe*M,ue[g]=me*S,ue[h]=B,d.push(ue.x,ue.y,ue.z),ue[v]=0,ue[g]=0,ue[h]=b>0?1:-1,u.push(ue.x,ue.y,ue.z),f.push(be/N),f.push(1-pe/w),X+=1}}for(let pe=0;pe<w;pe++)for(let me=0;me<N;me++){const be=p+me+z*pe,Oe=p+me+z*(pe+1),ye=p+(me+1)+z*(pe+1),Ge=p+(me+1)+z*pe;l.push(be,Oe,Ge),l.push(Oe,ye,Ge),te+=6}c.addGroup(m,te,T),m+=te,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Hi extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:l};const d=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],p=[],m=[];let x=0;const v=[],g=i/2;let h=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(m,2));function M(){const y=new J,E=new J;let b=0;const N=(t-e)/i;for(let w=0;w<=r;w++){const T=[],I=w/r,R=I*(t-e)+e;for(let P=0;P<=s;P++){const O=P/s,B=O*l+c,z=Math.sin(B),Y=Math.cos(B);E.x=R*z,E.y=-I*i+g,E.z=R*Y,f.push(E.x,E.y,E.z),y.set(z,N,Y).normalize(),p.push(y.x,y.y,y.z),m.push(O,1-I),T.push(x++)}v.push(T)}for(let w=0;w<s;w++)for(let T=0;T<r;T++){const I=v[T][w],R=v[T+1][w],P=v[T+1][w+1],O=v[T][w+1];(e>0||T!==0)&&(u.push(I,R,O),b+=3),(t>0||T!==r-1)&&(u.push(R,P,O),b+=3)}d.addGroup(h,b,0),h+=b}function S(y){const E=x,b=new tt,N=new J;let w=0;const T=y===!0?e:t,I=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*I,0),p.push(0,I,0),m.push(.5,.5),x++;const R=x;for(let P=0;P<=s;P++){const B=P/s*l+c,z=Math.cos(B),Y=Math.sin(B);N.x=T*Y,N.y=g*I,N.z=T*z,f.push(N.x,N.y,N.z),p.push(0,I,0),b.x=z*.5+.5,b.y=Y*.5*I+.5,m.push(b.x,b.y),x++}for(let P=0;P<s;P++){const O=E+P,B=R+P;y===!0?u.push(B,B+1,O):u.push(B+1,B,O),w+=3}d.addGroup(h,w,y===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gc extends Hi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,e,t,i,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(e){return new gc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class es extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,c=Math.floor(i),l=Math.floor(s),d=c+1,u=l+1,f=e/c,p=t/l,m=[],x=[],v=[],g=[];for(let h=0;h<u;h++){const M=h*p-o;for(let S=0;S<d;S++){const y=S*f-r;x.push(y,-M,0),v.push(0,0,1),g.push(S/c),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<c;M++){const S=M+d*h,y=M+d*(h+1),E=M+1+d*(h+1),b=M+1+d*h;m.push(S,y,b),m.push(y,E,b)}this.setIndex(m),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ar extends Ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+c,Math.PI);let d=0;const u=[],f=new J,p=new J,m=[],x=[],v=[],g=[];for(let h=0;h<=i;h++){const M=[],S=h/i,y=o+S*c,E=e*Math.cos(y),b=Math.sqrt(e*e-E*E);let N=0;h===0&&o===0?N=.5/t:h===i&&l===Math.PI&&(N=-.5/t);for(let w=0;w<=t;w++){const T=w/t,I=s+T*r;f.x=-b*Math.cos(I),f.y=E,f.z=b*Math.sin(I),x.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),g.push(T+N,1-S),M.push(d++)}u.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){const S=u[h][M+1],y=u[h][M],E=u[h+1][M],b=u[h+1][M+1];(h!==0||o>0)&&m.push(S,y,b),(h!==i-1||l<Math.PI)&&m.push(y,E,b)}this.setIndex(m),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _c extends Ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:c},i=Math.floor(i),s=Math.floor(s);const l=[],d=[],u=[],f=[],p=new J,m=new J,x=new J;for(let v=0;v<=i;v++){const g=o+v/i*c;for(let h=0;h<=s;h++){const M=h/s*r;m.x=(e+t*Math.cos(g))*Math.cos(M),m.y=(e+t*Math.cos(g))*Math.sin(M),m.z=t*Math.sin(g),d.push(m.x,m.y,m.z),p.x=e*Math.cos(M),p.y=e*Math.sin(M),x.subVectors(m,p).normalize(),u.push(x.x,x.y,x.z),f.push(h/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){const h=(s+1)*v+g-1,M=(s+1)*(v-1)+g-1,S=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(h,M,y),l.push(M,S,y)}this.setIndex(l),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Yi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Ul(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ul(s[0])){const r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ot(n){const e={};for(let t=0;t<n.length;t++){const i=Yi(n[t]);for(const s in i)e[s]=i[s]}return e}function Ul(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Ix={clone:Yi,merge:Ot};var Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ux extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ti extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ox extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bx extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wu extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ra=new _t,Ol=new J,Bl=new J;class kx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ol.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ol),Bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bl),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ys||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tr=new J,nr=new Ji,on=new J;class $u extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tr,nr,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,on.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(tr,nr,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,on.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const jn=new J,kl=new tt,zl=new tt;class jt extends $u{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,zl),t.subVectors(zl,kl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/d,s*=o.width/l,i*=o.height/d}const c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class zx extends kx{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}}class pi extends Wu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Xu extends $u{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,c-=u*this.view.offsetY,l=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qu extends Wu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Fi=-90,Ui=1;class jx extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt(Fi,Ui,e,t);s.layers=this.layers,this.add(s);const r=new jt(Fi,Ui,e,t);r.layers=this.layers,this.add(r);const o=new jt(Fi,Ui,e,t);o.layers=this.layers,this.add(o);const c=new jt(Fi,Ui,e,t);c.layers=this.layers,this.add(c);const l=new jt(Fi,Ui,e,t);l.layers=this.layers,this.add(l);const d=new jt(Fi,Ui,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,c,l]=t;for(const d of t)this.remove(d);if(e===hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,c,l,d,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,p,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Gx extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Rc=class Rc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Rc.prototype.isMatrix2=!0;let jl=Rc;function Gl(n,e,t,i){const s=Hx(i);switch(t){case Nu:return n*e;case Lu:return n*e/s.components*s.byteLength;case lc:return n*e/s.components*s.byteLength;case vi:return n*e*2/s.components*s.byteLength;case dc:return n*e*2/s.components*s.byteLength;case Pu:return n*e*3/s.components*s.byteLength;case nn:return n*e*4/s.components*s.byteLength;case uc:return n*e*4/s.components*s.byteLength;case hr:case fr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:case xo:return Math.max(n,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(n,8)*Math.max(e,8)/2;case go:case _o:case Mo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case br:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zo:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wr:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hx(n){switch(n){case $t:case Tu:return{byteLength:1,components:1};case vs:case Au:case Nn:return{byteLength:2,components:1};case oc:case cc:return{byteLength:2,components:4};case gn:case ac:case un:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vx(n){const e=new WeakMap;function t(c,l){const d=c.array,u=c.usage,f=d.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,d,u),c.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,d){const u=l.array,f=l.updateRanges;if(n.bindBuffer(d,c),f.length===0)n.bufferSubData(d,0,u);else{f.sort((m,x)=>m.start-x.start);let p=0;for(let m=1;m<f.length;m++){const x=f[p],v=f[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,x=f.length;m<x;m++){const v=f[m];n.bufferSubData(d,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:s,remove:r,update:o}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Hg=`uniform sampler2D dfgLUT;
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
}`,Vg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,_v=`#define TOON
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
}`,vv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Wx,alphahash_pars_fragment:$x,alphamap_fragment:Xx,alphamap_pars_fragment:qx,alphatest_fragment:Yx,alphatest_pars_fragment:Kx,aomap_fragment:Zx,aomap_pars_fragment:Jx,batching_pars_vertex:Qx,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:cg,clipping_planes_vertex:lg,color_fragment:dg,color_pars_fragment:ug,color_pars_vertex:hg,color_vertex:fg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:xg,displacementmap_pars_vertex:gg,displacementmap_vertex:_g,emissivemap_fragment:vg,emissivemap_pars_fragment:Mg,colorspace_fragment:yg,colorspace_pars_fragment:bg,envmap_fragment:wg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Ng,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Fg,lights_pars_begin:Ug,lights_toon_fragment:Bg,lights_toon_pars_fragment:kg,lights_phong_fragment:zg,lights_phong_pars_fragment:jg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Vg,lights_fragment_maps:Wg,lights_fragment_end:$g,lightprobes_pars_fragment:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Zg,map_fragment:Jg,map_pars_fragment:Qg,map_particle_fragment:e_,map_particle_pars_fragment:t_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:r_,morphnormal_vertex:a_,morphtarget_pars_vertex:o_,morphtarget_vertex:c_,normal_fragment_begin:l_,normal_fragment_maps:d_,normal_pars_fragment:u_,normal_pars_vertex:h_,normal_vertex:f_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:__,opaque_fragment:v_,packing:M_,premultiplied_alpha_fragment:y_,project_vertex:b_,dithering_fragment:w_,dithering_pars_fragment:S_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:R_,shadowmap_vertex:C_,shadowmask_pars_fragment:N_,skinbase_vertex:P_,skinning_pars_vertex:L_,skinning_vertex:I_,skinnormal_vertex:D_,specularmap_fragment:F_,specularmap_pars_fragment:U_,tonemapping_fragment:O_,tonemapping_pars_fragment:B_,transmission_fragment:k_,transmission_pars_fragment:z_,uv_pars_fragment:j_,uv_pars_vertex:G_,uv_vertex:H_,worldpos_vertex:V_,background_vert:W_,background_frag:$_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:K_,depth_vert:Z_,depth_frag:J_,distance_vert:Q_,distance_frag:ev,equirect_vert:tv,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:av,meshlambert_vert:ov,meshlambert_frag:cv,meshmatcap_vert:lv,meshmatcap_frag:dv,meshnormal_vert:uv,meshnormal_frag:hv,meshphong_vert:fv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:xv,meshtoon_vert:gv,meshtoon_frag:_v,points_vert:vv,points_frag:Mv,shadow_vert:yv,shadow_frag:bv,sprite_vert:wv,sprite_frag:Sv},we={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},dn={basic:{uniforms:Ot([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ot([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ot([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ot([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ot([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ot([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ot([we.points,we.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ot([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ot([we.common,we.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ot([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ot([we.sprite,we.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Ot([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Ot([we.lights,we.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};dn.physical={uniforms:Ot([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const ir={r:0,b:0,g:0},Ev=new _t,Ku=new We;Ku.set(-1,0,0,0,1,0,0,0,1);function Tv(n,e,t,i,s,r){const o=new Je(0);let c=s===!0?0:1,l,d,u=null,f=0,p=null;function m(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const y=M.backgroundBlurriness>0;S=e.get(S,y)}return S}function x(M){let S=!1;const y=m(M);y===null?g(o,c):y&&y.isColor&&(g(y,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,S){const y=m(S);y&&(y.isCubeTexture||y.mapping===Ir)?(d===void 0&&(d=new xt(new Mi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Yi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,b,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Ku),d.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ct,(u!==y||f!==y.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new xt(new es(2,2),new _n({name:"BackgroundMaterial",uniforms:Yi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,S){M.getRGB(ir,Vu(n)),t.buffers.color.setClear(ir.r,ir.g,ir.b,S,r)}function h(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),c=S,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,g(o,c)},render:x,addToRenderList:v,dispose:h}}function Av(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,o=!1;function c(R,P,O,B,z){let Y=!1;const X=f(R,B,O,P);r!==X&&(r=X,d(r.object)),Y=m(R,B,O,z),Y&&x(R,B,O,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(R,P,O,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function d(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function f(R,P,O,B){const z=B.wireframe===!0;let Y=i[P.id];Y===void 0&&(Y={},i[P.id]=Y);const X=R.isInstancedMesh===!0?R.id:0;let te=Y[X];te===void 0&&(te={},Y[X]=te);let ue=te[O.id];ue===void 0&&(ue={},te[O.id]=ue);let pe=ue[z];return pe===void 0&&(pe=p(l()),ue[z]=pe),pe}function p(R){const P=[],O=[],B=[];for(let z=0;z<t;z++)P[z]=0,O[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:R,attributes:{},index:null}}function m(R,P,O,B){const z=r.attributes,Y=P.attributes;let X=0;const te=O.getAttributes();for(const ue in te)if(te[ue].location>=0){const me=z[ue];let be=Y[ue];if(be===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(be=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(be=R.instanceColor)),me===void 0||me.attribute!==be||be&&me.data!==be.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function x(R,P,O,B){const z={},Y=P.attributes;let X=0;const te=O.getAttributes();for(const ue in te)if(te[ue].location>=0){let me=Y[ue];me===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(me=R.instanceColor));const be={};be.attribute=me,me&&me.data&&(be.data=me.data),z[ue]=be,X++}r.attributes=z,r.attributesNum=X,r.index=B}function v(){const R=r.newAttributes;for(let P=0,O=R.length;P<O;P++)R[P]=0}function g(R){h(R,0)}function h(R,P){const O=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;O[R]=1,B[R]===0&&(n.enableVertexAttribArray(R),B[R]=1),z[R]!==P&&(n.vertexAttribDivisor(R,P),z[R]=P)}function M(){const R=r.newAttributes,P=r.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==R[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function S(R,P,O,B,z,Y,X){X===!0?n.vertexAttribIPointer(R,P,O,z,Y):n.vertexAttribPointer(R,P,O,B,z,Y)}function y(R,P,O,B){v();const z=B.attributes,Y=O.getAttributes(),X=P.defaultAttributeValues;for(const te in Y){const ue=Y[te];if(ue.location>=0){let pe=z[te];if(pe===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(pe=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(pe=R.instanceColor)),pe!==void 0){const me=pe.normalized,be=pe.itemSize,Oe=e.get(pe);if(Oe===void 0)continue;const ye=Oe.buffer,Ge=Oe.type,se=Oe.bytesPerElement,H=Ge===n.INT||Ge===n.UNSIGNED_INT||pe.gpuType===ac;if(pe.isInterleavedBufferAttribute){const Z=pe.data,ve=Z.stride,Ie=pe.offset;if(Z.isInstancedInterleavedBuffer){for(let Re=0;Re<ue.locationSize;Re++)h(ue.location+Re,Z.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Re=0;Re<ue.locationSize;Re++)g(ue.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Re=0;Re<ue.locationSize;Re++)S(ue.location+Re,be/ue.locationSize,Ge,me,ve*se,(Ie+be/ue.locationSize*Re)*se,H)}else{if(pe.isInstancedBufferAttribute){for(let Z=0;Z<ue.locationSize;Z++)h(ue.location+Z,pe.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Z=0;Z<ue.locationSize;Z++)g(ue.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Z=0;Z<ue.locationSize;Z++)S(ue.location+Z,be/ue.locationSize,Ge,me,be*se,be/ue.locationSize*Z*se,H)}}else if(X!==void 0){const me=X[te];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(ue.location,me);break;case 3:n.vertexAttrib3fv(ue.location,me);break;case 4:n.vertexAttrib4fv(ue.location,me);break;default:n.vertexAttrib1fv(ue.location,me)}}}}M()}function E(){T();for(const R in i){const P=i[R];for(const O in P){const B=P[O];for(const z in B){const Y=B[z];for(const X in Y)u(Y[X].object),delete Y[X];delete B[z]}}delete i[R]}}function b(R){if(i[R.id]===void 0)return;const P=i[R.id];for(const O in P){const B=P[O];for(const z in B){const Y=B[z];for(const X in Y)u(Y[X].object),delete Y[X];delete B[z]}}delete i[R.id]}function N(R){for(const P in i){const O=i[P];for(const B in O){const z=O[B];if(z[R.id]===void 0)continue;const Y=z[R.id];for(const X in Y)u(Y[X].object),delete Y[X];delete z[R.id]}}}function w(R){for(const P in i){const O=i[P],B=R.isInstancedMesh===!0?R.id:0,z=O[B];if(z!==void 0){for(const Y in z){const X=z[Y];for(const te in X)u(X[te].object),delete X[te];delete z[Y]}delete O[B],Object.keys(O).length===0&&delete i[P]}}}function T(){I(),o=!0,r!==s&&(r=s,d(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Rv(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function o(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function c(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let p=0;for(let m=0;m<u;m++)p+=d[m];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Cv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==nn&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const w=N===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==$t&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==un&&!w)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=l(d);u!==d&&(He("WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&p===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:b}}function Nv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new ni,c=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,m){const x=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,h=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):d();else{const M=r?0:i,S=M*4;let y=h.clippingState||null;l.value=y,y=u(x,p,S,m);for(let E=0;E!==S;++E)y[E]=t[E];h.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,m,x){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,x!==!0||g===null){const h=m+v*4,M=p.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,y=m;S!==v;++S,y+=4)o.copy(f[S]).applyMatrix4(M,c),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const Vn=4,Hl=[.125,.215,.35,.446,.526,.582],ai=20,Pv=256,cs=new Xu,Vl=new Je;let Ca=null,Na=0,Pa=0,La=!1;const Lv=new J;class Wl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:c=Lv}=r;Ca=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Na,Pa),this._renderer.xr.enabled=La,e.scissorTest=!1,Oi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_i||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:Nn,format:nn,colorSpace:Sr,depthBuffer:!1},s=$l(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Iv(r)),this._blurMaterial=Fv(r,e,t),this._ggxMaterial=Dv(r,e,t)}return s}_compileMaterial(e){const t=new xt(new Ut,e);this._renderer.compile(t,cs)}_sceneToCubeUV(e,t,i,s,r){const l=new jt(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(Vl),f.toneMapping=pn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new Mi,new Wn({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,g=v.material;let h=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,h=!0):(g.color.copy(Vl),h=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,d[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):y===1?(l.up.set(0,0,d[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,d[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));const E=this._cubeSize;Oi(s,y*E,S>2?E:0,E,E),f.setRenderTarget(s),h&&f.render(v,l),f.render(e,l)}f.toneMapping=m,f.autoClear=p,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===_i||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=e;const l=this._cubeSize;Oi(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,cs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,d=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(d*d-u*u),p=0+d*1.25,m=f*p,{_lodMax:x}=this,v=this._sizeLods[i],g=3*v*(i>x-Vn?i-x+Vn:0),h=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=x-t,Oi(r,g,h,3*v,2*v),s.setRenderTarget(r),s.render(c,cs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,Oi(e,g,h,3*v,2*v),s.setRenderTarget(e),s.render(c,cs)}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,c){const l=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[s];f.material=d;const p=d.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),v=r/x,g=isFinite(r)?1+Math.floor(u*v):ai;g>ai&&He(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ai}`);const h=[];let M=0;for(let N=0;N<ai;++N){const w=N/v,T=Math.exp(-w*w/2);h.push(T),N===0?M+=T:N<g&&(M+=2*T)}for(let N=0;N<h.length;N++)h[N]=h[N]/M;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=h,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:S}=this;p.dTheta.value=x,p.mipInt.value=S-i;const y=this._sizeLods[s],E=3*y*(s>S-Vn?s-S+Vn:0),b=4*(this._cubeSize-y);Oi(t,E,b,3*y,2*y),l.setRenderTarget(t),l.render(f,cs)}}function Iv(n){const e=[],t=[],i=[];let s=n;const r=n-Vn+1+Hl.length;for(let o=0;o<r;o++){const c=Math.pow(2,s);e.push(c);let l=1/c;o>n-Vn?l=Hl[o-n+Vn-1]:o===0&&(l=0),t.push(l);const d=1/(c-2),u=-d,f=1+d,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,v=3,g=2,h=1,M=new Float32Array(v*x*m),S=new Float32Array(g*x*m),y=new Float32Array(h*x*m);for(let b=0;b<m;b++){const N=b%3*2/3-1,w=b>2?0:-1,T=[N,w,0,N+2/3,w,0,N+2/3,w+1,0,N,w,0,N+2/3,w+1,0,N,w+1,0];M.set(T,v*x*b),S.set(p,g*x*b);const I=[b,b,b,b,b,b];y.set(I,h*x*b)}const E=new Ut;E.setAttribute("position",new kt(M,v)),E.setAttribute("uv",new kt(S,g)),E.setAttribute("faceIndex",new kt(y,h)),i.push(new xt(E,null)),s>Vn&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function $l(n,e,t){const i=new mn(n,e,t);return i.texture.mapping=Ir,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oi(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Dv(n,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Pv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Or(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Fv(n,e,t){const i=new Float32Array(ai),s=new J(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Or(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Xl(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Or(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ql(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Or(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Or(){return`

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
	`}class Zu extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ju(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:Rn});r.uniforms.tEquirect.value=t;const o=new xt(s,r),c=t.minFilter;return t.minFilter===di&&(t.minFilter=Dt),new jx(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}function Uv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){const m=p.mapping;if(m===ta||m===na)if(e.has(p)){const x=e.get(p).texture;return c(x,p.mapping)}else{const x=p.image;if(x&&x.height>0){const v=new Zu(x.height);return v.fromEquirectangularTexture(n,p),e.set(p,v),p.addEventListener("dispose",d),c(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const m=p.mapping,x=m===ta||m===na,v=m===_i||m===Xi;if(x||v){let g=t.get(p);const h=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new Wl(n)),g=x?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{const M=p.image;return x&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Wl(n)),g=x?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",u),g.texture):null}}}return p}function c(p,m){return m===ta?p.mapping=_i:m===na&&(p.mapping=Xi),p}function l(p){let m=0;const x=6;for(let v=0;v<x;v++)p[v]!==void 0&&m++;return m===x}function d(p){const m=p.target;m.removeEventListener("dispose",d);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(p){const m=p.target;m.removeEventListener("dispose",u);const x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ov(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ji("WebGLRenderer: "+i+" extension not supported."),s}}}function Bv(n,e,t,i){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];const m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)e.update(p[m],n.ARRAY_BUFFER)}function d(f){const p=[],m=f.index,x=f.attributes.position;let v=0;if(x===void 0)return;if(m!==null){const M=m.array;v=m.version;for(let S=0,y=M.length;S<y;S+=3){const E=M[S+0],b=M[S+1],N=M[S+2];p.push(E,b,b,N,N,E)}}else{const M=x.array;v=x.version;for(let S=0,y=M.length/3-1;S<y;S+=3){const E=S+0,b=S+1,N=S+2;p.push(E,b,b,N,N,E)}}const g=new(x.count>=65535?ku:Bu)(p,1);g.version=v;const h=r.get(f);h&&e.remove(h),r.set(f,g)}function u(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&d(f)}else d(f);return r.get(f)}return{get:c,update:l,getWireframeAttribute:u}}function kv(n,e,t){let i;function s(f){i=f}let r,o;function c(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function d(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*o,m),t.update(p,i,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let v=0;for(let g=0;g<m;g++)v+=p[g];t.update(v,i,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=d,this.renderMultiDraw=u}function zv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jv(n,e,t){const i=new WeakMap,s=new gt;function r(o,c,l){const d=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0;let p=i.get(c);if(p===void 0||p.count!==f){let T=function(){N.dispose(),i.delete(c),c.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();const m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],h=c.morphAttributes.normal||[],M=c.morphAttributes.color||[];let S=0;m===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let y=c.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const b=new Float32Array(y*E*4*f),N=new Du(b,y,E,f);N.type=un,N.needsUpdate=!0;const w=S*4;for(let I=0;I<f;I++){const R=g[I],P=h[I],O=M[I],B=y*E*4*I;for(let z=0;z<R.count;z++){const Y=z*w;m===!0&&(s.fromBufferAttribute(R,z),b[B+Y+0]=s.x,b[B+Y+1]=s.y,b[B+Y+2]=s.z,b[B+Y+3]=0),x===!0&&(s.fromBufferAttribute(P,z),b[B+Y+4]=s.x,b[B+Y+5]=s.y,b[B+Y+6]=s.z,b[B+Y+7]=0),v===!0&&(s.fromBufferAttribute(O,z),b[B+Y+8]=s.x,b[B+Y+9]=s.y,b[B+Y+10]=s.z,b[B+Y+11]=O.itemSize===4?s.w:1)}}p={count:f,texture:N,size:new tt(y,E)},i.set(c,p),c.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<d.length;v++)m+=d[v];const x=c.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Gv(n,e,t,i,s){let r=new WeakMap;function o(d){const u=s.render.frame,f=d.geometry,p=e.get(d,f);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),r.get(d)!==u&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),r.set(d,u))),d.isSkinnedMesh){const m=d.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return p}function c(){r=new WeakMap}function l(d){const u=d.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}const Hv={[_u]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Vv(n,e,t,i,s,r){const o=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new qi(e,t):void 0}),c=new mn(e,t,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new Ut;l.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Rt([0,2,0,0,2,0],2));const d=new Ux({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xt(l,d),f=new Xu(-1,1,1,-1,0,1);let p=null,m=null,x=!1,v,g=null,h=[],M=!1;this.setSize=function(S,y){o.setSize(S,y),c.setSize(S,y);for(let E=0;E<h.length;E++){const b=h[E];b.setSize&&b.setSize(S,y)}},this.setEffects=function(S){h=S,M=h.length>0&&h[0].isRenderPass===!0;const y=o.width,E=o.height;for(let b=0;b<h.length;b++){const N=h[b];N.setSize&&N.setSize(y,E)}},this.begin=function(S,y){if(x||S.toneMapping===pn&&h.length===0)return!1;if(g=y,y!==null){const E=y.width,b=y.height;(o.width!==E||o.height!==b)&&this.setSize(E,b)}return M===!1&&S.setRenderTarget(o),v=S.toneMapping,S.toneMapping=pn,!0},this.hasRenderPass=function(){return M},this.end=function(S,y){S.toneMapping=v,x=!0;let E=o,b=c;for(let N=0;N<h.length;N++){const w=h[N];if(w.enabled!==!1&&(w.render(S,b,E,y),w.needsSwap!==!1)){const T=E;E=b,b=T}}if(p!==S.outputColorSpace||m!==S.toneMapping){p=S.outputColorSpace,m=S.toneMapping,d.defines={},Qe.getTransfer(p)===ct&&(d.defines.SRGB_TRANSFER="");const N=Hv[m];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(g),S.render(u,f),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),l.dispose(),d.dispose()}}const Ju=new Ft,$o=new qi(1,1),Qu=new Du,eh=new px,th=new ju,Yl=[],Kl=[],Zl=new Float32Array(16),Jl=new Float32Array(9),Ql=new Float32Array(4);function ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),e!==0){i.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(r,c)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Br(n,e){let t=Kl[e];t===void 0&&(t=new Int32Array(e),Kl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function Yv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,i))return;Ql.set(i),n.uniformMatrix2fv(this.addr,!1,Ql),Tt(t,i)}}function Kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,i))return;Jl.set(i),n.uniformMatrix3fv(this.addr,!1,Jl),Tt(t,i)}}function Zv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,i))return;Zl.set(i),n.uniformMatrix4fv(this.addr,!1,Zl),Tt(t,i)}}function Jv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function eM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function tM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function nM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function sM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function rM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function aM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($o.compareFunction=t.isReversedDepthBuffer()?fc:hc,r=$o):r=Ju,t.setTexture2D(e||r,s)}function oM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||eh,s)}function cM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||th,s)}function lM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Qu,s)}function dM(n){switch(n){case 5126:return Wv;case 35664:return $v;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Kv;case 35676:return Zv;case 5124:case 35670:return Jv;case 35667:case 35671:return Qv;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return lM}}function uM(n,e){n.uniform1fv(this.addr,e)}function hM(n,e){const t=ts(e,this.size,2);n.uniform2fv(this.addr,t)}function fM(n,e){const t=ts(e,this.size,3);n.uniform3fv(this.addr,t)}function pM(n,e){const t=ts(e,this.size,4);n.uniform4fv(this.addr,t)}function mM(n,e){const t=ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xM(n,e){const t=ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function gM(n,e){const t=ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _M(n,e){n.uniform1iv(this.addr,e)}function vM(n,e){n.uniform2iv(this.addr,e)}function MM(n,e){n.uniform3iv(this.addr,e)}function yM(n,e){n.uniform4iv(this.addr,e)}function bM(n,e){n.uniform1uiv(this.addr,e)}function wM(n,e){n.uniform2uiv(this.addr,e)}function SM(n,e){n.uniform3uiv(this.addr,e)}function EM(n,e){n.uniform4uiv(this.addr,e)}function TM(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$o:o=Ju;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function AM(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||eh,r[o])}function RM(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||th,r[o])}function CM(n,e,t){const i=this.cache,s=e.length,r=Br(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qu,r[o])}function NM(n){switch(n){case 5126:return uM;case 35664:return hM;case 35665:return fM;case 35666:return pM;case 35674:return mM;case 35675:return xM;case 35676:return gM;case 5124:case 35670:return _M;case 35667:case 35671:return vM;case 35668:case 35672:return MM;case 35669:case 35673:return yM;case 5125:return bM;case 36294:return wM;case 36295:return SM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}class PM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dM(t.type)}}class LM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NM(t.type)}}class IM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const c=s[r];c.setValue(e,t[c.id],i)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function ed(n,e){n.seq.push(e),n.map[e.id]=e}function DM(n,e,t){const i=n.name,s=i.length;for(Ia.lastIndex=0;;){const r=Ia.exec(i),o=Ia.lastIndex;let c=r[1];const l=r[2]==="]",d=r[3];if(l&&(c=c|0),d===void 0||d==="["&&o+2===s){ed(t,d===void 0?new PM(c,n,e):new LM(c,n,e));break}else{let f=t.map[c];f===void 0&&(f=new IM(c),ed(t,f)),t=f}}}class xr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=e.getActiveUniform(t,o),l=e.getUniformLocation(t,c.name);DM(c,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function td(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const FM=37297;let UM=0;function OM(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const nd=new We;function BM(n){Qe._getMatrix(nd,Qe.workingColorSpace,n);const e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function id(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+OM(n.getShaderSource(e),c)}else return r}function kM(n,e){const t=BM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const zM={[_u]:"Linear",[vu]:"Reinhard",[Mu]:"Cineon",[yu]:"ACESFilmic",[wu]:"AgX",[Su]:"Neutral",[bu]:"Custom"};function jM(n,e){const t=zM[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sr=new J;function GM(){Qe.getLuminanceCoefficients(sr);const n=sr.x.toFixed(4),e=sr.y.toFixed(4),t=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function VM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function WM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function xs(n){return n!==""}function sd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $M=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(n){return n.replace($M,qM)}const XM=new Map;function qM(n,e){let t=qe[e];if(t===void 0){const i=XM.get(e);if(i!==void 0)t=qe[i],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Xo(t)}const YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(n){return n.replace(YM,KM)}function KM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const ZM={[ur]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function JM(n){return ZM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const QM={[_i]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[Ir]:"ENVMAP_TYPE_CUBE_UV"};function ey(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":QM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const ty={[Xi]:"ENVMAP_MODE_REFRACTION"};function ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iy={[gu]:"ENVMAP_BLENDING_MULTIPLY",[X0]:"ENVMAP_BLENDING_MIX",[q0]:"ENVMAP_BLENDING_ADD"};function sy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iy[n.combine]||"ENVMAP_BLENDING_NONE"}function ry(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ay(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=JM(t),d=ey(t),u=ny(t),f=sy(t),p=ry(t),m=HM(t),x=VM(r),v=s.createProgram();let g,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xs).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xs).join(`
`),h.length>0&&(h+=`
`)):(g=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),h=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?qe.tonemapping_pars_fragment:"",t.toneMapping!==pn?jM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),GM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=Xo(o),o=sd(o,t),o=rd(o,t),c=Xo(c),c=sd(c,t),c=rd(c,t),o=ad(o),c=ad(c),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const S=M+g+o,y=M+h+c,E=td(s,s.VERTEX_SHADER,S),b=td(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(R){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(b)||"",z=P.trim(),Y=O.trim(),X=B.trim();let te=!0,ue=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,b);else{const pe=id(s,E,"vertex"),me=id(s,b,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+pe+`
`+me)}else z!==""?He("WebGLProgram: Program Info Log:",z):(Y===""||X==="")&&(ue=!1);ue&&(R.diagnostics={runnable:te,programLog:z,vertexShader:{log:Y,prefix:g},fragmentShader:{log:X,prefix:h}})}s.deleteShader(E),s.deleteShader(b),w=new xr(s,v),T=WM(s,v)}let w;this.getUniforms=function(){return w===void 0&&N(this),w};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,FM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}let oy=0;class cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ly(e),t.set(e,i)),i}}class ly{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}}function dy(n){return n===vi||n===br||n===wr}function uy(n,e,t,i,s,r){const o=new Fu,c=new cy,l=new Set,d=[],u=new Map,f=i.logarithmicDepthBuffer;let p=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function v(w,T,I,R,P,O){const B=R.fog,z=P.geometry,Y=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?R.environment:null,X=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,te=e.get(w.envMap||Y,X),ue=te&&te.mapping===Ir?te.image.height:null,pe=m[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&He("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const me=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=me!==void 0?me.length:0;let Oe=0;z.morphAttributes.position!==void 0&&(Oe=1),z.morphAttributes.normal!==void 0&&(Oe=2),z.morphAttributes.color!==void 0&&(Oe=3);let ye,Ge,se,H;if(pe){const De=dn[pe];ye=De.vertexShader,Ge=De.fragmentShader}else{ye=w.vertexShader,Ge=w.fragmentShader;const De=c.getVertexShaderStage(w),vt=c.getFragmentShaderStage(w);c.update(w,De,vt),se=De.id,H=vt.id}const Z=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,Ze=!!w.map,Ve=!!w.matcap,xe=!!te,fe=!!w.aoMap,Ce=!!w.lightMap,Pe=!!w.bumpMap&&w.wireframe===!1,Ye=!!w.normalMap,je=!!w.displacementMap,$e=!!w.emissiveMap,rt=!!w.metalnessMap,$=!!w.roughnessMap,L=w.anisotropy>0,re=w.clearcoat>0,ae=w.dispersion>0,A=w.iridescence>0,_=w.sheen>0,D=w.transmission>0,U=L&&!!w.anisotropyMap,j=re&&!!w.clearcoatMap,K=re&&!!w.clearcoatNormalMap,G=re&&!!w.clearcoatRoughnessMap,k=A&&!!w.iridescenceMap,V=A&&!!w.iridescenceThicknessMap,ie=_&&!!w.sheenColorMap,de=_&&!!w.sheenRoughnessMap,ce=!!w.specularMap,oe=!!w.specularColorMap,Me=!!w.specularIntensityMap,Ee=D&&!!w.transmissionMap,Be=D&&!!w.thicknessMap,W=!!w.gradientMap,_e=!!w.alphaMap,le=w.alphaTest>0,ge=!!w.alphaHash,Ae=!!w.extensions;let he=pn;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(he=n.toneMapping);const Ue={shaderID:pe,shaderType:w.type,shaderName:w.name,vertexShader:ye,fragmentShader:Ge,defines:w.defines,customVertexShaderID:se,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Ze,matcap:Ve,envMap:xe,envMapMode:xe&&te.mapping,envMapCubeUVHeight:ue,aoMap:fe,lightMap:Ce,bumpMap:Pe,normalMap:Ye,displacementMap:je,emissiveMap:$e,normalMapObjectSpace:Ye&&w.normalMapType===Z0,normalMapTangentSpace:Ye&&w.normalMapType===Ho,packedNormalMap:Ye&&w.normalMapType===Ho&&dy(w.normalMap.format),metalnessMap:rt,roughnessMap:$,anisotropy:L,anisotropyMap:U,clearcoat:re,clearcoatMap:j,clearcoatNormalMap:K,clearcoatRoughnessMap:G,dispersion:ae,iridescence:A,iridescenceMap:k,iridescenceThicknessMap:V,sheen:_,sheenColorMap:ie,sheenRoughnessMap:de,specularMap:ce,specularColorMap:oe,specularIntensityMap:Me,transmission:D,transmissionMap:Ee,thicknessMap:Be,gradientMap:W,opaque:w.transparent===!1&&w.blending===zi&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:le,alphaHash:ge,combine:w.combine,mapUv:Ze&&x(w.map.channel),aoMapUv:fe&&x(w.aoMap.channel),lightMapUv:Ce&&x(w.lightMap.channel),bumpMapUv:Pe&&x(w.bumpMap.channel),normalMapUv:Ye&&x(w.normalMap.channel),displacementMapUv:je&&x(w.displacementMap.channel),emissiveMapUv:$e&&x(w.emissiveMap.channel),metalnessMapUv:rt&&x(w.metalnessMap.channel),roughnessMapUv:$&&x(w.roughnessMap.channel),anisotropyMapUv:U&&x(w.anisotropyMap.channel),clearcoatMapUv:j&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:K&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:V&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:de&&x(w.sheenRoughnessMap.channel),specularMapUv:ce&&x(w.specularMap.channel),specularColorMapUv:oe&&x(w.specularColorMap.channel),specularIntensityMapUv:Me&&x(w.specularIntensityMap.channel),transmissionMapUv:Ee&&x(w.transmissionMap.channel),thicknessMapUv:Be&&x(w.thicknessMap.channel),alphaMapUv:_e&&x(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ye||L),vertexNormals:!!z.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Ze||_e),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||z.attributes.normal===void 0&&Ye===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Ze&&w.map.isVideoTexture===!0&&Qe.getTransfer(w.map.colorSpace)===ct,decodeVideoTextureEmissive:$e&&w.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(w.emissiveMap.colorSpace)===ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Sn,flipSided:w.side===Gt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ae&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&w.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function g(w){const T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)T.push(I),T.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(h(T,w),M(T,w),T.push(n.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function h(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function M(w,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function S(w){const T=m[w.type];let I;if(T){const R=dn[T];I=Ix.clone(R.uniforms)}else I=w.uniforms;return I}function y(w,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new ay(n,T,w,s),d.push(I),u.set(T,I)),I}function E(w){if(--w.usedTimes===0){const T=d.indexOf(w);d[T]=d[d.length-1],d.pop(),u.delete(w.cacheKey),w.destroy()}}function b(w){c.remove(w)}function N(){c.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:S,acquireProgram:y,releaseProgram:E,releaseShaderCache:b,programs:d,dispose:N}}function hy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,l){n.get(o)[c]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function cd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ld(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function c(p,m,x,v,g,h){let M=n[e];return M===void 0?(M={id:p.id,object:p,geometry:m,material:x,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:g,group:h},n[e]=M):(M.id=p.id,M.object=p,M.geometry=m,M.material=x,M.materialVariant=o(p),M.groupOrder=v,M.renderOrder=p.renderOrder,M.z=g,M.group=h),e++,M}function l(p,m,x,v,g,h){const M=c(p,m,x,v,g,h);x.transmission>0?i.push(M):x.transparent===!0?s.push(M):t.push(M)}function d(p,m,x,v,g,h){const M=c(p,m,x,v,g,h);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(p,m,x){t.length>1&&t.sort(p||fy),i.length>1&&i.sort(m||cd),s.length>1&&s.sort(m||cd),x&&(t.reverse(),i.reverse(),s.reverse())}function f(){for(let p=e,m=n.length;p<m;p++){const x=n[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:d,finish:f,sort:u}}function py(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ld,n.set(i,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function my(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Je};break;case"SpotLight":t={position:new J,direction:new J,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function xy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gy=0;function _y(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vy(n){const e=new my,t=xy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new J);const s=new J,r=new _t,o=new _t;function c(d){let u=0,f=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,x=0,v=0,g=0,h=0,M=0,S=0,y=0,E=0,b=0,N=0;d.sort(_y);for(let T=0,I=d.length;T<I;T++){const R=d[T],P=R.color,O=R.intensity,B=R.distance;let z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vi?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*O,f+=P.g*O,p+=P.b*O;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],O);N++}else if(R.isDirectionalLight){const Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,te=t.get(R);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=Y,m++}else if(R.isSpotLight){const Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(P).multiplyScalar(O),Y.distance=B,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[v]=Y;const X=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,X.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[v]=X.matrix,R.castShadow){const te=t.get(R);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=z,y++}v++}else if(R.isRectAreaLight){const Y=e.get(R);Y.color.copy(P).multiplyScalar(O),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=Y,g++}else if(R.isPointLight){const Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){const X=R.shadow,te=t.get(R);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,i.pointShadow[x]=te,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=R.shadow.matrix,S++}i.point[x]=Y,x++}else if(R.isHemisphereLight){const Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(O),Y.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[h]=Y,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;const w=i.hash;(w.directionalLength!==m||w.pointLength!==x||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==h||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==y||w.numSpotMaps!==E||w.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=N,w.directionalLength=m,w.pointLength=x,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=h,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=y,w.numSpotMaps=E,w.numLightProbes=N,i.version=gy++)}function l(d,u){let f=0,p=0,m=0,x=0,v=0;const g=u.matrixWorldInverse;for(let h=0,M=d.length;h<M;h++){const S=d[h];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const y=i.rectArea[x];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:c,setupView:l,state:i}}function dd(n){const e=new vy(n),t=[],i=[],s=[];function r(p){f.camera=p,t.length=0,i.length=0,s.length=0}function o(p){t.push(p)}function c(p){i.push(p)}function l(p){s.push(p)}function d(){e.setup(t)}function u(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:d,setupLightsView:u,pushLight:o,pushShadow:c,pushLightProbeGrid:l}}function My(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let c;return o===void 0?(c=new dd(n),e.set(s,[c])):r>=o.length?(c=new dd(n),o.push(c)):c=o[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`,wy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Sy=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],ud=new _t,ls=new J,Da=new J;function Ey(n,e,t){let i=new mc;const s=new tt,r=new tt,o=new gt,c=new Ox,l=new Bx,d={},u=t.maxTextureSize,f={[$n]:Gt,[Gt]:$n,[Sn]:Sn},p=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:yy,fragmentShader:by}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ut;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xt(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let h=this.type;this.render=function(b,N,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===R0&&(He("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ur);const T=n.getRenderTarget(),I=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Rn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=h!==this.type;O&&N.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=b.length;B<z;B++){const Y=b[B],X=Y.shadow;if(X===void 0){He("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const te=X.getFrameExtents();s.multiply(te),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,X.mapSize.y=r.y));const ue=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=ue,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ms){if(Y.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mn(s.x,s.y,{format:vi,type:Nn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new qi(s.x,s.y,un),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Pn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Nt,X.map.depthTexture.magFilter=Nt}else Y.isPointLight?(X.map=new Zu(s.x),X.map.depthTexture=new Px(s.x,gn)):(X.map=new mn(s.x,s.y),X.map.depthTexture=new qi(s.x,s.y,gn)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Pn,this.type===ur?(X.map.depthTexture.compareFunction=ue?fc:hc,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Nt,X.map.depthTexture.magFilter=Nt);X.camera.updateProjectionMatrix()}const pe=X.map.isWebGLCubeRenderTarget?6:1;for(let me=0;me<pe;me++){if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,me),n.clear();else{me===0&&(n.setRenderTarget(X.map),n.clear());const be=X.getViewport(me);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),P.viewport(o)}if(Y.isPointLight){const be=X.camera,Oe=X.matrix,ye=Y.distance||be.far;ye!==be.far&&(be.far=ye,be.updateProjectionMatrix()),ls.setFromMatrixPosition(Y.matrixWorld),be.position.copy(ls),Da.copy(be.position),Da.add(wy[me]),be.up.copy(Sy[me]),be.lookAt(Da),be.updateMatrixWorld(),Oe.makeTranslation(-ls.x,-ls.y,-ls.z),ud.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ud,be.coordinateSystem,be.reversedDepth)}else X.updateMatrices(Y);i=X.getFrustum(),y(N,w,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===ms&&M(X,w),X.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(T,I,R)};function M(b,N){const w=e.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new mn(s.x,s.y,{format:vi,type:Nn})),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(N,null,w,p,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(N,null,w,m,v,null)}function S(b,N,w,T){let I=null;const R=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)I=R;else if(I=w.isPointLight===!0?l:c,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const P=I.uuid,O=N.uuid;let B=d[P];B===void 0&&(B={},d[P]=B);let z=B[O];z===void 0&&(z=I.clone(),B[O]=z,N.addEventListener("dispose",E)),I=z}if(I.visible=N.visible,I.wireframe=N.wireframe,T===ms?I.side=N.shadowSide!==null?N.shadowSide:N.side:I.side=N.shadowSide!==null?N.shadowSide:f[N.side],I.alphaMap=N.alphaMap,I.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,I.map=N.map,I.clipShadows=N.clipShadows,I.clippingPlanes=N.clippingPlanes,I.clipIntersection=N.clipIntersection,I.displacementMap=N.displacementMap,I.displacementScale=N.displacementScale,I.displacementBias=N.displacementBias,I.wireframeLinewidth=N.wireframeLinewidth,I.linewidth=N.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const P=n.properties.get(I);P.light=w}return I}function y(b,N,w,T,I){if(b.visible===!1)return;if(b.layers.test(N.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ms)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const O=e.update(b),B=b.material;if(Array.isArray(B)){const z=O.groups;for(let Y=0,X=z.length;Y<X;Y++){const te=z[Y],ue=B[te.materialIndex];if(ue&&ue.visible){const pe=S(b,ue,T,I);b.onBeforeShadow(n,b,N,w,O,pe,te),n.renderBufferDirect(w,null,O,pe,b,te),b.onAfterShadow(n,b,N,w,O,pe,te)}}}else if(B.visible){const z=S(b,B,T,I);b.onBeforeShadow(n,b,N,w,O,z,null),n.renderBufferDirect(w,null,O,z,b,null),b.onAfterShadow(n,b,N,w,O,z,null)}}const P=b.children;for(let O=0,B=P.length;O<B;O++)y(P[O],N,w,T,I)}function E(b){b.target.removeEventListener("dispose",E);for(const w in d){const T=d[w],I=b.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function Ty(n,e){function t(){let W=!1;const _e=new gt;let le=null;const ge=new gt(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!W&&(n.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){W=Ae},setClear:function(Ae,he,Ue,De,vt){vt===!0&&(Ae*=De,he*=De,Ue*=De),_e.set(Ae,he,Ue,De),ge.equals(_e)===!1&&(n.clearColor(Ae,he,Ue,De),ge.copy(_e))},reset:function(){W=!1,le=null,ge.set(-1,0,0,0)}}}function i(){let W=!1,_e=!1,le=null,ge=null,Ae=null;return{setReversed:function(he){if(_e!==he){const Ue=e.get("EXT_clip_control");he?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),_e=he;const De=Ae;Ae=null,this.setClear(De)}},getReversed:function(){return _e},setTest:function(he){he?Z(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(he){le!==he&&!W&&(n.depthMask(he),le=he)},setFunc:function(he){if(_e&&(he=ox[he]),ge!==he){switch(he){case io:n.depthFunc(n.NEVER);break;case so:n.depthFunc(n.ALWAYS);break;case ro:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case ao:n.depthFunc(n.EQUAL);break;case oo:n.depthFunc(n.GEQUAL);break;case co:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=he}},setLocked:function(he){W=he},setClear:function(he){Ae!==he&&(Ae=he,_e&&(he=1-he),n.clearDepth(he))},reset:function(){W=!1,le=null,ge=null,Ae=null,_e=!1}}}function s(){let W=!1,_e=null,le=null,ge=null,Ae=null,he=null,Ue=null,De=null,vt=null;return{setTest:function(ht){W||(ht?Z(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ht){_e!==ht&&!W&&(n.stencilMask(ht),_e=ht)},setFunc:function(ht,sn,rn){(le!==ht||ge!==sn||Ae!==rn)&&(n.stencilFunc(ht,sn,rn),le=ht,ge=sn,Ae=rn)},setOp:function(ht,sn,rn){(he!==ht||Ue!==sn||De!==rn)&&(n.stencilOp(ht,sn,rn),he=ht,Ue=sn,De=rn)},setLocked:function(ht){W=ht},setClear:function(ht){vt!==ht&&(n.clearStencil(ht),vt=ht)},reset:function(){W=!1,_e=null,le=null,ge=null,Ae=null,he=null,Ue=null,De=null,vt=null}}}const r=new t,o=new i,c=new s,l=new WeakMap,d=new WeakMap;let u={},f={},p={},m=new WeakMap,x=[],v=null,g=!1,h=null,M=null,S=null,y=null,E=null,b=null,N=null,w=new Je(0,0,0),T=0,I=!1,R=null,P=null,O=null,B=null,z=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,te=0;const ue=n.getParameter(n.VERSION);ue.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ue)[1]),X=te>=1):ue.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),X=te>=2);let pe=null,me={};const be=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ye=new gt().fromArray(be),Ge=new gt().fromArray(Oe);function se(W,_e,le,ge){const Ae=new Uint8Array(4),he=n.createTexture();n.bindTexture(W,he),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<le;Ue++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(_e+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return he}const H={};H[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Z(n.DEPTH_TEST),o.setFunc($i),Pe(!1),Ye(hl),Z(n.CULL_FACE),fe(Rn);function Z(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function ve(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function Ie(W,_e){return p[W]!==_e?(n.bindFramebuffer(W,_e),p[W]=_e,W===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=_e),W===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Re(W,_e){let le=x,ge=!1;if(W){le=m.get(_e),le===void 0&&(le=[],m.set(_e,le));const Ae=W.textures;if(le.length!==Ae.length||le[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ue=Ae.length;he<Ue;he++)le[he]=n.COLOR_ATTACHMENT0+he;le.length=Ae.length,ge=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ge=!0);ge&&n.drawBuffers(le)}function Ze(W){return v!==W?(n.useProgram(W),v=W,!0):!1}const Ve={[ri]:n.FUNC_ADD,[N0]:n.FUNC_SUBTRACT,[P0]:n.FUNC_REVERSE_SUBTRACT};Ve[L0]=n.MIN,Ve[I0]=n.MAX;const xe={[D0]:n.ZERO,[F0]:n.ONE,[U0]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[G0]:n.SRC_ALPHA_SATURATE,[z0]:n.DST_COLOR,[B0]:n.DST_ALPHA,[O0]:n.ONE_MINUS_SRC_COLOR,[no]:n.ONE_MINUS_SRC_ALPHA,[j0]:n.ONE_MINUS_DST_COLOR,[k0]:n.ONE_MINUS_DST_ALPHA,[H0]:n.CONSTANT_COLOR,[V0]:n.ONE_MINUS_CONSTANT_COLOR,[W0]:n.CONSTANT_ALPHA,[$0]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(W,_e,le,ge,Ae,he,Ue,De,vt,ht){if(W===Rn){g===!0&&(ve(n.BLEND),g=!1);return}if(g===!1&&(Z(n.BLEND),g=!0),W!==C0){if(W!==h||ht!==I){if((M!==ri||E!==ri)&&(n.blendEquation(n.FUNC_ADD),M=ri,E=ri),ht)switch(W){case zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.ONE,n.ONE);break;case fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",W);break}else switch(W){case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fl:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",W);break}S=null,y=null,b=null,N=null,w.set(0,0,0),T=0,h=W,I=ht}return}Ae=Ae||_e,he=he||le,Ue=Ue||ge,(_e!==M||Ae!==E)&&(n.blendEquationSeparate(Ve[_e],Ve[Ae]),M=_e,E=Ae),(le!==S||ge!==y||he!==b||Ue!==N)&&(n.blendFuncSeparate(xe[le],xe[ge],xe[he],xe[Ue]),S=le,y=ge,b=he,N=Ue),(De.equals(w)===!1||vt!==T)&&(n.blendColor(De.r,De.g,De.b,vt),w.copy(De),T=vt),h=W,I=!1}function Ce(W,_e){W.side===Sn?ve(n.CULL_FACE):Z(n.CULL_FACE);let le=W.side===Gt;_e&&(le=!le),Pe(le),W.blending===zi&&W.transparent===!1?fe(Rn):fe(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const ge=W.stencilWrite;c.setTest(ge),ge&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),$e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(W){R!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),R=W)}function Ye(W){W!==T0?(Z(n.CULL_FACE),W!==P&&(W===hl?n.cullFace(n.BACK):W===A0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),P=W}function je(W){W!==O&&(X&&n.lineWidth(W),O=W)}function $e(W,_e,le){W?(Z(n.POLYGON_OFFSET_FILL),(B!==_e||z!==le)&&(B=_e,z=le,o.getReversed()&&(_e=-_e),n.polygonOffset(_e,le))):ve(n.POLYGON_OFFSET_FILL)}function rt(W){W?Z(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function $(W){W===void 0&&(W=n.TEXTURE0+Y-1),pe!==W&&(n.activeTexture(W),pe=W)}function L(W,_e,le){le===void 0&&(pe===null?le=n.TEXTURE0+Y-1:le=pe);let ge=me[le];ge===void 0&&(ge={type:void 0,texture:void 0},me[le]=ge),(ge.type!==W||ge.texture!==_e)&&(pe!==le&&(n.activeTexture(le),pe=le),n.bindTexture(W,_e||H[W]),ge.type=W,ge.texture=_e)}function re(){const W=me[pe];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ae(){try{n.compressedTexImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function A(){try{n.compressedTexImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function _(){try{n.texSubImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function D(){try{n.texSubImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function U(){try{n.compressedTexSubImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function K(){try{n.texStorage2D(...arguments)}catch(W){it("WebGLState:",W)}}function G(){try{n.texStorage3D(...arguments)}catch(W){it("WebGLState:",W)}}function k(){try{n.texImage2D(...arguments)}catch(W){it("WebGLState:",W)}}function V(){try{n.texImage3D(...arguments)}catch(W){it("WebGLState:",W)}}function ie(W){return f[W]!==void 0?f[W]:n.getParameter(W)}function de(W,_e){f[W]!==_e&&(n.pixelStorei(W,_e),f[W]=_e)}function ce(W){ye.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ye.copy(W))}function oe(W){Ge.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Ge.copy(W))}function Me(W,_e){let le=d.get(_e);le===void 0&&(le=new WeakMap,d.set(_e,le));let ge=le.get(W);ge===void 0&&(ge=n.getUniformBlockIndex(_e,W.name),le.set(W,ge))}function Ee(W,_e){const ge=d.get(_e).get(W);l.get(_e)!==ge&&(n.uniformBlockBinding(_e,ge,W.__bindingPointIndex),l.set(_e,ge))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},pe=null,me={},p={},m=new WeakMap,x=[],v=null,g=!1,h=null,M=null,S=null,y=null,E=null,b=null,N=null,w=new Je(0,0,0),T=0,I=!1,R=null,P=null,O=null,B=null,z=null,ye.set(0,0,n.canvas.width,n.canvas.height),Ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Z,disable:ve,bindFramebuffer:Ie,drawBuffers:Re,useProgram:Ze,setBlending:fe,setMaterial:Ce,setFlipSided:Pe,setCullFace:Ye,setLineWidth:je,setPolygonOffset:$e,setScissorTest:rt,activeTexture:$,bindTexture:L,unbindTexture:re,compressedTexImage2D:ae,compressedTexImage3D:A,texImage2D:k,texImage3D:V,pixelStorei:de,getParameter:ie,updateUBOMapping:Me,uniformBlockBinding:Ee,texStorage2D:K,texStorage3D:G,texSubImage2D:_,texSubImage3D:D,compressedTexSubImage2D:U,compressedTexSubImage3D:j,scissor:ce,viewport:oe,reset:Be}}function Ay(n,e,t,i,s,r,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new tt,u=new WeakMap,f=new Set;let p;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,_){return x?new OffscreenCanvas(A,_):Tr("canvas")}function g(A,_,D){let U=1;const j=ae(A);if((j.width>D||j.height>D)&&(U=D/Math.max(j.width,j.height)),U<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(U*j.width),G=Math.floor(U*j.height);p===void 0&&(p=v(K,G));const k=_?v(K,G):p;return k.width=K,k.height=G,k.getContext("2d").drawImage(A,0,0,K,G),He("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+K+"x"+G+")."),k}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function h(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,_,D,U,j,K=!1){if(A!==null){if(n[A]!==void 0)return n[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G;U&&(G=e.get("EXT_texture_norm16"),G||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=_;if(_===n.RED&&(D===n.FLOAT&&(k=n.R32F),D===n.HALF_FLOAT&&(k=n.R16F),D===n.UNSIGNED_BYTE&&(k=n.R8),D===n.UNSIGNED_SHORT&&G&&(k=G.R16_EXT),D===n.SHORT&&G&&(k=G.R16_SNORM_EXT)),_===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.R8UI),D===n.UNSIGNED_SHORT&&(k=n.R16UI),D===n.UNSIGNED_INT&&(k=n.R32UI),D===n.BYTE&&(k=n.R8I),D===n.SHORT&&(k=n.R16I),D===n.INT&&(k=n.R32I)),_===n.RG&&(D===n.FLOAT&&(k=n.RG32F),D===n.HALF_FLOAT&&(k=n.RG16F),D===n.UNSIGNED_BYTE&&(k=n.RG8),D===n.UNSIGNED_SHORT&&G&&(k=G.RG16_EXT),D===n.SHORT&&G&&(k=G.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.RG8UI),D===n.UNSIGNED_SHORT&&(k=n.RG16UI),D===n.UNSIGNED_INT&&(k=n.RG32UI),D===n.BYTE&&(k=n.RG8I),D===n.SHORT&&(k=n.RG16I),D===n.INT&&(k=n.RG32I)),_===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.RGB8UI),D===n.UNSIGNED_SHORT&&(k=n.RGB16UI),D===n.UNSIGNED_INT&&(k=n.RGB32UI),D===n.BYTE&&(k=n.RGB8I),D===n.SHORT&&(k=n.RGB16I),D===n.INT&&(k=n.RGB32I)),_===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),D===n.UNSIGNED_INT&&(k=n.RGBA32UI),D===n.BYTE&&(k=n.RGBA8I),D===n.SHORT&&(k=n.RGBA16I),D===n.INT&&(k=n.RGBA32I)),_===n.RGB&&(D===n.UNSIGNED_SHORT&&G&&(k=G.RGB16_EXT),D===n.SHORT&&G&&(k=G.RGB16_SNORM_EXT),D===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),_===n.RGBA){const V=K?Er:Qe.getTransfer(j);D===n.FLOAT&&(k=n.RGBA32F),D===n.HALF_FLOAT&&(k=n.RGBA16F),D===n.UNSIGNED_BYTE&&(k=V===ct?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT&&G&&(k=G.RGBA16_EXT),D===n.SHORT&&G&&(k=G.RGBA16_SNORM_EXT),D===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function E(A,_){let D;return A?_===null||_===gn||_===Ms?D=n.DEPTH24_STENCIL8:_===un?D=n.DEPTH32F_STENCIL8:_===vs&&(D=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gn||_===Ms?D=n.DEPTH_COMPONENT24:_===un?D=n.DEPTH_COMPONENT32F:_===vs&&(D=n.DEPTH_COMPONENT16),D}function b(A,_){return h(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nt&&A.minFilter!==Dt?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function N(A){const _=A.target;_.removeEventListener("dispose",N),T(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&f.delete(_)}function w(A){const _=A.target;_.removeEventListener("dispose",w),R(_)}function T(A){const _=i.get(A);if(_.__webglInit===void 0)return;const D=A.source,U=m.get(D);if(U){const j=U[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&I(A),Object.keys(U).length===0&&m.delete(D)}i.remove(A)}function I(A){const _=i.get(A);n.deleteTexture(_.__webglTexture);const D=A.source,U=m.get(D);delete U[_.__cacheKey],o.memory.textures--}function R(A){const _=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(_.__webglFramebuffer[U]))for(let j=0;j<_.__webglFramebuffer[U].length;j++)n.deleteFramebuffer(_.__webglFramebuffer[U][j]);else n.deleteFramebuffer(_.__webglFramebuffer[U]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[U])}else{if(Array.isArray(_.__webglFramebuffer))for(let U=0;U<_.__webglFramebuffer.length;U++)n.deleteFramebuffer(_.__webglFramebuffer[U]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let U=0;U<_.__webglColorRenderbuffer.length;U++)_.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[U]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const D=A.textures;for(let U=0,j=D.length;U<j;U++){const K=i.get(D[U]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(D[U])}i.remove(A)}let P=0;function O(){P=0}function B(){return P}function z(A){P=A}function Y(){const A=P;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function X(A){const _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function te(A,_){const D=i.get(A);if(A.isVideoTexture&&L(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&D.__version!==A.version){const U=A.image;if(U===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(D,A,_);return}}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+_)}function ue(A,_){const D=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){ve(D,A,_);return}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+_)}function pe(A,_){const D=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){ve(D,A,_);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+_)}function me(A,_){const D=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&D.__version!==A.version){Ie(D,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+_)}const be={[uo]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[ho]:n.MIRRORED_REPEAT},Oe={[Nt]:n.NEAREST,[Y0]:n.NEAREST_MIPMAP_NEAREST,[Fs]:n.NEAREST_MIPMAP_LINEAR,[Dt]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},ye={[J0]:n.NEVER,[ix]:n.ALWAYS,[Q0]:n.LESS,[hc]:n.LEQUAL,[ex]:n.EQUAL,[fc]:n.GEQUAL,[tx]:n.GREATER,[nx]:n.NOTEQUAL};function Ge(A,_){if(_.type===un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Dt||_.magFilter===ia||_.magFilter===Fs||_.magFilter===di||_.minFilter===Dt||_.minFilter===ia||_.minFilter===Fs||_.minFilter===di)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,be[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,be[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,be[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Oe[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Oe[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nt||_.minFilter!==Fs&&_.minFilter!==di||_.type===un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function se(A,_){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",N));const U=_.source;let j=m.get(U);j===void 0&&(j={},m.set(U,j));const K=X(_);if(K!==A.__cacheKey){j[K]===void 0&&(j[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),j[K].usedTimes++;const G=j[A.__cacheKey];G!==void 0&&(j[A.__cacheKey].usedTimes--,G.usedTimes===0&&I(_)),A.__cacheKey=K,A.__webglTexture=j[K].texture}return D}function H(A,_,D){return Math.floor(Math.floor(A/D)/_)}function Z(A,_,D,U){const K=A.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,D,U,_.data);else{K.sort((de,ce)=>de.start-ce.start);let G=0;for(let de=1;de<K.length;de++){const ce=K[G],oe=K[de],Me=ce.start+ce.count,Ee=H(oe.start,_.width,4),Be=H(ce.start,_.width,4);oe.start<=Me+1&&Ee===Be&&H(oe.start+oe.count-1,_.width,4)===Ee?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++G,K[G]=oe)}K.length=G+1;const k=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let de=0,ce=K.length;de<ce;de++){const oe=K[de],Me=Math.floor(oe.start/4),Ee=Math.ceil(oe.count/4),Be=Me%_.width,W=Math.floor(Me/_.width),_e=Ee,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,Be,W,_e,le,D,U,_.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function ve(A,_,D){let U=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(U=n.TEXTURE_3D);const j=se(A,_),K=_.source;t.bindTexture(U,A.__webglTexture,n.TEXTURE0+D);const G=i.get(K);if(K.version!==G.__version||j===!0){if(t.activeTexture(n.TEXTURE0+D),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const le=Qe.getPrimaries(Qe.workingColorSpace),ge=_.colorSpace===Gn?null:Qe.getPrimaries(_.colorSpace),Ae=_.colorSpace===Gn||le===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let V=g(_.image,!1,s.maxTextureSize);V=re(_,V);const ie=r.convert(_.format,_.colorSpace),de=r.convert(_.type);let ce=y(_.internalFormat,ie,de,_.normalized,_.colorSpace,_.isVideoTexture);Ge(U,_);let oe;const Me=_.mipmaps,Ee=_.isVideoTexture!==!0,Be=G.__version===void 0||j===!0,W=K.dataReady,_e=b(_,V);if(_.isDepthTexture)ce=E(_.format===ui,_.type),Be&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,ce,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ce,V.width,V.height,0,ie,de,null));else if(_.isDataTexture)if(Me.length>0){Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,_e,ce,Me[0].width,Me[0].height);for(let le=0,ge=Me.length;le<ge;le++)oe=Me[le],Ee?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,ie,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ce,oe.width,oe.height,0,ie,de,oe.data);_.generateMipmaps=!1}else Ee?(Be&&t.texStorage2D(n.TEXTURE_2D,_e,ce,V.width,V.height),W&&Z(_,V,ie,de)):t.texImage2D(n.TEXTURE_2D,0,ce,V.width,V.height,0,ie,de,V.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ee&&Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ce,Me[0].width,Me[0].height,V.depth);for(let le=0,ge=Me.length;le<ge;le++)if(oe=Me[le],_.format!==nn)if(ie!==null)if(Ee){if(W)if(_.layerUpdates.size>0){const Ae=Gl(oe.width,oe.height,_.format,_.type);for(const he of _.layerUpdates){const Ue=oe.data.subarray(he*Ae/oe.data.BYTES_PER_ELEMENT,(he+1)*Ae/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,he,oe.width,oe.height,1,ie,Ue)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,ie,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ce,oe.width,oe.height,V.depth,0,oe.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,V.depth,ie,de,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ce,oe.width,oe.height,V.depth,0,ie,de,oe.data)}else{Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,_e,ce,Me[0].width,Me[0].height);for(let le=0,ge=Me.length;le<ge;le++)oe=Me[le],_.format!==nn?ie!==null?Ee?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,ie,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ce,oe.width,oe.height,0,oe.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe.width,oe.height,ie,de,oe.data):t.texImage2D(n.TEXTURE_2D,le,ce,oe.width,oe.height,0,ie,de,oe.data)}else if(_.isDataArrayTexture)if(Ee){if(Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ce,V.width,V.height,V.depth),W)if(_.layerUpdates.size>0){const le=Gl(V.width,V.height,_.format,_.type);for(const ge of _.layerUpdates){const Ae=V.data.subarray(ge*le/V.data.BYTES_PER_ELEMENT,(ge+1)*le/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,V.width,V.height,1,ie,de,Ae)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,de,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,V.width,V.height,V.depth,0,ie,de,V.data);else if(_.isData3DTexture)Ee?(Be&&t.texStorage3D(n.TEXTURE_3D,_e,ce,V.width,V.height,V.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ie,de,V.data)):t.texImage3D(n.TEXTURE_3D,0,ce,V.width,V.height,V.depth,0,ie,de,V.data);else if(_.isFramebufferTexture){if(Be)if(Ee)t.texStorage2D(n.TEXTURE_2D,_e,ce,V.width,V.height);else{let le=V.width,ge=V.height;for(let Ae=0;Ae<_e;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,ce,le,ge,0,ie,de,null),le>>=1,ge>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),V.parentNode!==le){le.appendChild(V),f.add(_),le.onpaint=ge=>{const Ae=ge.changedElements;for(const he of f)Ae.includes(he.image)&&(he.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const Ae=n.RGBA,he=n.RGBA,Ue=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,he,Ue,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ee&&Be){const le=ae(Me[0]);t.texStorage2D(n.TEXTURE_2D,_e,ce,le.width,le.height)}for(let le=0,ge=Me.length;le<ge;le++)oe=Me[le],Ee?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ie,de,oe):t.texImage2D(n.TEXTURE_2D,le,ce,ie,de,oe);_.generateMipmaps=!1}else if(Ee){if(Be){const le=ae(V);t.texStorage2D(n.TEXTURE_2D,_e,ce,le.width,le.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,de,V)}else t.texImage2D(n.TEXTURE_2D,0,ce,ie,de,V);h(_)&&M(U),G.__version=K.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Ie(A,_,D){if(_.image.length!==6)return;const U=se(A,_),j=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+D);const K=i.get(j);if(j.version!==K.__version||U===!0){t.activeTexture(n.TEXTURE0+D);const G=Qe.getPrimaries(Qe.workingColorSpace),k=_.colorSpace===Gn?null:Qe.getPrimaries(_.colorSpace),V=_.colorSpace===Gn||G===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ie=_.isCompressedTexture||_.image[0].isCompressedTexture,de=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let he=0;he<6;he++)!ie&&!de?ce[he]=g(_.image[he],!0,s.maxCubemapSize):ce[he]=de?_.image[he].image:_.image[he],ce[he]=re(_,ce[he]);const oe=ce[0],Me=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),Be=y(_.internalFormat,Me,Ee,_.normalized,_.colorSpace),W=_.isVideoTexture!==!0,_e=K.__version===void 0||U===!0,le=j.dataReady;let ge=b(_,oe);Ge(n.TEXTURE_CUBE_MAP,_);let Ae;if(ie){W&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Be,oe.width,oe.height);for(let he=0;he<6;he++){Ae=ce[he].mipmaps;for(let Ue=0;Ue<Ae.length;Ue++){const De=Ae[Ue];_.format!==nn?Me!==null?W?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,0,0,De.width,De.height,Me,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,Be,De.width,De.height,0,De.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,0,0,De.width,De.height,Me,Ee,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,Be,De.width,De.height,0,Me,Ee,De.data)}}}else{if(Ae=_.mipmaps,W&&_e){Ae.length>0&&ge++;const he=ae(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Be,he.width,he.height)}for(let he=0;he<6;he++)if(de){W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ce[he].width,ce[he].height,Me,Ee,ce[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Be,ce[he].width,ce[he].height,0,Me,Ee,ce[he].data);for(let Ue=0;Ue<Ae.length;Ue++){const vt=Ae[Ue].image[he].image;W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,0,0,vt.width,vt.height,Me,Ee,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,Be,vt.width,vt.height,0,Me,Ee,vt.data)}}else{W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Me,Ee,ce[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Be,Me,Ee,ce[he]);for(let Ue=0;Ue<Ae.length;Ue++){const De=Ae[Ue];W?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,0,0,Me,Ee,De.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,Be,Me,Ee,De.image[he])}}}h(_)&&M(n.TEXTURE_CUBE_MAP),K.__version=j.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Re(A,_,D,U,j,K){const G=r.convert(D.format,D.colorSpace),k=r.convert(D.type),V=y(D.internalFormat,G,k,D.normalized,D.colorSpace),ie=i.get(_),de=i.get(D);if(de.__renderTarget=_,!ie.__hasExternalTextures){const ce=Math.max(1,_.width>>K),oe=Math.max(1,_.height>>K);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,K,V,ce,oe,_.depth,0,G,k,null):t.texImage2D(j,K,V,ce,oe,0,G,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),$(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,j,de.__webglTexture,0,rt(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,j,de.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(A,_,D){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){const U=_.depthTexture,j=U&&U.isDepthTexture?U.type:null,K=E(_.stencilBuffer,j),G=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(_),K,_.width,_.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(_),K,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,K,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,A)}else{const U=_.textures;for(let j=0;j<U.length;j++){const K=U[j],G=r.convert(K.format,K.colorSpace),k=r.convert(K.type),V=y(K.internalFormat,G,k,K.normalized,K.colorSpace);$(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(_),V,_.width,_.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(_),V,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,V,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(A,_,D){const U=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(_.depthTexture);if(j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),U){if(j.__webglInit===void 0&&(j.__webglInit=!0,_.depthTexture.addEventListener("dispose",N)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,_.depthTexture);const ie=r.convert(_.depthTexture.format),de=r.convert(_.depthTexture.type);let ce;_.depthTexture.format===Pn?ce=n.DEPTH_COMPONENT24:_.depthTexture.format===ui&&(ce=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ce,_.width,_.height,0,ie,de,null)}}else te(_.depthTexture,0);const K=j.__webglTexture,G=rt(_),k=U?n.TEXTURE_CUBE_MAP_POSITIVE_X+D:n.TEXTURE_2D,V=_.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Pn)$(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,k,K,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,V,k,K,0);else if(_.depthTexture.format===ui)$(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,k,K,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,V,k,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(A){const _=i.get(A),D=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){const U=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),U){const j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,U.removeEventListener("dispose",j)};U.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=U}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(D)for(let U=0;U<6;U++)Ve(_.__webglFramebuffer[U],A,U);else{const U=A.texture.mipmaps;U&&U.length>0?Ve(_.__webglFramebuffer[0],A,0):Ve(_.__webglFramebuffer,A,0)}else if(D){_.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[U]),_.__webglDepthbuffer[U]===void 0)_.__webglDepthbuffer[U]=n.createRenderbuffer(),Ze(_.__webglDepthbuffer[U],A,!1);else{const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[U];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,K)}}else{const U=A.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ze(_.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(A,_,D){const U=i.get(A);_!==void 0&&Re(U.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&xe(A)}function Ce(A){const _=A.texture,D=i.get(A),U=i.get(_);A.addEventListener("dispose",w);const j=A.textures,K=A.isWebGLCubeRenderTarget===!0,G=j.length>1;if(G||(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=_.version,o.memory.textures++),K){D.__webglFramebuffer=[];for(let k=0;k<6;k++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[k]=[];for(let V=0;V<_.mipmaps.length;V++)D.__webglFramebuffer[k][V]=n.createFramebuffer()}else D.__webglFramebuffer[k]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let k=0;k<_.mipmaps.length;k++)D.__webglFramebuffer[k]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(G)for(let k=0,V=j.length;k<V;k++){const ie=i.get(j[k]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&$(A)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let k=0;k<j.length;k++){const V=j[k];D.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[k]);const ie=r.convert(V.format,V.colorSpace),de=r.convert(V.type),ce=y(V.internalFormat,ie,de,V.normalized,V.colorSpace,A.isXRRenderTarget===!0),oe=rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,D.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(D.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,_);for(let k=0;k<6;k++)if(_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)Re(D.__webglFramebuffer[k][V],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,V);else Re(D.__webglFramebuffer[k],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);h(_)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){for(let k=0,V=j.length;k<V;k++){const ie=j[k],de=i.get(ie);let ce=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,de.__webglTexture),Ge(ce,ie),Re(D.__webglFramebuffer,A,ie,n.COLOR_ATTACHMENT0+k,ce,0),h(ie)&&M(ce)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(k=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,U.__webglTexture),Ge(k,_),_.mipmaps&&_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)Re(D.__webglFramebuffer[V],A,_,n.COLOR_ATTACHMENT0,k,V);else Re(D.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,k,0);h(_)&&M(k),t.unbindTexture()}A.depthBuffer&&xe(A)}function Pe(A){const _=A.textures;for(let D=0,U=_.length;D<U;D++){const j=_[D];if(h(j)){const K=S(A),G=i.get(j).__webglTexture;t.bindTexture(K,G),M(K),t.unbindTexture()}}}const Ye=[],je=[];function $e(A){if(A.samples>0){if($(A)===!1){const _=A.textures,D=A.width,U=A.height;let j=n.COLOR_BUFFER_BIT;const K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=i.get(A),k=_.length>1;if(k)for(let ie=0;ie<_.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer);const V=A.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let ie=0;ie<_.length;ie++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);const de=i.get(_[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,D,U,0,0,D,U,j,n.NEAREST),l===!0&&(Ye.length=0,je.length=0,Ye.push(n.COLOR_ATTACHMENT0+ie),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ye.push(K),je.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,je)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let ie=0;ie<_.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);const de=i.get(_[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function $(A){const _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function L(A){const _=o.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function re(A,_){const D=A.colorSpace,U=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==Sr&&D!==Gn&&(Qe.getTransfer(D)===ct?(U!==nn||j!==$t)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",D)),_}function ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(d.width=A.naturalWidth||A.width,d.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(d.width=A.displayWidth,d.height=A.displayHeight):(d.width=A.width,d.height=A.height),d}this.allocateTextureUnit=Y,this.resetTextureUnits=O,this.getTextureUnits=B,this.setTextureUnits=z,this.setTexture2D=te,this.setTexture2DArray=ue,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=fe,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=$,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ry(n,e){function t(i,s=Gn){let r;const o=Qe.getTransfer(s);if(i===$t)return n.UNSIGNED_BYTE;if(i===oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return n.BYTE;if(i===Au)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===ac)return n.INT;if(i===gn)return n.UNSIGNED_INT;if(i===un)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===Nu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===nn)return n.RGBA;if(i===Pn)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===Lu)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===vi)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===hr||i===fr||i===pr||i===mr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fo||i===po||i===mo||i===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===_o||i===vo||i===Mo||i===yo||i===br||i===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===_o)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mo)return r.COMPRESSED_R11_EAC;if(i===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===br)return r.COMPRESSED_RG11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===So||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===No||i===Po||i===Lo||i===Io||i===Do||i===Fo||i===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===So)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===To)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Co)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Bo||i===ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zo||i===jo||i===wr||i===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`;class Py{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _n({vertexShader:Cy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ly extends yi{constructor(e,t){super();const i=this;let s=null,r=1,o=null,c="local-floor",l=1,d=null,u=null,f=null,p=null,m=null,x=null;const v=typeof XRWebGLBinding<"u",g=new Py,h={},M=t.getContextAttributes();let S=null,y=null;const E=[],b=[],N=new tt;let w=null;const T=new jt;T.viewport=new gt;const I=new jt;I.viewport=new gt;const R=[T,I],P=new Gx;let O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let H=E[se];return H===void 0&&(H=new ua,E[se]=H),H.getTargetRaySpace()},this.getControllerGrip=function(se){let H=E[se];return H===void 0&&(H=new ua,E[se]=H),H.getGripSpace()},this.getHand=function(se){let H=E[se];return H===void 0&&(H=new ua,E[se]=H),H.getHandSpace()};function z(se){const H=b.indexOf(se.inputSource);if(H===-1)return;const Z=E[H];Z!==void 0&&(Z.update(se.inputSource,se.frame,d||o),Z.dispatchEvent({type:se.type,data:se.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",X);for(let se=0;se<E.length;se++){const H=b[se];H!==null&&(b[se]=null,E[se].disconnect(H))}O=null,B=null,g.reset();for(const se in h)delete h[se];e.setRenderTarget(S),m=null,p=null,f=null,s=null,y=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){c=se,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(se){d=se},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(N),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ve=null,Ie=null;M.depth&&(Ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=M.stencil?ui:Pn,ve=M.stencil?Ms:gn);const Re={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new mn(p.textureWidth,p.textureHeight,{format:nn,type:$t,depthTexture:new qi(p.textureWidth,p.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new mn(m.framebufferWidth,m.framebufferHeight,{format:nn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await s.requestReferenceSpace(c),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(se){for(let H=0;H<se.removed.length;H++){const Z=se.removed[H],ve=b.indexOf(Z);ve>=0&&(b[ve]=null,E[ve].disconnect(Z))}for(let H=0;H<se.added.length;H++){const Z=se.added[H];let ve=b.indexOf(Z);if(ve===-1){for(let Re=0;Re<E.length;Re++)if(Re>=b.length){b.push(Z),ve=Re;break}else if(b[Re]===null){b[Re]=Z,ve=Re;break}if(ve===-1)break}const Ie=E[ve];Ie&&Ie.connect(Z)}}const te=new J,ue=new J;function pe(se,H,Z){te.setFromMatrixPosition(H.matrixWorld),ue.setFromMatrixPosition(Z.matrixWorld);const ve=te.distanceTo(ue),Ie=H.projectionMatrix.elements,Re=Z.projectionMatrix.elements,Ze=Ie[14]/(Ie[10]-1),Ve=Ie[14]/(Ie[10]+1),xe=(Ie[9]+1)/Ie[5],fe=(Ie[9]-1)/Ie[5],Ce=(Ie[8]-1)/Ie[0],Pe=(Re[8]+1)/Re[0],Ye=Ze*Ce,je=Ze*Pe,$e=ve/(-Ce+Pe),rt=$e*-Ce;if(H.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(rt),se.translateZ($e),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ie[10]===-1)se.projectionMatrix.copy(H.projectionMatrix),se.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const $=Ze+$e,L=Ve+$e,re=Ye-rt,ae=je+(ve-rt),A=xe*Ve/L*$,_=fe*Ve/L*$;se.projectionMatrix.makePerspective(re,ae,A,_,$,L),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function me(se,H){H===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(H.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let H=se.near,Z=se.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),P.near=I.near=T.near=H,P.far=I.far=T.far=Z,(O!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,B=P.far),P.layers.mask=se.layers.mask|6,T.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;const ve=se.parent,Ie=P.cameras;me(P,ve);for(let Re=0;Re<Ie.length;Re++)me(Ie[Re],ve);Ie.length===2?pe(P,T,I):P.projectionMatrix.copy(T.projectionMatrix),be(se,P,ve)};function be(se,H,Z){Z===null?se.matrix.copy(H.matrixWorld):(se.matrix.copy(Z.matrixWorld),se.matrix.invert(),se.matrix.multiply(H.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(H.projectionMatrix),se.projectionMatrixInverse.copy(H.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Vo*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(se){l=se,p!==null&&(p.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(se){return h[se]};let Oe=null;function ye(se,H){if(u=H.getViewerPose(d||o),x=H,u!==null){const Z=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ve=!1;Z.length!==P.cameras.length&&(P.cameras.length=0,ve=!0);for(let Ve=0;Ve<Z.length;Ve++){const xe=Z[Ve];let fe=null;if(m!==null)fe=m.getViewport(xe);else{const Pe=f.getViewSubImage(p,xe);fe=Pe.viewport,Ve===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let Ce=R[Ve];Ce===void 0&&(Ce=new jt,Ce.layers.enable(Ve),Ce.viewport=new gt,R[Ve]=Ce),Ce.matrix.fromArray(xe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(fe.x,fe.y,fe.width,fe.height),Ve===0&&(P.matrix.copy(Ce.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ve===!0&&P.cameras.push(Ce)}const Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Ve=f.getDepthInformation(Z[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,s.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Ve=0;Ve<Z.length;Ve++){const xe=Z[Ve].camera;if(xe){let fe=h[xe];fe||(fe=new Hu,h[xe]=fe);const Ce=f.getCameraImage(xe);fe.sourceTexture=Ce}}}}for(let Z=0;Z<E.length;Z++){const ve=b[Z],Ie=E[Z];ve!==null&&Ie!==void 0&&Ie.update(ve,H,d||o)}Oe&&Oe(se,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),x=null}const Ge=new Yu;Ge.setAnimationLoop(ye),this.setAnimationLoop=function(se){Oe=se},this.dispose=function(){}}}const Iy=new _t,nh=new We;nh.set(-1,0,0,0,1,0,0,0,1);function Dy(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Vu(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,M,S,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(g,h):h.isMeshLambertMaterial?(r(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(g,h),f(g,h)):h.isMeshPhongMaterial?(r(g,h),u(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(g,h),p(g,h),h.isMeshPhysicalMaterial&&m(g,h,y)):h.isMeshMatcapMaterial?(r(g,h),x(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),v(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&c(g,h)):h.isPointsMaterial?l(g,h,M,S):h.isSpriteMaterial?d(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Gt&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Gt&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const M=e.get(h),S=M.envMap,y=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nh),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function c(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,M,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*M,g.scale.value=S*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function m(g,h,M){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gt&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){const M=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fy(n,e,t,i){let s={},r={},o=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const b=E.program;i.uniformBlockBinding(y,b)}function d(y,E){let b=s[y.id];b===void 0&&(g(y),b=u(y),s[y.id]=b,y.addEventListener("dispose",M));const N=E.program;i.updateUBOMapping(y,N);const w=e.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function u(y){const E=f();y.__bindingPointIndex=E;const b=n.createBuffer(),N=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,N,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function f(){for(let y=0;y<c;y++)if(o.indexOf(y)===-1)return o.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const E=s[y.id],b=y.uniforms,N=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,T=b.length;w<T;w++){const I=b[w];if(Array.isArray(I))for(let R=0,P=I.length;R<P;R++)m(I[R],w,R,N);else m(I,w,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,E,b,N){if(v(y,E,b,N)===!0){const w=y.__offset,T=y.value;if(Array.isArray(T)){let I=0;for(let R=0;R<T.length;R++){const P=T[R],O=h(P);x(P,y.__data,I),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(T,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function x(y,E,b){typeof y=="number"||typeof y=="boolean"?E[0]=y:y.isMatrix3?(E[0]=y.elements[0],E[1]=y.elements[1],E[2]=y.elements[2],E[3]=0,E[4]=y.elements[3],E[5]=y.elements[4],E[6]=y.elements[5],E[7]=0,E[8]=y.elements[6],E[9]=y.elements[7],E[10]=y.elements[8],E[11]=0):ArrayBuffer.isView(y)?E.set(new y.constructor(y.buffer,y.byteOffset,E.length)):y.toArray(E,b)}function v(y,E,b,N){const w=y.value,T=E+"_"+b;if(N[T]===void 0)return typeof w=="number"||typeof w=="boolean"?N[T]=w:ArrayBuffer.isView(w)?N[T]=w.slice():N[T]=w.clone(),!0;{const I=N[T];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return N[T]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(I.equals(w)===!1)return I.copy(w),!0}}return!1}function g(y){const E=y.uniforms;let b=0;const N=16;for(let T=0,I=E.length;T<I;T++){const R=Array.isArray(E[T])?E[T]:[E[T]];for(let P=0,O=R.length;P<O;P++){const B=R[P],z=Array.isArray(B.value)?B.value:[B.value];for(let Y=0,X=z.length;Y<X;Y++){const te=z[Y],ue=h(te),pe=b%N,me=pe%ue.boundary,be=pe+me;b+=me,be!==0&&N-be<ue.storage&&(b+=N-be),B.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=ue.storage}}}const w=b%N;return w>0&&(b+=N-w),y.__size=b,y.__cache={},this}function h(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),E}function M(y){const E=y.target;E.removeEventListener("dispose",M);const b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function S(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:d,dispose:S}}const Uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let cn=null;function Oy(){return cn===null&&(cn=new Ax(Uy,16,16,vi,Nn),cn.name="DFG_LUT",cn.minFilter=Dt,cn.magFilter=Dt,cn.wrapS=En,cn.wrapT=En,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}class ih{constructor(e={}){const{canvas:t=rx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=$t}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const v=m,g=new Set([uc,dc,lc]),h=new Set([$t,gn,vs,Ms,oc,cc]),M=new Uint32Array(4),S=new Int32Array(4),y=new J;let E=null,b=null;const N=[],w=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let R=!1,P=null,O=null,B=null,z=null;this._outputColorSpace=Yt;let Y=0,X=0,te=null,ue=-1,pe=null;const me=new gt,be=new gt;let Oe=null;const ye=new Je(0);let Ge=0,se=t.width,H=t.height,Z=1,ve=null,Ie=null;const Re=new gt(0,0,se,H),Ze=new gt(0,0,se,H);let Ve=!1;const xe=new mc;let fe=!1,Ce=!1;const Pe=new _t,Ye=new J,je=new gt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function $(){return te===null?Z:1}let L=i;function re(C,q){return t.getContext(C,q)}try{const C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rc}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",sn,!1),L===null){const q="webgl2";if(L=re(q,C),L===null)throw re(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(C){throw it("WebGLRenderer: "+C.message),C}let ae,A,_,D,U,j,K,G,k,V,ie,de,ce,oe,Me,Ee,Be,W,_e,le,ge,Ae,he;function Ue(){ae=new Ov(L),ae.init(),ge=new Ry(L,ae),A=new Cv(L,ae,e,ge),_=new Ty(L,ae),A.reversedDepthBuffer&&p&&_.buffers.depth.setReversed(!0),O=L.createFramebuffer(),B=L.createFramebuffer(),z=L.createFramebuffer(),D=new zv(L),U=new hy,j=new Ay(L,ae,_,U,A,ge,D),K=new Uv(I),G=new Vx(L),Ae=new Av(L,G),k=new Bv(L,G,D,Ae),V=new Gv(L,k,G,Ae,D),W=new jv(L,A,j),Me=new Nv(U),ie=new uy(I,K,ae,A,Ae,Me),de=new Dy(I,U),ce=new py,oe=new My(ae),Be=new Tv(I,K,_,V,x,l),Ee=new Ey(I,V,A),he=new Fy(L,D,A,_),_e=new Rv(L,ae,D),le=new kv(L,ae,D),D.programs=ie.programs,I.capabilities=A,I.extensions=ae,I.properties=U,I.renderLists=ce,I.shadowMap=Ee,I.state=_,I.info=D}Ue(),v!==$t&&(T=new Vv(v,t.width,t.height,c,s,r));const De=new Ly(I,L);this.xr=De,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(se,H,!1))},this.getSize=function(C){return C.set(se,H)},this.setSize=function(C,q,ne=!0){if(De.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,H=q,t.width=Math.floor(C*Z),t.height=Math.floor(q*Z),ne===!0&&(t.style.width=C+"px",t.style.height=q+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(se*Z,H*Z).floor()},this.setDrawingBufferSize=function(C,q,ne){se=C,H=q,Z=ne,t.width=Math.floor(C*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(v===$t){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(me)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,q,ne,Q){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,q,ne,Q),_.viewport(me.copy(Re).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(Ze)},this.setScissor=function(C,q,ne,Q){C.isVector4?Ze.set(C.x,C.y,C.z,C.w):Ze.set(C,q,ne,Q),_.scissor(be.copy(Ze).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(C){_.setScissorTest(Ve=C)},this.setOpaqueSort=function(C){ve=C},this.setTransparentSort=function(C){Ie=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ne=!0){let Q=0;if(C){let ee=!1;if(te!==null){const Te=te.texture.format;ee=g.has(Te)}if(ee){const Te=te.texture.type,Le=h.has(Te),Se=Be.getClearColor(),Fe=Be.getClearAlpha(),ke=Se.r,Xe=Se.g,Ke=Se.b;Le?(M[0]=ke,M[1]=Xe,M[2]=Ke,M[3]=Fe,L.clearBufferuiv(L.COLOR,0,M)):(S[0]=ke,S[1]=Xe,S[2]=Ke,S[3]=Fe,L.clearBufferiv(L.COLOR,0,S))}else Q|=L.COLOR_BUFFER_BIT}q&&(Q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",sn,!1),Be.dispose(),ce.dispose(),oe.dispose(),U.dispose(),K.dispose(),V.dispose(),Ae.dispose(),he.dispose(),ie.dispose(),De.dispose(),De.removeEventListener("sessionstart",Nc),De.removeEventListener("sessionend",Pc),Yn.stop()};function vt(C){C.preventDefault(),vl("WebGLRenderer: Context Lost."),R=!0}function ht(){vl("WebGLRenderer: Context Restored."),R=!1;const C=D.autoReset,q=Ee.enabled,ne=Ee.autoUpdate,Q=Ee.needsUpdate,ee=Ee.type;Ue(),D.autoReset=C,Ee.enabled=q,Ee.autoUpdate=ne,Ee.needsUpdate=Q,Ee.type=ee}function sn(C){it("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rn(C){const q=C.target;q.removeEventListener("dispose",rn),bh(q)}function bh(C){wh(C),U.remove(C)}function wh(C){const q=U.get(C).programs;q!==void 0&&(q.forEach(function(ne){ie.releaseProgram(ne)}),C.isShaderMaterial&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ne,Q,ee,Te){q===null&&(q=$e);const Le=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Se=Th(C,q,ne,Q,ee);_.setMaterial(Q,Le);let Fe=ne.index,ke=1;if(Q.wireframe===!0){if(Fe=k.getWireframeAttribute(ne),Fe===void 0)return;ke=2}const Xe=ne.drawRange,Ke=ne.attributes.position;let ze=Xe.start*ke,lt=(Xe.start+Xe.count)*ke;Te!==null&&(ze=Math.max(ze,Te.start*ke),lt=Math.min(lt,(Te.start+Te.count)*ke)),Fe!==null?(ze=Math.max(ze,0),lt=Math.min(lt,Fe.count)):Ke!=null&&(ze=Math.max(ze,0),lt=Math.min(lt,Ke.count));const bt=lt-ze;if(bt<0||bt===1/0)return;Ae.setup(ee,Q,Se,ne,Fe);let Mt,dt=_e;if(Fe!==null&&(Mt=G.get(Fe),dt=le,dt.setIndex(Mt)),ee.isMesh)Q.wireframe===!0?(_.setLineWidth(Q.wireframeLinewidth*$()),dt.setMode(L.LINES)):dt.setMode(L.TRIANGLES);else if(ee.isLine){let Pt=Q.linewidth;Pt===void 0&&(Pt=1),_.setLineWidth(Pt*$()),ee.isLineSegments?dt.setMode(L.LINES):ee.isLineLoop?dt.setMode(L.LINE_LOOP):dt.setMode(L.LINE_STRIP)}else ee.isPoints?dt.setMode(L.POINTS):ee.isSprite&&dt.setMode(L.TRIANGLES);if(ee.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))dt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Pt=ee._multiDrawStarts,Ne=ee._multiDrawCounts,Ht=ee._multiDrawCount,nt=Fe?G.get(Fe).bytesPerElement:1,Xt=U.get(Q).currentProgram.getUniforms();for(let an=0;an<Ht;an++)Xt.setValue(L,"_gl_DrawID",an),dt.render(Pt[an]/nt,Ne[an])}else if(ee.isInstancedMesh)dt.renderInstances(ze,bt,ee.count);else if(ne.isInstancedBufferGeometry){const Pt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ne=Math.min(ne.instanceCount,Pt);dt.renderInstances(ze,bt,Ne)}else dt.render(ze,bt)};function Cc(C,q,ne){C.transparent===!0&&C.side===Sn&&C.forceSinglePass===!1?(C.side=Gt,C.needsUpdate=!0,Ts(C,q,ne),C.side=$n,C.needsUpdate=!0,Ts(C,q,ne),C.side=Sn):Ts(C,q,ne)}this.compile=function(C,q,ne=null){ne===null&&(ne=C),b=oe.get(ne),b.init(q),w.push(b),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),C!==ne&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights();const Q=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Te=ee.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){const Se=Te[Le];Cc(Se,ne,ee),Q.add(Se)}else Cc(Te,ne,ee),Q.add(Te)}),b=w.pop(),Q},this.compileAsync=function(C,q,ne=null){const Q=this.compile(C,q,ne);return new Promise(ee=>{function Te(){if(Q.forEach(function(Le){U.get(Le).currentProgram.isReady()&&Q.delete(Le)}),Q.size===0){ee(C);return}setTimeout(Te,10)}ae.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let kr=null;function Sh(C){kr&&kr(C)}function Nc(){Yn.stop()}function Pc(){Yn.start()}const Yn=new Yu;Yn.setAnimationLoop(Sh),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(C){kr=C,De.setAnimationLoop(C),C===null?Yn.stop():Yn.start()},De.addEventListener("sessionstart",Nc),De.addEventListener("sessionend",Pc),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(C,q);const ne=De.enabled===!0&&De.isPresenting===!0,Q=T!==null&&(te===null||ne)&&T.begin(I,te);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(q),q=De.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,q,te),b=oe.get(C,w.length),b.init(q),b.state.textureUnits=j.getTextureUnits(),w.push(b),Pe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),xe.setFromProjectionMatrix(Pe,hn,q.reversedDepth),Ce=this.localClippingEnabled,fe=Me.init(this.clippingPlanes,Ce),E=ce.get(C,N.length),E.init(),N.push(E),De.enabled===!0&&De.isPresenting===!0){const Le=I.xr.getDepthSensingMesh();Le!==null&&zr(Le,q,-1/0,I.sortObjects)}zr(C,q,0,I.sortObjects),E.finish(),I.sortObjects===!0&&E.sort(ve,Ie,q.reversedDepth),rt=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,rt&&Be.addToRenderList(E,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&Me.beginShadows();const ee=b.state.shadowsArray;if(Ee.render(ee,C,q),fe===!0&&Me.endShadows(),(Q&&T.hasRenderPass())===!1){const Le=E.opaque,Se=E.transmissive;if(b.setupLights(),q.isArrayCamera){const Fe=q.cameras;if(Se.length>0)for(let ke=0,Xe=Fe.length;ke<Xe;ke++){const Ke=Fe[ke];Ic(Le,Se,C,Ke)}rt&&Be.render(C);for(let ke=0,Xe=Fe.length;ke<Xe;ke++){const Ke=Fe[ke];Lc(E,C,Ke,Ke.viewport)}}else Se.length>0&&Ic(Le,Se,C,q),rt&&Be.render(C),Lc(E,C,q)}te!==null&&X===0&&(j.updateMultisampleRenderTarget(te),j.updateRenderTargetMipmap(te)),Q&&T.end(I),C.isScene===!0&&C.onAfterRender(I,C,q),Ae.resetDefaultState(),ue=-1,pe=null,w.pop(),w.length>0?(b=w[w.length-1],j.setTextureUnits(b.state.textureUnits),fe===!0&&Me.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,N.pop(),N.length>0?E=N[N.length-1]:E=null,P!==null&&P.renderEnd()};function zr(C,q,ne,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLightProbeGrid)b.pushLightProbeGrid(C);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xe.intersectsSprite(C)){Q&&je.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);const Le=V.update(C),Se=C.material;Se.visible&&E.push(C,Le,Se,ne,je.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xe.intersectsObject(C))){const Le=V.update(C),Se=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),je.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),je.copy(Le.boundingSphere.center)),je.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(Se)){const Fe=Le.groups;for(let ke=0,Xe=Fe.length;ke<Xe;ke++){const Ke=Fe[ke],ze=Se[Ke.materialIndex];ze&&ze.visible&&E.push(C,Le,ze,ne,je.z,Ke)}}else Se.visible&&E.push(C,Le,Se,ne,je.z,null)}}const Te=C.children;for(let Le=0,Se=Te.length;Le<Se;Le++)zr(Te[Le],q,ne,Q)}function Lc(C,q,ne,Q){const{opaque:ee,transmissive:Te,transparent:Le}=C;b.setupLightsView(ne),fe===!0&&Me.setGlobalState(I.clippingPlanes,ne),Q&&_.viewport(me.copy(Q)),ee.length>0&&Es(ee,q,ne),Te.length>0&&Es(Te,q,ne),Le.length>0&&Es(Le,q,ne),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Ic(C,q,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){const ze=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new mn(1,1,{generateMipmaps:!0,type:ze?Nn:$t,minFilter:di,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const Te=b.state.transmissionRenderTarget[Q.id],Le=Q.viewport||me;Te.setSize(Le.z*I.transmissionResolutionScale,Le.w*I.transmissionResolutionScale);const Se=I.getRenderTarget(),Fe=I.getActiveCubeFace(),ke=I.getActiveMipmapLevel();I.setRenderTarget(Te),I.getClearColor(ye),Ge=I.getClearAlpha(),Ge<1&&I.setClearColor(16777215,.5),I.clear(),rt&&Be.render(ne);const Xe=I.toneMapping;I.toneMapping=pn;const Ke=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),fe===!0&&Me.setGlobalState(I.clippingPlanes,Q),Es(C,ne,Q),j.updateMultisampleRenderTarget(Te),j.updateRenderTargetMipmap(Te),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let lt=0,bt=q.length;lt<bt;lt++){const Mt=q[lt],{object:dt,geometry:Pt,material:Ne,group:Ht}=Mt;if(Ne.side===Sn&&dt.layers.test(Q.layers)){const nt=Ne.side;Ne.side=Gt,Ne.needsUpdate=!0,Dc(dt,ne,Q,Pt,Ne,Ht),Ne.side=nt,Ne.needsUpdate=!0,ze=!0}}ze===!0&&(j.updateMultisampleRenderTarget(Te),j.updateRenderTargetMipmap(Te))}I.setRenderTarget(Se,Fe,ke),I.setClearColor(ye,Ge),Ke!==void 0&&(Q.viewport=Ke),I.toneMapping=Xe}function Es(C,q,ne){const Q=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,Te=C.length;ee<Te;ee++){const Le=C[ee],{object:Se,geometry:Fe,group:ke}=Le;let Xe=Le.material;Xe.allowOverride===!0&&Q!==null&&(Xe=Q),Se.layers.test(ne.layers)&&Dc(Se,q,ne,Fe,Xe,ke)}}function Dc(C,q,ne,Q,ee,Te){C.onBeforeRender(I,q,ne,Q,ee,Te),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(I,q,ne,Q,C,Te),ee.transparent===!0&&ee.side===Sn&&ee.forceSinglePass===!1?(ee.side=Gt,ee.needsUpdate=!0,I.renderBufferDirect(ne,q,Q,ee,C,Te),ee.side=$n,ee.needsUpdate=!0,I.renderBufferDirect(ne,q,Q,ee,C,Te),ee.side=Sn):I.renderBufferDirect(ne,q,Q,ee,C,Te),C.onAfterRender(I,q,ne,Q,ee,Te)}function Ts(C,q,ne){q.isScene!==!0&&(q=$e);const Q=U.get(C),ee=b.state.lights,Te=b.state.shadowsArray,Le=ee.state.version,Se=ie.getParameters(C,ee.state,Te,q,ne,b.state.lightProbeGridArray),Fe=ie.getProgramCacheKey(Se);let ke=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;const Xe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=K.get(C.envMap||Q.environment,Xe),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,ke===void 0&&(C.addEventListener("dispose",rn),ke=new Map,Q.programs=ke);let Ke=ke.get(Fe);if(Ke!==void 0){if(Q.currentProgram===Ke&&Q.lightsStateVersion===Le)return Uc(C,Se),Ke}else Se.uniforms=ie.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,ne,Se),C.onBeforeCompile(Se,I),Ke=ie.acquireProgram(Se,Fe),ke.set(Fe,Ke),Q.uniforms=Se.uniforms;const ze=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=Me.uniform),Uc(C,Se),Q.needsLights=Rh(C),Q.lightsStateVersion=Le,Q.needsLights&&(ze.ambientLightColor.value=ee.state.ambient,ze.lightProbe.value=ee.state.probe,ze.directionalLights.value=ee.state.directional,ze.directionalLightShadows.value=ee.state.directionalShadow,ze.spotLights.value=ee.state.spot,ze.spotLightShadows.value=ee.state.spotShadow,ze.rectAreaLights.value=ee.state.rectArea,ze.ltc_1.value=ee.state.rectAreaLTC1,ze.ltc_2.value=ee.state.rectAreaLTC2,ze.pointLights.value=ee.state.point,ze.pointLightShadows.value=ee.state.pointShadow,ze.hemisphereLights.value=ee.state.hemi,ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ze.spotLightMatrix.value=ee.state.spotLightMatrix,ze.spotLightMap.value=ee.state.spotLightMap,ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.lightProbeGrid=b.state.lightProbeGridArray.length>0,Q.currentProgram=Ke,Q.uniformsList=null,Ke}function Fc(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=xr.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Uc(C,q){const ne=U.get(C);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function Eh(C,q){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(q.matrixWorld);for(let ne=0,Q=C.length;ne<Q;ne++){const ee=C[ne];if(ee.texture!==null&&ee.boundingBox.containsPoint(y))return ee}return null}function Th(C,q,ne,Q,ee){q.isScene!==!0&&(q=$e),j.resetTextureUnits();const Te=q.fog,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Se=te===null?I.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Qe.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ke=K.get(Q.envMap||Le,Fe),Xe=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ke=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!ne.morphAttributes.position,lt=!!ne.morphAttributes.normal,bt=!!ne.morphAttributes.color;let Mt=pn;Q.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Mt=I.toneMapping);const dt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Pt=dt!==void 0?dt.length:0,Ne=U.get(Q),Ht=b.state.lights;if(fe===!0&&(Ce===!0||C!==pe)){const ft=C===pe&&Q.id===ue;Me.setState(Q,C,ft)}let nt=!1;Q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ht.state.version||Ne.outputColorSpace!==Se||ee.isBatchedMesh&&Ne.batching===!1||!ee.isBatchedMesh&&Ne.batching===!0||ee.isBatchedMesh&&Ne.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ne.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ne.instancing===!1||!ee.isInstancedMesh&&Ne.instancing===!0||ee.isSkinnedMesh&&Ne.skinning===!1||!ee.isSkinnedMesh&&Ne.skinning===!0||ee.isInstancedMesh&&Ne.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ne.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ne.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ne.instancingMorph===!1&&ee.morphTexture!==null||Ne.envMap!==ke||Q.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Me.numPlanes||Ne.numIntersection!==Me.numIntersection)||Ne.vertexAlphas!==Xe||Ne.vertexTangents!==Ke||Ne.morphTargets!==ze||Ne.morphNormals!==lt||Ne.morphColors!==bt||Ne.toneMapping!==Mt||Ne.morphTargetsCount!==Pt||!!Ne.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(nt=!0):(nt=!0,Ne.__version=Q.version);let Xt=Ne.currentProgram;nt===!0&&(Xt=Ts(Q,q,ee),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,Xt,Ne));let an=!1,In=!1,bi=!1;const ut=Xt.getUniforms(),wt=Ne.uniforms;if(_.useProgram(Xt.program)&&(an=!0,In=!0,bi=!0),Q.id!==ue&&(ue=Q.id,In=!0),Ne.needsLights){const ft=Eh(b.state.lightProbeGridArray,ee);Ne.lightProbeGrid!==ft&&(Ne.lightProbeGrid=ft,In=!0)}if(an||pe!==C){_.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ut.setValue(L,"projectionMatrix",C.projectionMatrix),ut.setValue(L,"viewMatrix",C.matrixWorldInverse);const Fn=ut.map.cameraPosition;Fn!==void 0&&Fn.setValue(L,Ye.setFromMatrixPosition(C.matrixWorld)),A.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ut.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),pe!==C&&(pe=C,In=!0,bi=!0)}if(Ne.needsLights&&(Ht.state.directionalShadowMap.length>0&&ut.setValue(L,"directionalShadowMap",Ht.state.directionalShadowMap,j),Ht.state.spotShadowMap.length>0&&ut.setValue(L,"spotShadowMap",Ht.state.spotShadowMap,j),Ht.state.pointShadowMap.length>0&&ut.setValue(L,"pointShadowMap",Ht.state.pointShadowMap,j)),ee.isSkinnedMesh){ut.setOptional(L,ee,"bindMatrix"),ut.setOptional(L,ee,"bindMatrixInverse");const ft=ee.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),ut.setValue(L,"boneTexture",ft.boneTexture,j))}ee.isBatchedMesh&&(ut.setOptional(L,ee,"batchingTexture"),ut.setValue(L,"batchingTexture",ee._matricesTexture,j),ut.setOptional(L,ee,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",ee._indirectTexture,j),ut.setOptional(L,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",ee._colorsTexture,j));const Dn=ne.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&W.update(ee,ne,Xt),(In||Ne.receiveShadow!==ee.receiveShadow)&&(Ne.receiveShadow=ee.receiveShadow,ut.setValue(L,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(wt.envMapIntensity.value=q.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=Oy()),In){if(ut.setValue(L,"toneMappingExposure",I.toneMappingExposure),Ne.needsLights&&Ah(wt,bi),Te&&Q.fog===!0&&de.refreshFogUniforms(wt,Te),de.refreshMaterialUniforms(wt,Q,Z,H,b.state.transmissionRenderTarget[C.id]),Ne.needsLights&&Ne.lightProbeGrid){const ft=Ne.lightProbeGrid;wt.probesSH.value=ft.texture,wt.probesMin.value.copy(ft.boundingBox.min),wt.probesMax.value.copy(ft.boundingBox.max),wt.probesResolution.value.copy(ft.resolution)}xr.upload(L,Fc(Ne),wt,j)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xr.upload(L,Fc(Ne),wt,j),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ut.setValue(L,"center",ee.center),ut.setValue(L,"modelViewMatrix",ee.modelViewMatrix),ut.setValue(L,"normalMatrix",ee.normalMatrix),ut.setValue(L,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const ft=Q.uniformsGroups;for(let Fn=0,wi=ft.length;Fn<wi;Fn++){const Oc=ft[Fn];he.update(Oc,Xt),he.bind(Oc,Xt)}}return Xt}function Ah(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Rh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(C,q,ne){const Q=U.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),U.get(C.texture).__webglTexture=q,U.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const ne=U.get(C);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ne=0){te=C,Y=q,X=ne;let Q=null,ee=!1,Te=!1;if(C){const Se=U.get(C);if(Se.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(L.FRAMEBUFFER,Se.__webglFramebuffer),me.copy(C.viewport),be.copy(C.scissor),Oe=C.scissorTest,_.viewport(me),_.scissor(be),_.setScissorTest(Oe),ue=-1;return}else if(Se.__webglFramebuffer===void 0)j.setupRenderTarget(C);else if(Se.__hasExternalTextures)j.rebindTextures(C,U.get(C.texture).__webglTexture,U.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xe=C.depthTexture;if(Se.__boundDepthTexture!==Xe){if(Xe!==null&&U.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(C)}}const Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Te=!0);const ke=U.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ke[q])?Q=ke[q][ne]:Q=ke[q],ee=!0):C.samples>0&&j.useMultisampledRTT(C)===!1?Q=U.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?Q=ke[ne]:Q=ke,me.copy(C.viewport),be.copy(C.scissor),Oe=C.scissorTest}else me.copy(Re).multiplyScalar(Z).floor(),be.copy(Ze).multiplyScalar(Z).floor(),Oe=Ve;if(ne!==0&&(Q=O),_.bindFramebuffer(L.FRAMEBUFFER,Q)&&_.drawBuffers(C,Q),_.viewport(me),_.scissor(be),_.setScissorTest(Oe),ee){const Se=U.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se.__webglTexture,ne)}else if(Te){const Se=q;for(let Fe=0;Fe<C.textures.length;Fe++){const ke=U.get(C.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,ne,Se)}}else if(C!==null&&ne!==0){const Se=U.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,ne)}ue=-1},this.readRenderTargetPixels=function(C,q,ne,Q,ee,Te,Le,Se=0){if(!(C&&C.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=U.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){_.bindFramebuffer(L.FRAMEBUFFER,Fe);try{const ke=C.textures[Se],Xe=ke.format,Ke=ke.type;if(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),!A.textureFormatReadable(Xe)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A.textureTypeReadable(Ke)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&ne>=0&&ne<=C.height-ee&&L.readPixels(q,ne,Q,ee,ge.convert(Xe),ge.convert(Ke),Te)}finally{const ke=te!==null?U.get(te).__webglFramebuffer:null;_.bindFramebuffer(L.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,q,ne,Q,ee,Te,Le,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=U.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(q>=0&&q<=C.width-Q&&ne>=0&&ne<=C.height-ee){_.bindFramebuffer(L.FRAMEBUFFER,Fe);const ke=C.textures[Se],Xe=ke.format,Ke=ke.type;if(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),!A.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,Te.byteLength,L.STREAM_READ),L.readPixels(q,ne,Q,ee,ge.convert(Xe),ge.convert(Ke),0);const lt=te!==null?U.get(te).__webglFramebuffer:null;_.bindFramebuffer(L.FRAMEBUFFER,lt);const bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ax(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Te),L.deleteBuffer(ze),L.deleteSync(bt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ne=0){const Q=Math.pow(2,-ne),ee=Math.floor(C.image.width*Q),Te=Math.floor(C.image.height*Q),Le=q!==null?q.x:0,Se=q!==null?q.y:0;j.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,ne,0,0,Le,Se,ee,Te),_.unbindTexture()},this.copyTextureToTexture=function(C,q,ne=null,Q=null,ee=0,Te=0){let Le,Se,Fe,ke,Xe,Ke,ze,lt,bt;const Mt=C.isCompressedTexture?C.mipmaps[Te]:C.image;if(ne!==null)Le=ne.max.x-ne.min.x,Se=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,ke=ne.min.x,Xe=ne.min.y,Ke=ne.isBox3?ne.min.z:0;else{const wt=Math.pow(2,-ee);Le=Math.floor(Mt.width*wt),Se=Math.floor(Mt.height*wt),C.isDataArrayTexture?Fe=Mt.depth:C.isData3DTexture?Fe=Math.floor(Mt.depth*wt):Fe=1,ke=0,Xe=0,Ke=0}Q!==null?(ze=Q.x,lt=Q.y,bt=Q.z):(ze=0,lt=0,bt=0);const dt=ge.convert(q.format),Pt=ge.convert(q.type);let Ne;q.isData3DTexture?(j.setTexture3D(q,0),Ne=L.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(j.setTexture2DArray(q,0),Ne=L.TEXTURE_2D_ARRAY):(j.setTexture2D(q,0),Ne=L.TEXTURE_2D),_.activeTexture(L.TEXTURE0),_.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),_.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);const Ht=_.getParameter(L.UNPACK_ROW_LENGTH),nt=_.getParameter(L.UNPACK_IMAGE_HEIGHT),Xt=_.getParameter(L.UNPACK_SKIP_PIXELS),an=_.getParameter(L.UNPACK_SKIP_ROWS),In=_.getParameter(L.UNPACK_SKIP_IMAGES);_.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),_.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),_.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),_.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),_.pixelStorei(L.UNPACK_SKIP_IMAGES,Ke);const bi=C.isDataArrayTexture||C.isData3DTexture,ut=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const wt=U.get(C),Dn=U.get(q),ft=U.get(wt.__renderTarget),Fn=U.get(Dn.__renderTarget);_.bindFramebuffer(L.READ_FRAMEBUFFER,ft.__webglFramebuffer),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let wi=0;wi<Fe;wi++)bi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,U.get(C).__webglTexture,ee,Ke+wi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,U.get(q).__webglTexture,Te,bt+wi)),L.blitFramebuffer(ke,Xe,Le,Se,ze,lt,Le,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);_.bindFramebuffer(L.READ_FRAMEBUFFER,null),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||U.has(C)){const wt=U.get(C),Dn=U.get(q);_.bindFramebuffer(L.READ_FRAMEBUFFER,B),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let ft=0;ft<Fe;ft++)bi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.__webglTexture,ee,Ke+ft):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wt.__webglTexture,ee),ut?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,Te,bt+ft):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,Te),ee!==0?L.blitFramebuffer(ke,Xe,Le,Se,ze,lt,Le,Se,L.COLOR_BUFFER_BIT,L.NEAREST):ut?L.copyTexSubImage3D(Ne,Te,ze,lt,bt+ft,ke,Xe,Le,Se):L.copyTexSubImage2D(Ne,Te,ze,lt,ke,Xe,Le,Se);_.bindFramebuffer(L.READ_FRAMEBUFFER,null),_.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ut?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ne,Te,ze,lt,bt,Le,Se,Fe,dt,Pt,Mt.data):q.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,Te,ze,lt,bt,Le,Se,Fe,dt,Mt.data):L.texSubImage3D(Ne,Te,ze,lt,bt,Le,Se,Fe,dt,Pt,Mt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Te,ze,lt,Le,Se,dt,Pt,Mt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Te,ze,lt,Mt.width,Mt.height,dt,Mt.data):L.texSubImage2D(L.TEXTURE_2D,Te,ze,lt,Le,Se,dt,Pt,Mt);_.pixelStorei(L.UNPACK_ROW_LENGTH,Ht),_.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nt),_.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),_.pixelStorei(L.UNPACK_SKIP_ROWS,an),_.pixelStorei(L.UNPACK_SKIP_IMAGES,In),Te===0&&q.generateMipmaps&&L.generateMipmap(Ne),_.unbindTexture()},this.initRenderTarget=function(C){U.get(C).__webglFramebuffer===void 0&&j.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?j.setTextureCube(C,0):C.isData3DTexture?j.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?j.setTexture2DArray(C,0):j.setTexture2D(C,0),_.unbindTexture()},this.resetState=function(){Y=0,X=0,te=null,_.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const rr=[{text:"ВЫ ГОТОВЫ?",sub:"канал синхронизирован",crack:0,light:2875596},{text:"УСАЖИВАЙТЕСЬ ПОУДОБНЕЕ",sub:"протокол начат",crack:1,light:15357964},{text:"ВЫБИРАЙТЕ КАПИТАНОВ",sub:"формирование команд",crack:2,light:2875596},{text:"ПОЧТИ ЗАГРУЗИЛИ ВОПРОСЫ...",sub:"база вопросов синхронизируется",crack:3,light:15357964},{text:"ВСЕ НА МЕСТЕ",sub:"все каналы подтверждены",crack:3,light:10116351},{text:"ПОГНАЛИ!",sub:"раунд 01 // на связи",crack:4,light:15357964,final:!0}],sh=620,By=560,ky=300,zy=2800,hd=850,fd=["#2be0cc","#ea580c","#9a5cff","#ff3d7f","#4d9fff","#c6ff3d"],pd=210,Fa=300,md=.42,xd=740,ar=n=>-(n+1)*sh,jy=n=>n===1?1:1-Math.pow(2,-10*n),Ua=n=>new Promise(e=>setTimeout(e,n)),gd=["SYNC","AUTH","NODE","PING","LOAD","SCAN","LINK","BUFF","CORE","GRID"];function _d(n){return Array.from({length:n},(e,t)=>`0x${Math.floor(Math.random()*65535).toString(16).toUpperCase().padStart(4,"0")} ${gd[t%gd.length]}`)}function Gy({onDone:n}){const e=F.useRef(null),t=F.useRef(null),i=F.useRef(null),s=F.useRef(null),r=F.useRef(null),o=F.useRef(null),c=F.useRef(null),l=F.useRef(null),d=F.useRef(null),u=F.useRef(null),f=F.useRef(n);f.current=n,Hd();const p=F.useMemo(()=>_d(16),[]),m=F.useMemo(()=>_d(16),[]);return F.useEffect(()=>{let x=!1,v=!1;const g=()=>{v||(v=!0,f.current())};let h=null;function M(){if(!h)try{const $=window.AudioContext??window.webkitAudioContext;h=new $}catch{}return h}function S(){const $=M();if(!$)return;$.state==="suspended"&&$.resume();const L=$.currentTime,re=$.createOscillator();re.type="sine",re.frequency.setValueAtTime(130,L),re.frequency.exponentialRampToValueAtTime(42,L+.16);const ae=$.createGain();ae.gain.setValueAtTime(1,L),ae.gain.exponentialRampToValueAtTime(.001,L+.38),re.connect(ae).connect($.destination),re.start(L),re.stop(L+.42);const A=Math.floor($.sampleRate*.14),_=$.createBuffer(1,A,$.sampleRate),D=_.getChannelData(0);for(let G=0;G<A;G++)D[G]=(Math.random()*2-1)*Math.pow(1-G/A,2.2);const U=$.createBufferSource();U.buffer=_;const j=$.createBiquadFilter();j.type="lowpass",j.frequency.value=850;const K=$.createGain();K.gain.setValueAtTime(.55,L),K.gain.exponentialRampToValueAtTime(.001,L+.13),U.connect(j).connect(K).connect($.destination),U.start(L)}function y(){const $=i.current;$&&($.currentTime=0,$.play().catch(()=>{}))}const E=t.current,b=(E==null?void 0:E.getContext("2d"))??null;let N=[],w=0;function T(){E&&(E.width=window.innerWidth,E.height=window.innerHeight)}T();function I($,L){N=[];let re=0;const ae=6;function A(D,U,j,K,G,k){const V=3+Math.floor(Math.random()*3),ie=[[D,U]];let de=j,ce=D,oe=U;for(let Me=0;Me<V;Me++){de+=(Math.random()-.5)*.6;const Ee=K/V;if(ce+=Math.cos(de)*Ee,oe+=Math.sin(de)*Ee,ie.push([ce,oe]),G>0&&Math.random()<.5){const Be=de+(Math.random()<.5?1:-1)*(.5+Math.random()*.9);A(ce,oe,Be,K*(.35+Math.random()*.3),G-1,k*.78)}}N.push({pts:ie,color:fd[re++%fd.length],width:k})}const _=[L*(.06+Math.random()*.1),L*(.84+Math.random()*.1)];for(let D=0;D<ae;D++){const U=$*(.15+Math.random()*.7),j=D<_.length?_[D]:L*(.1+Math.random()*.8),K=9+Math.floor(Math.random()*6);for(let G=0;G<K;G++){const k=G/K*Math.PI*2+(Math.random()-.5)*.4,V=Math.max($,L)*(.18+Math.random()*.38);A(U,j,k,V,2,.9)}}}function R($){if(!b||$<=0)return;const L=Math.min(1,$/2.4),re=Math.round(N.length*L);for(let ae=0;ae<re;ae++){const A=N[ae];b.lineWidth=A.width*(.9+$*.1),b.strokeStyle=A.color,b.globalAlpha=.75+$*.1,b.shadowColor=A.color,b.shadowBlur=5+$*2.2,b.beginPath(),A.pts.forEach(([_,D],U)=>U===0?b.moveTo(_,D):b.lineTo(_,D)),b.stroke()}b.globalAlpha=1,b.shadowBlur=0}function P($,L,re){b&&(b.clearRect(0,0,L,re),R($))}function O(){const $=d.current;$&&($.classList.remove("intro-hit"),$.offsetWidth,$.classList.add("intro-hit"))}function B(){var L,re,ae,A;const $=(L=r.current)==null?void 0:L.firstElementChild;$&&($.classList.remove("intro-rgbslam"),$.offsetWidth,$.classList.add("intro-rgbslam")),(re=r.current)==null||re.classList.remove("intro-jitter"),(ae=r.current)==null||ae.offsetWidth,(A=r.current)==null||A.classList.add("intro-jitter"),O(),fe()}async function z(){for(let $=5;$>=1&&!x;$--){const L=r.current;if(!L)return;L.innerHTML="";const re=document.createElement("div");re.className="intro-glyph",re.setAttribute("data-t",String($)),re.textContent=String($),L.appendChild(re),B(),S(),await re.animate([{transform:"scale(.4)",opacity:0,filter:"blur(14px)"},{transform:"scale(1.22)",opacity:1,filter:"blur(0px)",offset:.55},{transform:"scale(1)",opacity:1,filter:"blur(0px)"}],{duration:hd*.7,easing:"cubic-bezier(.2,1.4,.4,1)"}).finished,await Ua(hd*.3)}}let Y=null,X=null,te=null,ue=0,pe=!1,me=-1;const Oe=document.createElement("canvas").getContext("2d");Oe.font=`700 ${pd}px "Rajdhani", sans-serif`;const ye=[],Ge=[];function se($,L){const re=Math.ceil(Oe.measureText($).width),ae=Math.max(200,re+120),A=document.createElement("canvas");A.width=ae,A.height=Fa;const _=A.getContext("2d");_.font=`700 ${pd}px "Rajdhani", sans-serif`,_.textAlign="center",_.textBaseline="middle",_.shadowColor=L,_.shadowBlur=56,_.fillStyle="#d24e01",_.fillText($,ae/2,Fa/2);const D=new Gu(A);D.anisotropy=4;let U=ae*md,j=Fa*md;if(U>xd){const K=xd/U;U*=K,j*=K}return{tex:D,worldW:U,worldH:j}}function H($,L,re){const{tex:ae,worldW:A,worldH:_}=se($,re),D=new es(A,_),U=new Wn({map:ae,transparent:!0,depthWrite:!1,opacity:0}),j=new xt(D,U);j.position.set(0,10,L),j.visible=!1,X.add(j);const K=new xt(D,new Wn({map:ae,transparent:!0,depthWrite:!1,blending:gi,color:2875596,opacity:0})),G=new xt(D,new Wn({map:ae,transparent:!0,depthWrite:!1,blending:gi,color:10116351,opacity:0}));return K.position.copy(j.position),G.position.copy(j.position),K.visible=!1,G.visible=!1,X.add(K),X.add(G),Ge.push(D,U,ae,K.material,G.material),{mesh:j,ghostCy:K,ghostMg:G}}const Z={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0};let ve,Ie;function Re(){const $=e.current;if(!$)return;Y=new ih({canvas:$,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),X=new Ou,X.fog=new Dr(263946,.0011),te=new jt(62,window.innerWidth/window.innerHeight,1,6e3),te.position.set(0,0,40),X.add(new qu(928300,1.1));const L=sh*rr.length+500,re=900,ae=new Ut,A=new Float32Array(re*3),_=new Float32Array(re*3),D=[2875596,15357964,15357964,10116351];for(let G=0;G<re;G++){const k=60+Math.random()*260,V=Math.random()*Math.PI*2;A[G*3]=Math.cos(V)*k,A[G*3+1]=Math.sin(V)*k,A[G*3+2]=-Math.random()*L;const ie=new Je(D[G%D.length]);_[G*3]=ie.r,_[G*3+1]=ie.g,_[G*3+2]=ie.b}ae.setAttribute("position",new kt(A,3)),ae.setAttribute("color",new kt(_,3));const U=new Ur({size:3.4,vertexColors:!0,transparent:!0,opacity:.85});X.add(new xc(ae,U)),Ge.push(ae,U),rr.forEach((G,k)=>{const V=ar(k),ie="#"+G.light.toString(16).padStart(6,"0");ye.push(H(G.text,V,ie));const de=new pi(G.light,2.4,900,2);de.position.set(0,40,V+60),X.add(de)}),ve=new pi(15357964,4,550,2),Ie=new pi(10116351,2.6,550,2),X.add(ve),X.add(Ie),pe=!0,Ze();const j=Math.random()*1e3;Z.camZ=0;function K(G){if(!Y||!X||!te)return;{const de=Math.sin(G*.0016+j)*1.1+Math.sin(G*.0043)*.5,ce=Math.cos(G*.002+j)*.9+Math.cos(G*.0038)*.45;te.position.x=de+Z.camX,te.position.y=ce+6}te.position.z=Z.camZ+Z.warpKick;const k=Z.yawKick,V=te.position.x+Math.sin(k)*640;te.lookAt(V,te.position.y-4,Z.focusZ),te.rotateZ(-k*.5);const ie=62+Z.fovKick*14;te.fov!==ie&&(te.fov=ie,te.updateProjectionMatrix()),ve.position.set(Math.sin(G*6e-4)*80,30,Z.camZ-120),Ie.position.set(Math.cos(G*7e-4)*80,-10,Z.camZ-200),ye.forEach(de=>{de.mesh.visible&&de.mesh.quaternion.copy(te.quaternion),de.ghostCy.visible&&de.ghostCy.quaternion.copy(te.quaternion),de.ghostMg.visible&&de.ghostMg.quaternion.copy(te.quaternion)}),Y.render(X,te),ue=requestAnimationFrame(K)}ue=requestAnimationFrame(K)}function Ze(){!pe||!Y||!te||(Y.setSize(window.innerWidth,window.innerHeight),te.aspect=window.innerWidth/window.innerHeight,te.updateProjectionMatrix())}function Ve(){Ze(),T(),I(window.innerWidth,window.innerHeight),P(w,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ve,{passive:!0});function xe($,L=650){const re=me;me=$;const ae=ye[$];if(!ae)return;ae.mesh.visible=!0,ae.mesh.material.opacity=0;const A=re>=0?ye[re]:null,_=performance.now();function D(){const U=Math.min(1,(performance.now()-_)/L);ae.mesh.material.opacity=U,A&&(A.mesh.material.opacity=1-U),U<1?requestAnimationFrame(D):A&&(A.mesh.visible=!1)}D()}function fe(){if(me<0)return;const $=ye[me];if(!$)return;const L=16+Math.random()*14;$.ghostCy.visible=!0,$.ghostCy.material.opacity=.6,$.ghostCy.position.x=-L,$.ghostMg.visible=!0,$.ghostMg.material.opacity=.6,$.ghostMg.position.x=L,setTimeout(()=>{$.ghostCy.material.opacity=0,$.ghostCy.visible=!1,$.ghostCy.position.x=0,$.ghostMg.material.opacity=0,$.ghostMg.visible=!1,$.ghostMg.position.x=0},140+Math.random()*100)}async function Ce($,L,re,ae,A){const _=Z.camZ,D=Z.camX,U=performance.now();return Z.warpKick=(Math.random()-.5)*34,Z.yawKick=A*ae,Z.fovKick=1,new Promise(j=>{function K(G){const k=Math.min(1,(G-U)/re),V=jy(k);Z.camZ=_+($-_)*V,Z.camX=D+(L-D)*V,Z.warpKick*=.92,Z.yawKick*=.975,Z.fovKick*=.965,k<1?requestAnimationFrame(K):j()}requestAnimationFrame(K)})}function Pe($=1,L=420){if(!pe||!b||!e.current)return;const re=window.innerWidth,ae=window.innerHeight,A=performance.now()+L;function _(){if(performance.now()>A){P(w,re,ae);return}b.clearRect(0,0,re,ae),R(w);const U=5+Math.floor(Math.random()*8*$);for(let K=0;K<U;K++){const G=Math.random()*ae,k=4+Math.random()*52*$,V=(Math.random()-.5)*130*$;try{b.drawImage(e.current,0,G,re,k,V,G,re,k)}catch{}}const j=Math.round(6*$);b.globalCompositeOperation="screen";for(let K=0;K<j;K++){const G=Math.random()*ae;b.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],b.globalAlpha=.35+Math.random()*.35,b.lineWidth=.6+Math.random()*1.6,b.beginPath(),b.moveTo(0,G),b.lineTo(re,G),b.stroke()}if(b.globalCompositeOperation="source-over",b.globalAlpha=1,Math.random()<$*.12){b.globalAlpha=.5;for(let K=0;K<220;K++)b.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",b.fillRect(Math.random()*re,Math.random()*ae,2,2);b.globalAlpha=1}requestAnimationFrame(_)}_()}function Ye($=1,L=340){if(!pe||!b)return;const re=window.innerWidth,ae=window.innerHeight,A=re/2,_=ae/2,D=12+Math.floor(10*$),U=Array.from({length:D},()=>Math.random()*Math.PI*2),j=performance.now();function K(){const k=(performance.now()-j)/L;if(k>=1){P(w,re,ae);return}b.save(),b.globalCompositeOperation="screen",U.forEach(V=>{const ie=30+k*300,de=ie+90+Math.random()*150,ce=A+Math.cos(V)*ie,oe=_+Math.sin(V)*ie,Me=A+Math.cos(V)*de,Ee=_+Math.sin(V)*de;b.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",b.globalAlpha=(1-k)*(.28+Math.random()*.32)*$,b.lineWidth=1.2+Math.random()*1.8,b.beginPath(),b.moveTo(ce,oe),b.lineTo(Me,Ee),b.stroke()}),b.restore(),requestAnimationFrame(K)}K()}async function je($=900){const L=window.innerWidth,re=window.innerHeight;if(!b)return;const ae=performance.now(),A=N.map(()=>Math.random()*.25);await new Promise(_=>{function D(){const U=Math.min(1,(performance.now()-ae)/$);b.clearRect(0,0,L,re),N.forEach((j,K)=>{const G=Math.min(1,Math.max(0,(U-A[K])/(1-A[K])));if(G<=0)return;const k=j.pts,V=k.length-1,ie=G*V;b.lineWidth=j.width*(1+U*.4),b.strokeStyle=j.color,b.globalAlpha=.65+U*.3,b.shadowColor=j.color,b.shadowBlur=3+U*5,b.beginPath(),b.moveTo(k[0][0],k[0][1]);for(let oe=0;oe<Math.floor(ie);oe++)b.lineTo(k[oe+1][0],k[oe+1][1]);const de=Math.floor(ie),ce=ie-de;if(de<V&&ce>0){const[oe,Me]=k[de],[Ee,Be]=k[de+1];b.lineTo(oe+(Ee-oe)*ce,Me+(Be-Me)*ce)}b.stroke()}),b.globalAlpha=1,b.shadowBlur=0,U<1?requestAnimationFrame(D):_()}D()})}async function $e(){var G;O(),(G=r.current)==null||G.classList.add("intro-jitter");const $=u.current;if(!$)return;$.innerHTML="";const L=window.innerWidth,re=window.innerHeight,ae=11,A=8,_=L/ae,D=re/A,U=L/2,j=re/2,K=[];for(let k=0;k<A;k++)for(let V=0;V<ae;V++){const ie=V*_,de=k*D,ce=()=>(Math.random()-.5)*16,oe=document.createElement("div");oe.className="intro-shard",oe.style.left=ie+"px",oe.style.top=de+"px",oe.style.width=_+2+"px",oe.style.height=D+2+"px",oe.style.clipPath=`polygon(${ce()}px ${ce()}px, ${_+ce()}px ${ce()}px, ${_+ce()}px ${D+ce()}px, ${ce()}px ${D+ce()}px)`,$.appendChild(oe);const Me=ie+_/2-U,Ee=de+D/2-j,Be=Math.hypot(Me,Ee)||1;K.push({div:oe,dx:Me/Be,dy:Ee/Be,delay:Be/Math.max(L,re)*220+Math.random()*80})}K.forEach(({div:k,dx:V,dy:ie,delay:de})=>{const ce=60+Math.random()*140,oe=420+Math.random()*420,Me=(Math.random()-.5)*420;k.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.95,offset:0},{transform:`translate(${V*ce}px, ${ie*ce-20}px) rotate(${Me*.3}deg) scale(.9)`,opacity:.9,offset:.22},{transform:`translate(${V*ce*1.4}px, ${ie*ce+oe}px) rotate(${Me}deg) scale(.35)`,opacity:0,offset:1}],{duration:1300,delay:de,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await Ua(1600),$.innerHTML=""}async function rt(){var $;if(I(window.innerWidth,window.innerHeight),Re(),s.current&&(s.current.style.display="flex"),await z(),!x){s.current&&(s.current.style.display="none"),($=c.current)==null||$.classList.add("intro-on"),y();for(let L=0;L<rr.length&&!x;L++){const re=rr[L];w=re.crack,l.current&&(l.current.innerHTML=re.final?re.sub:`${re.sub} · трещина канала <b>${re.crack}/4</b>`),xe(L),Z.focusZ=ar(L);const ae=L%2===0?1:-1,A=re.final?0:ae*60,_=re.final?ar(L)-ky:ar(L)+By;if(await Ce(_,A,zy,.5+re.crack*.09,ae),x)return;B(),Pe(Math.min(1,.5+re.crack*.14),re.final?300:260),re.final||Ye(.8+re.crack*.1,320),P(w,window.innerWidth,window.innerHeight)}x||(await je(900),!x&&(await Ua(150),await $e(),!x&&g()))}}return rt(),()=>{x=!0,window.removeEventListener("resize",Ve),cancelAnimationFrame(ue),Ge.forEach($=>$.dispose()),Y==null||Y.dispose(),h==null||h.close().catch(()=>{})}},[]),a.jsx("div",{className:"host-screen grid-bg intro-screen",children:a.jsxs("div",{className:"intro-root",children:[a.jsx("canvas",{ref:e,className:"intro-gl"}),a.jsx("canvas",{ref:t,className:"intro-crack"}),a.jsx("div",{ref:u,className:"intro-shatter-layer"}),a.jsx("div",{className:"intro-vignette"}),a.jsx("div",{className:"intro-scanlines"}),a.jsx("div",{ref:d,className:"intro-noise"}),a.jsx("div",{className:"intro-bracket tl",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket tr",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket bl",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-bracket br",children:a.jsx("b",{})}),a.jsx("div",{className:"intro-ticker left",children:a.jsx("div",{className:"intro-ticker-col",children:[...p,...p].map((x,v)=>a.jsx("span",{className:v%6===0?"hi":void 0,children:x},v))})}),a.jsx("div",{className:"intro-ticker right",children:a.jsx("div",{className:"intro-ticker-col",children:[...m,...m].map((x,v)=>a.jsx("span",{className:v%5===0?"hi":void 0,children:x},v))})}),a.jsxs("div",{ref:s,className:"intro-stage",children:[a.jsx("div",{className:"intro-eyebrow",children:"protocol // boot sequence"}),a.jsx("div",{ref:r,className:"intro-frame"}),a.jsx("div",{ref:o,className:"intro-subline",children:"инициализация канала связи…"})]}),a.jsx("div",{ref:c,className:"intro-flight-label",children:a.jsx("div",{ref:l,className:"intro-subline"})}),a.jsx(Jo,{}),a.jsx("audio",{ref:i,src:"/quiz-party/intro.mp3",preload:"auto"})]})})}const Hy=[{text:"Вопросы кончились",sub:"сближение с массивом данных",crack:0,light:2875596},{text:"Считаем результаты..",sub:"манёвр уклонения выполнен",crack:1,light:15357964},{text:"Финал уже близко",sub:"отказ двигателя левого борта",crack:2,light:16723804},{text:"Кто же победил?",sub:"критический разлом системы",crack:4,light:10116351,final:!0}],Oa=[3400,2700,2200,1900],qo=640,vd=560,Vy=320,Md=["#2be0cc","#ea580c","#9a5cff","#ff2f5c","#4d9fff"],Ba=220,or=300,yd=.46,bd=820,ds=n=>-(n+1)*qo,Wy=n=>n===1?1:1-Math.pow(2,-10*n),us=n=>new Promise(e=>setTimeout(e,n));function $y(){const n=new hi,e=[],t=new ti({color:8003624,metalness:.55,roughness:.38,emissive:1705224,emissiveIntensity:.4}),i=new gc(.42,.95,12),s=new xt(i,t);s.rotation.x=Math.PI/2,s.position.set(0,0,-1.55),n.add(s),e.push(i,t);const r=new Hi(.42,.36,1.9,12),o=new xt(r,t);o.rotation.x=Math.PI/2,o.position.set(0,0,-.15),n.add(o),e.push(r);const c=new Mi(.5,.14,1),l=new ti({color:1316636,metalness:.5,roughness:.6}),d=new xt(c,l);d.position.set(.08,.38,-.1),d.rotation.z=.1,n.add(d),e.push(c,l);const u=new ti({color:790547,emissive:2875596,emissiveIntensity:2.2,metalness:.2,roughness:.3}),f=new Ar(.13,12,12),p=new xt(f,u);p.position.set(0,-.05,-2),n.add(p),e.push(f,u);const m=new Ar(.06,8,8);[-.22,.22].forEach(T=>{const I=new xt(m,u);I.position.set(T,.12,-1.7),n.add(I)}),e.push(m);const x=new Hi(.06,.06,1.4,6),v=new ti({color:1711394,metalness:.7,roughness:.4});e.push(x,v);const g=new Mi(.04,.86,.05),h=new ti({color:658447,metalness:.4,roughness:.6});e.push(g,h);const M=new Hi(.5,.5,.07,16),S=new ti({color:1382429,metalness:.6,roughness:.45});e.push(M,S);const y=new _c(.6,.09,8,20);e.push(y);function E(T,I){const R=new hi,P=new xt(x,v);P.rotation.z=Math.PI/2,P.position.set(T*.72,-.08,.15),R.add(P);const O=T*1.45,B=new xt(M,S);B.rotation.x=Math.PI/2,B.position.set(O,-.08,.15),R.add(B);const z=new ti({color:855826,metalness:.75,roughness:.3,emissive:I,emissiveIntensity:1.4}),Y=new xt(y,z);Y.position.copy(B.position),R.add(Y),e.push(z);const X=new hi;X.position.copy(B.position);for(let te=0;te<5;te++){const ue=new xt(g,h);ue.rotation.z=te/5*Math.PI,X.add(ue)}return R.add(X),{pod:R,rim:Y,spokes:X}}const b=E(-1,2875596),N=E(1,15357964);n.add(b.pod,N.pod);const w=new pi(2875596,2.2,14,2);return w.position.set(0,0,-1.4),n.add(w),{group:n,rotorL:b,rotorR:N,engineLight:w,disposables:e}}function Xy(n=60){const e=new Ut,t=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n*3);e.setAttribute("position",new kt(t,3));const r=new Ur({color:16757575,size:2.6,transparent:!0,opacity:.9,blending:gi,depthWrite:!1}),o=new xc(e,r);let c=0;function l(u,f,p,m){for(let x=0;x<m;x++){const v=c;c=(c+1)%n,i[v]=.4+Math.random()*.35,t[v*3]=u,t[v*3+1]=f,t[v*3+2]=p,s[v*3]=(Math.random()-.5)*3.2,s[v*3+1]=(Math.random()-.5)*3.2-1,s[v*3+2]=(Math.random()-.5)*3.2}}function d(u){for(let f=0;f<n;f++){if(i[f]<=0){t[f*3+1]=-9999;continue}i[f]-=u,t[f*3]+=s[f*3]*u,t[f*3+1]+=s[f*3+1]*u,t[f*3+2]+=s[f*3+2]*u,i[f]<=0&&(t[f*3+1]=-9999)}e.attributes.position.needsUpdate=!0}return{points:o,geo:e,mat:r,spawn:l,tick:d}}function qy({onDone:n,phases:e=Hy}){const t=F.useRef(null),i=F.useRef(null),s=F.useRef(null),r=F.useRef(null),o=F.useRef(null),c=F.useRef(null),l=F.useRef(null),d=F.useRef(n);d.current=n;const u=F.useRef(e);u.current=e;const f=F.useRef(()=>{});Hd();const p=F.useMemo(()=>e.map(m=>m.text).join(" → "),[e]);return F.useEffect(()=>{let m=!1,x=!1;const v=()=>{x||(x=!0,d.current())};f.current=v;const g=u.current,h=l.current,M=i.current,S=(M==null?void 0:M.getContext("2d"))??null;let y=[],E=0;function b(){M&&(M.width=window.innerWidth,M.height=window.innerHeight)}b();function N($,L){y=[];let re=0;const ae=7;function A(D,U,j,K,G,k){const V=3+Math.floor(Math.random()*4),ie=[[D,U]];let de=j,ce=D,oe=U;for(let Me=0;Me<V;Me++){de+=(Math.random()-.5)*.9;const Ee=K/V*(.55+Math.random()*.85);if(ce+=Math.cos(de)*Ee,oe+=Math.sin(de)*Ee,ie.push([ce,oe]),G>0&&Math.random()<.58){const Be=de+(Math.random()<.5?1:-1)*(.4+Math.random()*1.1);A(ce,oe,Be,K*(.3+Math.random()*.35),G-1,k*.76)}}y.push({pts:ie,color:Md[re++%Md.length],width:k})}for(let D=0;D<ae;D++){const U=$*(.1+Math.random()*.8),j=L*(.08+Math.random()*.84),K=7+Math.floor(Math.random()*7);let G=Math.random()*Math.PI*2;for(let k=0;k<K;k++){G+=Math.PI*2/K*(.55+Math.random()*.9);const V=Math.max($,L)*(.16+Math.random()*.46);A(U,j,G,V,2,.9)}}y.slice().forEach(D=>{if(D.pts.length<3||Math.random()>=.55)return;const[U,j]=D.pts[1+Math.floor(Math.random()*(D.pts.length-2))];A(U,j,Math.random()*Math.PI*2,Math.max($,L)*(.08+Math.random()*.22),1,.55)})}function w($){if(!S||$<=0)return;const L=Math.min(1,$/2.5),re=Math.round(y.length*L);for(let ae=0;ae<re;ae++){const A=y[ae];S.lineWidth=A.width*(.9+$*.1),S.strokeStyle=A.color,S.globalAlpha=.7+$*.07,S.shadowColor=A.color,S.shadowBlur=5+$*2.4,S.beginPath(),A.pts.forEach(([_,D],U)=>U===0?S.moveTo(_,D):S.lineTo(_,D)),S.stroke()}S.globalAlpha=1,S.shadowBlur=0}function T($,L,re){S&&(S.clearRect(0,0,L,re),w($))}function I($=!1){const L=o.current;if(!L)return;const re=$?"fincine-hit-big":"fincine-hit";L.classList.remove("fincine-hit","fincine-hit-big"),L.offsetWidth,L.classList.add(re)}function R(){h&&(h.currentTime=0,h.play().catch(()=>{}))}let P=null,O=null,B=null,z=0,Y=!1,X=-1;const ue=document.createElement("canvas").getContext("2d");ue.font=`700 ${Ba}px "Rajdhani", sans-serif`;const pe=[],me=[];function be($,L,re=1){const ae=$.toUpperCase(),A=Ba*.05,_=Math.ceil(ue.measureText(ae).width),D=Math.max(200,_+140+A*2),U=document.createElement("canvas");U.width=D,U.height=or;const j=U.getContext("2d");j.font=`700 ${Ba}px "Rajdhani", sans-serif`,j.textAlign="center",j.textBaseline="middle",j.lineJoin="round",j.shadowColor=L,j.shadowBlur=60,j.strokeStyle="#eef6f4",j.lineWidth=A,j.strokeText(ae,D/2,or/2),j.fillStyle="#eef6f4",j.fillText(ae,D/2,or/2);const K=new Gu(U);K.anisotropy=4;let G=D*yd*re,k=or*yd*re;if(G>bd*re){const V=bd*re/G;G*=V,k*=V}return{tex:K,worldW:G,worldH:k}}function Oe($,L,re,ae){const{tex:A,worldW:_,worldH:D}=be($,re,ae),U=new es(_,D),j=new Wn({map:A,transparent:!0,depthWrite:!1,opacity:0}),K=new xt(U,j);K.position.set(0,8,L),K.visible=!1,O.add(K);const G=new xt(U,new Wn({map:A,transparent:!0,depthWrite:!1,blending:gi,color:2875596,opacity:0})),k=new xt(U,new Wn({map:A,transparent:!0,depthWrite:!1,blending:gi,color:16723804,opacity:0}));return G.position.copy(K.position),k.position.copy(K.position),G.visible=!1,k.visible=!1,O.add(G),O.add(k),me.push(U,j,A,G.material,k.material),{mesh:K,ghostCy:G,ghostMg:k}}const ye={camZ:0,camX:0,warpKick:0,yawKick:0,focusZ:-300,fovKick:0,focusY:null,droneRoll:0,droneBob:0,engineOutT:0,impactT:0};let Ge,se,H=null,Z=null,ve=0;function Ie(){const $=t.current;if(!$)return;P=new ih({canvas:$,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),P.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),O=new Ou,O.fog=new Dr(263946,.0012),B=new jt(58,window.innerWidth/window.innerHeight,1,6e3),B.position.set(0,0,40),O.add(new qu(928300,1));const L=qo*g.length+600,re=700,ae=new Ut,A=new Float32Array(re*3),_=new Float32Array(re*3),D=[2875596,10116351,15357964];for(let G=0;G<re;G++){const k=60+Math.random()*280,V=Math.random()*Math.PI*2;A[G*3]=Math.cos(V)*k,A[G*3+1]=Math.sin(V)*k,A[G*3+2]=-Math.random()*L;const ie=new Je(D[G%D.length]);_[G*3]=ie.r,_[G*3+1]=ie.g,_[G*3+2]=ie.b}ae.setAttribute("position",new kt(A,3)),ae.setAttribute("color",new kt(_,3));const U=new Ur({size:3,vertexColors:!0,transparent:!0,opacity:.8});O.add(new xc(ae,U)),me.push(ae,U),g.forEach((G,k)=>{const V=ds(k),ie="#"+G.light.toString(16).padStart(6,"0");pe.push(Oe(G.text,V,ie,G.final?1.35:1));const de=new pi(G.light,2.6,950,2);de.position.set(0,40,V+60),O.add(de)}),Ge=new pi(15357964,3.4,550,2),se=new pi(10116351,2.2,550,2),O.add(Ge),O.add(se),H=$y(),B.add(H.group),H.group.position.set(1.3,-1,-6.5),Z=Xy(),H.group.add(Z.points),me.push(Z.geo,Z.mat),O.add(B),Y=!0,Re();const j=Math.random()*1e3;ye.camZ=-qo*.6;function K(G){if(!P||!O||!B||!H||!Z)return;const k=ve?Math.min(.05,(G-ve)/1e3):.016;ve=G;const V=.15+Math.min(1,Math.max(0,(X+1)/g.length))*.85,ie=ye.impactT;ie>0&&(ye.impactT=Math.max(0,ie-k));const de=Math.sin(G*.0016+j)*(1+V*2.2+ie*6)+Math.sin(G*.0043)*.5*V,ce=Math.cos(G*.002+j)*(.9+V*1.8+ie*5)+Math.cos(G*.0038)*.45*V;B.position.x=de+ye.camX,B.position.y=ce+6,B.position.z=ye.camZ+ye.warpKick;const oe=ye.yawKick,Me=B.position.x+Math.sin(oe)*640,Ee=ye.focusY??B.position.y-4;B.lookAt(Me,Ee,ye.focusZ),B.rotateZ(-oe*.55);const Be=58+ye.fovKick*(14+V*10)+ie*24;Math.abs(B.fov-Be)>.01&&(B.fov=Be,B.updateProjectionMatrix()),Ge.position.set(Math.sin(G*6e-4)*80,30,ye.camZ-120),se.position.set(Math.cos(G*7e-4)*80,-10,ye.camZ-200),ye.droneRoll=ye.droneRoll*.9+-oe*1.4*.1;const W=1.6+V*2.4;ye.droneBob=Math.sin(G*.001*W)*(.12+V*.35),H.group.rotation.z=ye.droneRoll*.6+(ie>0?Math.sin(G*.09)*1.15*ie:0),H.group.rotation.x=Math.sin(G*.0013)*.06*(1+V)+(ie>0?Math.cos(G*.11)*.75*ie:0);const _e=k*(6+V*10);H.rotorR.spokes.rotation.z+=_e;let le=-1+ye.droneBob;ye.engineOutT>0?(ye.engineOutT-=k,le-=1-Math.max(0,ye.engineOutT)/.5<1?Math.sin((.5-ye.engineOutT)*9)*.4:0,H.rotorL.spokes.rotation.z+=_e*.12,H.rotorL.rim.material.emissiveIntensity=Math.random()*.6,Math.random()<.5&&Z.spawn(-1.45,-.08,.15,2)):(H.rotorL.spokes.rotation.z+=_e,H.rotorL.rim.material.emissiveIntensity=1.4+Math.sin(G*.01)*.3),H.group.position.y=le,H.group.position.x=1.3+Math.sin(G*9e-4)*.25*(1+V),H.group.position.z=-6.5-(ie>0?ie*2.6:0),Z.tick(k),pe.forEach(ge=>{ge.mesh.visible&&ge.mesh.quaternion.copy(B.quaternion),ge.ghostCy.visible&&ge.ghostCy.quaternion.copy(B.quaternion),ge.ghostMg.visible&&ge.ghostMg.quaternion.copy(B.quaternion)}),P.render(O,B),z=requestAnimationFrame(K)}z=requestAnimationFrame(K)}function Re(){!Y||!P||!B||(P.setSize(window.innerWidth,window.innerHeight),B.aspect=window.innerWidth/window.innerHeight,B.updateProjectionMatrix())}function Ze(){Re(),b(),N(window.innerWidth,window.innerHeight),T(E,window.innerWidth,window.innerHeight)}window.addEventListener("resize",Ze,{passive:!0});function Ve($,L=600){const re=X;X=$;const ae=pe[$];if(!ae)return;ae.mesh.visible=!0,ae.mesh.material.opacity=0;const A=re>=0?pe[re]:null,_=performance.now();function D(){const U=Math.min(1,(performance.now()-_)/L);ae.mesh.material.opacity=U,A&&(A.mesh.material.opacity=1-U),U<1?requestAnimationFrame(D):A&&(A.mesh.visible=!1)}D()}function xe($=.5){if(X<0)return;const L=pe[X];if(!L)return;const re=(14+Math.random()*12)*(.7+$*.6),ae=Math.min(1,.45+$*.3);L.ghostCy.visible=!0,L.ghostCy.material.opacity=ae,L.ghostCy.position.x=-re,L.ghostMg.visible=!0,L.ghostMg.material.opacity=ae,L.ghostMg.position.x=re,setTimeout(()=>{L.ghostCy.material.opacity=0,L.ghostCy.visible=!1,L.ghostCy.position.x=0,L.ghostMg.material.opacity=0,L.ghostMg.visible=!1,L.ghostMg.position.x=0},(120+Math.random()*90)*(.8+$*.5)),$>.75&&Math.random()<.65&&setTimeout(()=>xe($*.55),70+Math.random()*70)}async function fe($,L,re,ae,A){const _=ye.camZ,D=ye.camX,U=performance.now();return ye.warpKick=(Math.random()-.5)*40,ye.yawKick=A*ae,ye.fovKick=1,new Promise(j=>{function K(G){if(m){j();return}const k=Math.min(1,(G-U)/re),V=Wy(k);ye.camZ=_+($-_)*V,ye.camX=D+(L-D)*V,ye.warpKick*=.91,ye.yawKick*=.972,ye.fovKick*=.96,k<1?requestAnimationFrame(K):j()}requestAnimationFrame(K)})}function Ce($=1,L=420){if(!Y||!S||!t.current)return;const re=window.innerWidth,ae=window.innerHeight,A=performance.now()+L;function _(){if(performance.now()>A){T(E,re,ae);return}S.clearRect(0,0,re,ae),w(E);const U=5+Math.floor(Math.random()*9*$);for(let K=0;K<U;K++){const G=Math.random()*ae,k=4+Math.random()*56*$,V=(Math.random()-.5)*150*$;try{S.drawImage(t.current,0,G,re,k,V,G,re,k)}catch{}}S.globalCompositeOperation="screen";const j=Math.round(6*$);for(let K=0;K<j;K++){const G=Math.random()*ae;S.strokeStyle=["#2be0cc","#ea580c","#9a5cff"][Math.floor(Math.random()*3)],S.globalAlpha=.35+Math.random()*.35,S.lineWidth=.6+Math.random()*1.8,S.beginPath(),S.moveTo(0,G),S.lineTo(re,G),S.stroke()}if(S.globalCompositeOperation="source-over",S.globalAlpha=1,Math.random()<$*.14){S.globalAlpha=.5;for(let K=0;K<240;K++)S.fillStyle=Math.random()<.5?"#eef6f4":"#04070a",S.fillRect(Math.random()*re,Math.random()*ae,2,2);S.globalAlpha=1}requestAnimationFrame(_)}_()}function Pe($=1,L=340){if(!Y||!S)return;const re=window.innerWidth,ae=window.innerHeight,A=re/2,_=ae/2,D=14+Math.floor(14*$),U=Array.from({length:D},()=>Math.random()*Math.PI*2),j=performance.now();function K(){const k=(performance.now()-j)/L;if(k>=1){T(E,re,ae);return}S.save(),S.globalCompositeOperation="screen",U.forEach(V=>{const ie=30+k*340,de=ie+100+Math.random()*170,ce=A+Math.cos(V)*ie,oe=_+Math.sin(V)*ie,Me=A+Math.cos(V)*de,Ee=_+Math.sin(V)*de;S.strokeStyle=Math.random()<.5?"#ea580c":"#eef6f4",S.globalAlpha=(1-k)*(.3+Math.random()*.34)*$,S.lineWidth=1.2+Math.random()*2,S.beginPath(),S.moveTo(ce,oe),S.lineTo(Me,Ee),S.stroke()}),S.restore(),requestAnimationFrame(K)}K()}async function Ye($=900){const L=window.innerWidth,re=window.innerHeight;if(!S)return;const ae=performance.now(),A=y.map(()=>Math.random()*.25);await new Promise(_=>{function D(){if(m){_();return}const U=Math.min(1,(performance.now()-ae)/$);S.clearRect(0,0,L,re),y.forEach((j,K)=>{const G=Math.min(1,Math.max(0,(U-A[K])/(1-A[K])));if(G<=0)return;const k=j.pts,V=k.length-1,ie=G*V;S.lineWidth=j.width*(1+U*.45),S.strokeStyle=j.color,S.globalAlpha=.65+U*.32,S.shadowColor=j.color,S.shadowBlur=3+U*6,S.beginPath(),S.moveTo(k[0][0],k[0][1]);for(let oe=0;oe<Math.floor(ie);oe++)S.lineTo(k[oe+1][0],k[oe+1][1]);const de=Math.floor(ie),ce=ie-de;if(de<V&&ce>0){const[oe,Me]=k[de],[Ee,Be]=k[de+1];S.lineTo(oe+(Ee-oe)*ce,Me+(Be-Me)*ce)}S.stroke()}),S.globalAlpha=1,S.shadowBlur=0,U<1?requestAnimationFrame(D):_()}D()})}async function je(){ye.impactT=.55,I(!0),Z&&(Z.spawn(0,-.05,-2,28),Z.spawn(-1.45,-.08,.15,16),Z.spawn(1.45,-.08,.15,16)),Ce(1.6,340),Pe(1.4,260),await us(160)}async function $e(){I(!0);const $=c.current;if(!$)return;$.innerHTML="";const L=window.innerWidth,re=window.innerHeight,ae=12,A=8,_=L/ae,D=re/A,U=L/2,j=re/2,K=[];for(let G=0;G<A;G++)for(let k=0;k<ae;k++){const V=k*_,ie=G*D,de=()=>(Math.random()-.5)*16,ce=document.createElement("div");ce.className="fincine-shard",ce.style.left=V+"px",ce.style.top=ie+"px",ce.style.width=_+2+"px",ce.style.height=D+2+"px",ce.style.clipPath=`polygon(${de()}px ${de()}px, ${_+de()}px ${de()}px, ${_+de()}px ${D+de()}px, ${de()}px ${D+de()}px)`,$.appendChild(ce);const oe=V+_/2-U,Me=ie+D/2-j,Ee=Math.hypot(oe,Me)||1;K.push({div:ce,dx:oe/Ee,dy:Me/Ee,delay:Ee/Math.max(L,re)*200+Math.random()*70})}K.forEach(({div:G,dx:k,dy:V,delay:ie})=>{const de=70+Math.random()*160,ce=460+Math.random()*460,oe=(Math.random()-.5)*460;G.animate([{transform:"translate(0,0) rotate(0deg) scale(1)",opacity:.96,offset:0},{transform:`translate(${k*de}px, ${V*de-22}px) rotate(${oe*.3}deg) scale(.9)`,opacity:.9,offset:.2},{transform:`translate(${k*de*1.4}px, ${V*de+ce}px) rotate(${oe}deg) scale(.32)`,opacity:0,offset:1}],{duration:1250,delay:ie,easing:"cubic-bezier(.35,.02,.6,1)",fill:"forwards"})}),await us(1530),$.innerHTML=""}async function rt(){if(N(window.innerWidth,window.innerHeight),Ie(),R(),s.current&&s.current.classList.add("fincine-on"),await us(900),!m){for(let $=0;$<g.length&&!m;$++){const L=g[$];E=L.crack,r.current&&(r.current.innerHTML=L.final?L.sub:`${L.sub} · рассинхрон канала <b>${L.crack}/4</b>`),Ve($),ye.focusZ=ds($),L.final&&(ye.focusY=8);const re=$%2===0?1:-1;if(L.final){const ae=ds($)+vd+280;if(await fe(ae,0,Oa[$]??2200,.35,re),m||(xe(.4+L.crack*.2),Ce(Math.min(1.5,.45+L.crack*.27),300),T(E,window.innerWidth,window.innerHeight),await us(700),await fe(ds($)-Vy,-150,950,.5,re),m))return}else{const ae=re*70,A=ds($)+vd;if(L.crack>=2&&setTimeout(()=>{m||(ye.engineOutT=.5)},Oa[$]*.4),await fe(A,ae,Oa[$]??2200,.55+L.crack*.1,re),m)return}xe(.4+L.crack*.2),Ce(Math.min(1.5,.45+L.crack*.27),L.final?360:240+L.crack*30),L.final||Pe(.8+L.crack*.2,300+L.crack*20),L.crack>=3&&I(!0),T(E,window.innerWidth,window.innerHeight)}m||(await je(),!m&&(await Ye(850),!m&&(await us(140),await $e(),!m&&v())))}}return rt(),()=>{m=!0,window.removeEventListener("resize",Ze),cancelAnimationFrame(z),me.forEach($=>$.dispose()),H==null||H.disposables.forEach($=>$.dispose()),P==null||P.dispose();try{h==null||h.pause()}catch{}}},[]),a.jsxs("div",{className:"fincine-root",onClick:()=>f.current(),children:[a.jsx("canvas",{ref:t,className:"fincine-gl"}),a.jsx("canvas",{ref:i,className:"fincine-crack"}),a.jsx("div",{ref:c,className:"fincine-shatter-layer"}),a.jsx("div",{className:"fincine-vignette"}),a.jsx("div",{className:"fincine-scanlines"}),a.jsx("div",{ref:o,className:"fincine-noise"}),a.jsxs("div",{ref:s,className:"fincine-label","aria-hidden":!p,children:[a.jsx("div",{className:"fincine-eyebrow",children:"// финальный заход"}),a.jsx("div",{ref:r,className:"fincine-sub"})]}),a.jsx("div",{className:"fincine-skip",children:"нажмите, чтобы пропустить →"}),a.jsx(Jo,{}),a.jsx("audio",{ref:l,src:"/quiz-party/intro.mp3",preload:"auto"})]})}function Yy(n){const e=new Map;n.words.forEach((l,d)=>{for(let u=0;u<l.word.length;u++){const f=l.dir==="down"?l.row+u:l.row,p=l.dir==="across"?l.col+u:l.col,m=`${f},${p}`,x=e.get(m)??{r:f,c:p,words:[],ch:l.word[u].toUpperCase()};x.words.push(d),u===0&&(x.num=l.number),e.set(m,x)}});const t=[...e.values()],i=l=>n.words.findIndex(d=>d.number===l),s=l=>n.words[i(l)],r=l=>{const d=s(l),u=i(l);return d?t.filter(f=>f.words.includes(u)).sort((f,p)=>d.dir==="down"?f.r-p.r:f.c-p.c):[]},o=t.map(l=>l.r),c=t.map(l=>l.c);return{grid:n,cells:t,nums:[...n.words.map(l=>l.number)].sort((l,d)=>l-d),W:s,wordCells:r,cellNums:l=>l.words.map(d=>n.words[d].number),dirRu:l=>{var d;return((d=s(l))==null?void 0:d.dir)==="down"?"по вертикали":"по горизонтали"},bb:t.length?{r0:Math.min(...o),r1:Math.max(...o),c0:Math.min(...c),c1:Math.max(...c)}:{r0:0,r1:0,c0:0,c1:0}}}const Rr=n=>Af(n).replace(/\s/g,"");function Ky(n,e,t){var o;const i=Rr(e??""),s=i?n.words.filter(c=>Rr(c.word)===i):[];if(s.length===1)return s[0].number;const r=n.words.find(c=>c.number===t+1);return r&&(!s.length||s.includes(r))?r.number:((o=s[0])==null?void 0:o.number)??(r==null?void 0:r.number)??null}function Zy(n,e){return e.map((t,i)=>Ky(n,t.answer.mode==="crossword_word"?t.answer.word:void 0,i))}function Jy(n,e){const t=Rr(n).toUpperCase(),i=Rr(e).toUpperCase();return t.length>i.length+2?null:[...t].map((s,r)=>({ch:s,st:r>=i.length?"extra":s===i[r]?"ok":"bad"}))}const Cr=n=>n.length>160?" xl xxl":n.length>70?" xl":n.length>40?" lg":"",ka={review:560,complete:660};function Qy(n,e,t={}){const i=n.c1-n.c0+1,s=n.r1-n.r0+1;if(e==="question"){const c=t.right??1520,l=1920-c,d=Math.max(200,(t.bottom??876)-96),u=Math.max(24,Math.min(78,Math.floor((c-l)/i),Math.floor(d/s))),f=(l+c)/2;return{P:u,OX:f-i*u/2,OY:96+Math.max(0,(d-s*u)/2)}}if(e==="complete"){const o=Math.max(24,Math.min(66,Math.floor((t.maxW??924)/i),Math.floor(660/s)));return{P:o,OX:70,OY:200+Math.max(0,(660-s*o)/2)}}const r=Math.max(22,Math.min(56,Math.floor((t.maxW??784)/i),Math.floor(560/s)));return{P:r,OX:44,OY:310+Math.max(0,(560-s*r)/2)}}function rh(n,e){const i=Math.max(40,Math.min(88,Math.floor(680/Math.max(1,n)))),s=Math.max(34,Math.min(62,Math.floor(704/Math.max(1,e+2)))),r=Math.min(s-8,i-10);return{ROW0:392,ROWH:i,COL:s,lt:r}}function e1(n,e){const t=Math.max(40,Math.min(92,Math.floor(740/Math.max(1,n)))),i=Math.max(26,Math.min(40,Math.floor(t-12),Math.floor(560/Math.max(1,e))-8));return{top:300,step:t,pip:i}}function t1(n){const e=n%10,t=n%100;return e===1&&t!==11?"команда":e>=2&&e<=4&&(t<12||t>14)?"команды":"команд"}const Yo=1e3,gs=292,n1=Array.from({length:70},(n,e)=>({x:e*977%1900+10,y:e*613%1040+20,s:2+e%3,d:e%9*.6})),i1=[{x:60,y:80,w:860,h:860}];function ah(n,e,t){const i=Qy(n.bb,e,t);return{g:i,cx:o=>i.OX+(o-n.bb.c0)*i.P+i.P/2,cy:o=>i.OY+(o-n.bb.r0)*i.P+i.P/2,orb:i.P*(e==="complete"?.72:.62)}}function oh({m:n,mode:e,title:t,qn:i,qcount:s,cur:r,next:o=null,past:c,shown:l,curLit:d,clue:u,parts:f,lifts:p,tally:m,n:x,total:v,rootRef:g,cls:h="",bottom:M,right:S,maxW:y,side:E,timer:b=!0}){var se;const N=e!=="question",w=e==="complete",{cx:T,cy:I,orb:R}=ah(n,e,{bottom:M,right:S,maxW:y}),P=r!=null?n.wordCells(r):[],O=new Set(P.map(H=>`${H.r},${H.c}`)),B=new Set(o!=null?n.wordCells(o).map(H=>`${H.r},${H.c}`):[]),z=H=>n.wordCells(H).map((Z,ve)=>`${ve?"L":"M"} ${T(Z.c)} ${I(Z.r)}`).join(" "),Y=r!=null?((se=n.W(r))==null?void 0:se.word)??"":"",X=rh(Math.max(1,...(f??[]).map(H=>H.rows.length)),Math.max(Y.length,...(f??[]).map(H=>{var Z;return((Z=n.W(H.num))==null?void 0:Z.word.length)??0}))),te=X.ROWH===88&&X.COL===62&&X.lt===54,ue=te?void 0:{"--lt":`${X.lt}px`,"--ltf":`${Math.round(X.lt*.555)}px`,"--gap":`${X.COL-X.lt}px`},pe=H=>{const Z=n.cellNums(H),ve=`${H.r},${H.c}`,Ie=Z.some(Ze=>l(Ze)),Re=O.has(ve)&&!w;return w?"rev":Re?d?"rev":N?"seal":"act":Ie?"rev":Z.some(Ze=>c(Ze))?"seal":"cold"},me=H=>H.rows.map((Z,ve)=>a.jsxs("div",{className:`cwC-trow ${H.cls}`,"data-ti":ve,style:{top:X.ROW0+ve*X.ROWH-X.ROWH/2,...te?null:{height:X.ROWH,...ue},...H.hidden?{opacity:0}:null},children:[a.jsx("span",{className:`cwC-nm ${H.cls}`,style:{color:Z.color},children:Z.name}),a.jsx("span",{className:"cwC-cells",children:H.covered?a.jsx("span",{className:"cwC-al",children:Array.from({length:n.W(H.num).word.length},(Ie,Re)=>a.jsx("i",{className:"cwC-lt cov",children:a.jsx("b",{className:"ch",style:{opacity:0},children:"•"})},Re))}):a.jsx(r1,{answer:Z.answer,word:n.W(H.num).word,judged:H.judged})}),!H.covered&&H.judged&&a.jsx(a1,{v:Z.verdict})]},Z.key)),be=H=>a.jsxs("div",{className:`cwC-ans ${H.cls}`,style:{top:gs-44,...ue,...H.hidden?{opacity:0}:null},children:[a.jsx("span",{className:`cwC-lab ${H.cls}`,children:"Правильный ответ"}),a.jsx("span",{className:"cwC-cells",children:a.jsx("span",{className:"cwC-al",children:[...n.W(H.num).word.toUpperCase()].map((Z,ve)=>a.jsx("i",{className:"cwC-lt ok big",children:a.jsx("b",{className:"ch",style:H.covered?{opacity:0}:void 0,children:Z})},ve))})})]}),Oe=H=>a.jsxs("div",{className:`cwC-rec ${H.cls}${Cr(H.clue)}`,style:H.hidden?{opacity:0}:void 0,children:[a.jsxs("em",{children:["Разбор · слово ",H.num," · ",n.dirRu(H.num),H.recExtra??""]}),H.clue,H.note?a.jsx("span",{className:"cwC-rnote",children:H.note}):null]}),ye=m?e1(m.rows.length,n.nums.length):null,Ge=!ye||ye.step===92&&ye.pip===40;return a.jsxs(xn,{rects:i1,n:x,rootRef:g,cls:`s3 cw cwC ${h}`,children:[Qo(t,i,s),a.jsx("div",{className:"cwC-dust","aria-hidden":!0,children:n1.map((H,Z)=>a.jsx("i",{style:{left:H.x,top:H.y,width:H.s,height:H.s,animationDelay:`${H.d}s`}},Z))}),a.jsxs("div",{className:"cwC-map",children:[a.jsxs("svg",{className:"cwC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[n.nums.map(H=>{const Z=w||c(H),ve=H===r&&!w;return a.jsx("path",{className:`cwC-line${ve?" now":Z?" old":""}`,"data-n":H,...H===o?{"data-nx":1}:{},d:z(H)},H)}),p&&P.map((H,Z)=>{const ve=Yo+Z*X.COL+X.COL/2,Ie=T(H.c),Re=I(H.r);return a.jsx("path",{className:"cwC-beam","data-k":Z,d:`M ${Ie} ${Re} C ${Ie+120} ${Re} ${ve-160} ${gs} ${ve} ${gs}`},Z)})]}),n.cells.map(H=>{const Z=n.cellNums(H),ve=`${H.r},${H.c}`,Ie=O.has(ve)&&!w,Re=P.findIndex(Ze=>Ze===H);return a.jsxs("div",{className:`cwC-orb ${pe(H)}${H.words.length>1?" x":""}`,"data-n":Z.join(" "),style:{left:T(H.c)-R/2,top:I(H.r)-R/2,width:R,height:R,"--d":`${(H.r*3+H.c)%7*.5}s`},...Ie&&N?{"data-cur":1,"data-k":Re,...Z.some(Ze=>l(Ze))?{"data-old":1}:{}}:{},...B.has(ve)?{"data-nx":1}:{},children:[H.words.length>1&&a.jsx("i",{className:"flare"}),a.jsx("span",{className:"core",children:a.jsx("b",{className:"ch",style:{fontSize:R*.56},children:H.ch})}),H.num&&a.jsx("em",{className:"num",style:{left:-R*.1,top:-R*.28},children:H.num})]},ve)})]}),E,!N&&u&&a.jsxs("div",{className:"cwC-clue",children:[r!=null&&a.jsxs("div",{className:"k",children:["слово ",r," · ",n.dirRu(r)," · ",Y.length," ",s1(Y.length)]}),a.jsx("div",{className:`t${Cr(u.text)}`,children:u.text}),u.answer?a.jsx("div",{className:"cwC-open",children:u.answer}):null,u.note?a.jsx("div",{className:"cwC-note",children:u.note}):null]}),N&&!w&&f&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"cwC-veil"}),f.map(H=>a.jsxs(F.Fragment,{children:[Oe(H),be(H),me(H),H.cls==="p1"&&p&&P.map((Z,ve)=>a.jsx("div",{className:"cwC-lift","data-k":ve,style:{left:Yo+ve*X.COL,top:gs-X.lt/2,...te?null:{width:X.lt,height:X.lt,...ue}},children:a.jsx("i",{className:"cwC-lt ok big"})},"l"+ve))]},H.cls+H.num))]}),w&&m&&a.jsxs("div",{className:"cwC-tally",children:[a.jsxs("div",{className:"cwC-rec pd",children:[a.jsx("em",{children:"Кроссворд разгадан"}),"Угадано слов из ",n.nums.length]}),m.rows.map((H,Z)=>a.jsxs("div",{className:"cwC-tr",style:{top:ye.top+Z*ye.step,...Ge?null:{height:Math.min(80,ye.step),"--pip":`${ye.pip}px`,"--pipf":`${Math.round(ye.pip/2)}px`}},children:[a.jsx("span",{className:"cwC-nm",style:{color:H.color},children:H.name}),a.jsx("span",{className:"pips",children:n.nums.map((ve,Ie)=>a.jsx("i",{className:H.pips[Ie]===!0?"ok":H.pips[Ie]===!1?"no":"nil",children:ve},ve))}),a.jsx("b",{className:"sum",children:H.sum})]},H.key))]}),!N&&b&&a.jsx(ec,{n:x,total:v})]})}const s1=n=>{const e=n%10,t=n%100;return e===1&&t!==11?"буква":e>=2&&e<=4&&(t<12||t>14)?"буквы":"букв"};function r1({answer:n,word:e,judged:t=!0}){if(n==null)return a.jsx("span",{className:"cwC-none",children:"не ответили"});const i=Jy(n,e);if(!i)return a.jsx("span",{className:`cwC-txt${Cr(n)}`,children:a.jsx("b",{className:"ch",children:n})});const s=Math.max(e.length,i.length);return a.jsx("span",{className:"cwC-al",children:Array.from({length:s},(r,o)=>{const c=i[o];return a.jsx("i",{className:`cwC-lt ${c?t?c.st:"neu":"miss"}`,children:a.jsx("b",{className:"ch",children:(c==null?void 0:c.ch)??""})},o)})})}function a1({v:n}){return a.jsx("span",{className:`cwC-mk ${n===!0?"ok":n===!1?"no":"nil"}`,children:n===!0?a.jsxs(a.Fragment,{children:[a.jsx("b",{children:"✓"}),a.jsx("em",{children:"+1"})]}):n===!1?a.jsx("b",{children:"✗"}):a.jsx("b",{children:"—"})})}function o1(n,e,t){const i=Cr(n),s=i.includes("xxl")?31:i.includes("xl")?38:i.includes("lg")?44:52,o=40+Math.max(1,Math.ceil(n.length/(1260/(s*.52))))*s*1.14+(e?62:0)+(t?Math.ceil(t.length/90)*30:0);return Math.round(1046-o-24)}function c1({m:n,title:e,qn:t,qcount:i,cur:s,past:r,clue:o,answer:c,note:l,n:d,total:u,side:f,sideN:p}){const m=F.useRef(null),x=F.useMemo(()=>ot.utils.selector(m),[]),v=o1(o,!!c,c?l:""),g=p?1300:void 0;F.useLayoutEffect(()=>{const y=ot.timeline();return y.fromTo(x(".cwC-dust i"),{opacity:0},{opacity:1,duration:1,stagger:.01},0).fromTo(x(".cwC-line"),{strokeDashoffset:900},{strokeDashoffset:0,duration:1.2,stagger:.08,ease:"power2.out"},.2).fromTo(x(".cwC-orb"),{scale:0,opacity:0},{scale:1,opacity:1,duration:.5,stagger:{each:.016,from:"random"},ease:"back.out(2)"},.4).fromTo(x(".cwC-clue"),{y:30,opacity:0},{y:0,opacity:1,duration:.7},1.2).fromTo(x(".cwC-side"),{opacity:0},{opacity:1,duration:.7},.8),()=>{y.kill()}},[]);const h=!!c,M=F.useRef(h);F.useLayoutEffect(()=>{if(!h||M.current){M.current=h;return}M.current=!0;const y=ot.timeline();return y.fromTo(x(".cwC-orb.rev .ch"),{opacity:0},{opacity:1,duration:.4,stagger:.1},0).fromTo(x(".cwC-open, .cwC-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5,stagger:.15},.3),()=>{y.kill()}},[h]);const S=p>0&&f?a.jsx("div",{className:`cwC-side${p>2?" grid":""}`,style:{left:1340,right:40,top:110,height:Math.max(180,v-130)},children:f}):null;return a.jsx(oh,{m:n,mode:"question",title:e,qn:t,qcount:i,cur:s,past:y=>r.has(y),shown:()=>!1,curLit:h,clue:{text:o,answer:c??void 0,note:c&&l?l:void 0},n:d,total:u,rootRef:m,cls:`st-question${h?" open":""}`,bottom:v,right:g,side:S})}function l1({m:n,title:e,qn:t,qcount:i,cur:s,reviewed:r,revealed:o,checked:c,clue:l,note:d,rows:u,answered:f,tally:p,side:m,sideN:x}){var P;const v=F.useRef(null),g=F.useMemo(()=>ot.utils.selector(v),[]),[h,M]=F.useState(o?"open":"covered"),[S,y]=F.useState(!1);F.useEffect(()=>{o?h==="covered"&&M("anim"):M("covered")},[o]);const E=c&&h==="open",b=S&&p?"complete":"review",N=s!=null?((P=n.W(s))==null?void 0:P.word)??"":"",w=rh(u.length,N.length);F.useLayoutEffect(()=>{const O=ot.timeline();return O.fromTo(g(".cwC-veil"),{opacity:0},{opacity:1,duration:.6},0).fromTo(g(".cwC-rec, .cwC-lab, .cwC-nm, .cwC-trow, .cwC-ans, .cwC-side"),{opacity:0,y:-14},{opacity:1,y:0,duration:.5,stagger:.03},.1),()=>{O.kill()}},[]),F.useLayoutEffect(()=>{if(h!=="anim"||s==null)return;const O=n.wordCells(s),B=Math.max(1,O.length),{cx:z,cy:Y,orb:X}=ah(n,"review",{maxW:ka.review}),te=ot.timeline({onComplete:()=>M(be=>be==="anim"?"open":be)});te.fromTo(g(".cwC-ans .ch, .cwC-trow .ch"),{opacity:0},{opacity:0,duration:.01},0).fromTo(g(".cwC-ans .cwC-lt, .cwC-trow .cwC-lt, .cwC-trow .cwC-none, .cwC-trow .cwC-txt"),{opacity:0,scale:.4},{opacity:0,scale:.4,duration:.01},0);const ue=Math.min(.12,.5/B);O.forEach((be,Oe)=>{const ye=g(`.cwC-lift[data-k="${Oe}"]`)[0],Ge=z(be.c)-(Yo+Oe*w.COL+w.lt/2),se=Y(be.r)-gs,H=.1+Oe*ue,Z=H+.9;ye&&te.fromTo(ye,{x:Ge,y:se,scale:X/w.lt,opacity:1},{keyframes:[{x:Ge*.4,y:se*.4-60,scale:1.1,duration:.5,ease:"sine.inOut"},{x:0,y:0,scale:1,duration:.4,ease:"power2.out"}]},H).to(ye,{opacity:0,duration:.15},Z),te.fromTo(g(`.cwC-beam[data-k="${Oe}"]`),{strokeDashoffset:600,opacity:0},{strokeDashoffset:0,opacity:.9,duration:.5,ease:"power1.out"},H).to(g(`.cwC-beam[data-k="${Oe}"]`),{opacity:0,duration:.4},Z-.1).fromTo(g(`.cwC-ans .cwC-lt:nth-child(${Oe+1})`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.2},Z).fromTo(g(`.cwC-ans .cwC-lt:nth-child(${Oe+1}) .ch`),{opacity:0},{opacity:1,duration:.2},Z).fromTo(g(`.cwC-orb[data-cur][data-k="${Oe}"]`),{"--on":0,"--glow":.6},{"--on":1,"--glow":1,duration:.35,ease:"power1.out"},Z)});const pe=Math.max(.1+(B-1)*ue+.9+.5,2),me=Math.min(.55,2.4/Math.max(1,u.length));return u.forEach((be,Oe)=>{te.fromTo(g(`.cwC-trow[data-ti="${Oe}"] .cwC-lt, .cwC-trow[data-ti="${Oe}"] .cwC-none, .cwC-trow[data-ti="${Oe}"] .cwC-txt`),{opacity:0,scale:.4},{opacity:1,scale:1,duration:.3,stagger:.04,ease:"back.out(2)"},pe+Oe*me).fromTo(g(`.cwC-trow[data-ti="${Oe}"] .ch`),{opacity:0},{opacity:1,duration:.25,stagger:.04},pe+Oe*me+.1)}),te.to({},{duration:.3}),()=>{te.kill()}},[h]),F.useLayoutEffect(()=>{if(!E||b!=="review")return;const O=ot.timeline();return O.fromTo(g(".cwC-mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:.12,ease:"back.out(2.5)"},0),()=>{O.kill()}},[E]);const T=!!p&&E;F.useEffect(()=>{if(!T){y(!1);return}const O=setTimeout(()=>y(!0),8e3);return()=>clearTimeout(O)},[T]),F.useLayoutEffect(()=>{if(b!=="complete")return;const O=ot.timeline();return O.fromTo(g(".cwC-orb"),{"--glow":.4,scale:1},{"--glow":1,scale:1.12,duration:.5,yoyo:!0,repeat:1,stagger:{each:.02,from:"center"}},.2).fromTo(g(".cwC-tally > *"),{opacity:0,x:20},{opacity:1,x:0,duration:.45,stagger:.1},.6),()=>{O.kill()}},[b]);const I=h==="covered",R=s!=null?[{num:s,cls:"p1",covered:I,clue:l,judged:E,recExtra:I&&u.length?` · ответили ${f} ${t1(f)}`:"",note:E&&d?d:void 0,rows:u.map(O=>({...O,verdict:E?O.verdict:null}))}]:[];return a.jsx(oh,{m:n,mode:b,title:e,qn:t,qcount:i,cur:s,past:O=>r.has(O),shown:O=>r.has(O),curLit:h==="open",parts:R,lifts:h==="anim",tally:b==="complete"&&p?{rows:p}:void 0,n:null,total:1,rootRef:v,cls:`st-${b==="complete"?"complete":"review"} rev`,timer:!1,maxW:b==="complete"?ka.complete:ka.review,side:b==="review"&&x>0&&m?a.jsx("div",{className:`cwC-side${x>1?" row":""}`,style:{left:44,top:96,width:540,height:190},children:m}):void 0})}const d1=n=>/\.(mp3|mp4|webm|wav)$/i.test(n),wd=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n),vc=n=>{var e;return((e=n.settings)==null?void 0:e.grid)??null};function ch(n){const e=vc(n),t=F.useMemo(()=>Yy(e),[e]),i=F.useMemo(()=>Zy(e,n.questions),[e,n.questions]);return{m:t,nums:i}}const lh=(n,e)=>a.jsx("div",{className:"cwC-sc",children:a.jsx("img",{src:n,alt:""})},e);function u1({pack:n,round:e,q:t,qIndex:i,qCount:s,gameState:r,effectsSlot:o,actionsSlot:c}){var w;const{m:l,nums:d}=ch(e),u=r.timer_started_at,f=jd(u,e.timer_seconds,!0),m=((w=n.settings)!=null&&w.answers_reveal&&e.answers_reveal==="after_question",e.answers_reveal??"after_round")==="after_question"&&r.reveal,x=new Set(d.slice(0,i).filter(T=>T!=null)),v=t.media.question??[],g=t.media.hidden?[]:v.filter(T=>!d1(T)),h=v.filter(T=>/\.(mp4|webm)$/i.test(T)),M=t.media.answer??[],S=m?M.filter(T=>!wd(T)):[],y=m?M.find(wd):void 0,E=S.length?S:g,b=t.answer.mode==="crossword_word"?t.answer.word:"",N=[...E.slice(0,4).map((T,I)=>lh(st(T),I)),...t.media.hidden?[]:h.map((T,I)=>a.jsx("div",{className:"cwC-sc",children:a.jsx(kc,{src:st(T),hidden:!1,waitFor:!!t.media.voice,go:!!u})},"v"+I))];return a.jsxs(a.Fragment,{children:[a.jsx(Jo,{}),o,y&&a.jsx(Bi,{src:st(y)}),t.media.hidden&&h.map((T,I)=>a.jsx(kc,{src:st(T),hidden:!0,waitFor:!!t.media.voice,go:!!u},I)),a.jsx(c1,{m:l,title:e.title_lines.join(" "),qn:i+1,qcount:s,cur:d[i]??null,past:x,clue:t.question_text.trim(),answer:m?b.toUpperCase():null,note:t.answer_note??"",n:u?f.left:e.timer_seconds,total:e.timer_seconds,side:N,sideN:N.length}),c]})}function h1({pack:n,round:e,q:t,step:i,answers:s,teams:r,allTeams:o,revealed:c,checked:l,paper:d,effects:u,imgs:f,video:p,actions:m}){const{m:x,nums:v}=ch(e),g=(T,I)=>I?I.is_correct??li(T.answer,I.answer_text):null,h=s.filter(T=>T.question_ref===`q-${t.id}`),M=[...r,...o.filter(T=>!r.some(I=>I.id===T.id)&&s.some(I=>I.team_id===T.id))],S=T=>Vi(An(T)),y=d?[]:M.map(T=>{var P;const I=h.find(O=>O.team_id===T.id),R=((P=I==null?void 0:I.answer_text)==null?void 0:P.trim())||null;return{key:T.id,name:`${"icon"in T&&T.icon?`${T.icon} `:""}${T.name}`,color:S(T.color),answer:R,verdict:g(t,I)}}),E=h.filter(T=>{var I;return(I=T.answer_text)==null?void 0:I.trim()}).length,b=new Set(v.slice(0,i).filter(T=>T!=null)),N=i>=e.questions.length-1;let w=null;return N&&!d&&M.length&&(w=M.map((T,I)=>{const R=x.nums.map(P=>{const O=v.indexOf(P),B=e.questions[O];return B?g(B,s.find(z=>z.question_ref===`q-${B.id}`&&z.team_id===T.id)):null});return{key:T.id,name:T.name,color:S(T.color),pips:R,sum:R.filter(P=>P===!0).length,i:I}}).sort((T,I)=>I.sum-T.sum||T.i-I.i)),a.jsxs(a.Fragment,{children:[u,a.jsx(l1,{m:x,title:e.title_lines.join(" "),qn:i+1,qcount:e.questions.length,cur:v[i]??null,reviewed:b,revealed:c,checked:l,clue:t.question_text.trim(),note:t.answer_note??"",rows:y,answered:E,tally:w,side:[...p?[a.jsx("div",{className:"cwC-sc",children:p},"v")]:[],...f.slice(0,p?1:2).map((T,I)=>lh(st(T),I))],sideN:Math.min(2,f.length+(p?1:0))}),m]})}const za={top:92,bottom:1050,head:56};function f1(n){if(n<=7)return{cols:1,rowH:null,gap:8,nameFs:21,txtFs:32,mk:56,txtLines:2,padL:44};const e=n<=12?1:2,t=Math.ceil(n/e),i=n<=12?6:5,s=Math.floor((za.bottom-za.top-za.head-i*(t-1))/t),r=Math.min(1,s/118);return e===1?{cols:e,rowH:s,gap:i,nameFs:Math.round(Math.max(15,21*Math.sqrt(r))),txtFs:Math.round(Math.max(20,32*r)),mk:Math.round(Math.max(30,56*r)),txtLines:s>=90?2:1,padL:34}:{cols:e,rowH:s,gap:i,nameFs:s>=60?15:13,txtFs:s>=60?20:17,mk:s>=60?30:24,txtLines:1,padL:22}}const ln={width:1800,gap:10,labH:100};function dh(n){if(n<=0)return{cols:0,rows:0,cw:null,rowH:0,gap:0,nameFs:17,txtFs:25,mk:34,lift:0,height:0};if(n===6)return{cols:6,rows:1,cw:null,rowH:ln.labH,gap:10,nameFs:17,txtFs:25,mk:34,lift:0,height:ln.labH};const e=n<=6?1:n<=12?2:n<=24?3:4,t=Math.ceil(n/e),i=(ln.width-ln.gap*5)/6,s=Math.min(e===1?i:440,Math.floor((ln.width-ln.gap*(t-1))/t)),r=e===1?ln.labH:e===2?56:e===3?40:32,o=e===1?10:6,c=e*r+(e-1)*o,l=e===1?[17,25,34]:e===2?[15,21,30]:e===3?[13,17,24]:[12,15,22];return{cols:t,rows:e,cw:s,rowH:r,gap:o,nameFs:l[0],txtFs:l[1],mk:l[2],lift:Math.max(0,c-ln.labH),height:c}}function Mc(n,e,t,i,s=Math.round(t*.6),r=.52){const o=Math.max(1,n.length);for(let c=t;c>s;c-=1)if(Math.ceil(o*r*c/e)<=i)return c;return s}const uh="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z",hh=(n,e)=>n.text==null?"nil":e?n.ok===!0?"ok":n.ok===!1?"no":"un":"un",fh=n=>n==="ok"?"✓":n==="no"?"✗":n==="nil"?"—":null,ph=n=>n.stake!=null&&n.stake!==0&&n.text!=null?a.jsxs("small",{className:"stk",children:[" · ",n.stake]}):null;function p1({rows:n,phase:e="all",judged:t=!0,lay:i,count:s}){const r=!!i,o=i?{"--rh":`${i.rowH??118}px`,"--gap":`${i.gap}px`,"--nfs":`${i.nameFs}px`,"--tfs":`${i.txtFs}px`,"--mks":`${i.mk}px`,"--tl":i.txtLines,"--pl":`${i.padL}px`,"--cols":i.cols}:void 0,c=i?(580-(i.cols-1)*12)/i.cols-i.padL-i.mk-30:0;return a.jsxs("div",{className:`s4-teams${r?` g c${i.cols}`:""}`,style:o,children:[a.jsxs("div",{className:"s4-th",children:["Ответы команд",s!=null&&a.jsx("span",{className:"s4-cnt",children:s})]}),n.map((l,d)=>{const u=hh(l,t),f=e==="all"||t?fh(u):null,p=l.text??"не ответили",m=r&&l.text!=null?Mc(p,c,i.txtFs,i.txtLines):void 0;return a.jsxs("div",{className:`s4-ta ${u}`,"data-i":d,children:[a.jsx("svg",{className:"s4-ta-bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:uh})}),a.jsx("span",{className:"nm",style:{color:l.color},children:l.name}),e!=="open"&&a.jsx("span",{className:"dots",children:"• • •"}),e!=="dots"&&a.jsxs("span",{className:"txt",style:m&&m!==i.txtFs?{fontSize:m}:void 0,children:[p,ph(l)]}),(e==="all"||f!=null)&&a.jsx("i",{className:"mk",children:f})]},l.key)})]})}function mh({rows:n,top:e=958,phase:t="all",judged:i=!0,lay:s,count:r}){const o=!!s,c={top:e};s&&Object.assign(c,{"--cols":s.cols,"--cw":s.cw!=null?`${s.cw}px`:"1fr","--rh":`${s.rowH}px`,"--gap":`${s.gap}px`,"--nfs":`${s.nameFs}px`,"--tfs":`${s.txtFs}px`,"--mks":`${s.mk}px`});const l=s?s.cw??(ln.width-ln.gap*5)/6:0;return a.jsxs(a.Fragment,{children:[r!=null&&a.jsx("div",{className:"s4-scnt",style:{top:e-40},children:r}),a.jsx("div",{className:`s4-strip${o?` g r${s.rows}`:""}`,style:c,children:n.map(d=>{const u=hh(d,i),f=t==="all"||i?fh(u):null,p=d.text??"не ответили",m=o&&d.text!=null?Mc(p,l-s.mk-40,s.txtFs,1):void 0;return a.jsxs("div",{className:`s4-sl ${u}`,children:[a.jsx("svg",{className:"bg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:uh})}),a.jsx("span",{className:"nm",style:{color:d.color},children:d.name}),o&&t!=="open"&&t!=="all"&&a.jsx("span",{className:"dots",children:"• • •"}),t!=="dots"&&a.jsxs("span",{className:"txt",style:m&&m!==s.txtFs?{fontSize:m}:void 0,children:[p,ph(d)]}),(t==="all"||f!=null)&&a.jsx("i",{className:"mk",children:f})]},d.key)})})]})}const m1="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",x1={text:"revtext",mc:"revmc",img:"revimg",imgopt:"revimgopt"},Ko={top:84,width:1160};function xh(n){const e=(t,i)=>Math.ceil(Math.max(1,n.length)*.5*t/Ko.width)<=i;for(const[t,i]of[[40,3],[34,4],[30,5]])if(e(t,i))return t;return 26}const g1=(n,e=xh(n))=>Ko.top+Math.ceil(Math.max(1,n.length)*.5*e/Ko.width)*e*1.14;function ja(n,e,t,i,s=40){const r=n.toUpperCase().split(/\s+/).filter(Boolean);for(let o=t;o>=s;o-=2){const c=u=>u.length*(.66*o+6);if(r.some(u=>c(u)>e))continue;let l=1,d=0;for(const u of r){const f=(d?.35*o:0)+c(u);d&&d+f>e?(l++,d=c(u)):d+=f}if(l*o<=i)return{fs:o,lines:l}}return{fs:s,lines:3}}function _1(n,e=0){var p;const t=xh(n.question),i=g1(n.question,t),s=Math.max(190,Math.round(i+22));let r=[],o=[];if(n.kind==="img"&&n.photos.length){const m=n.photos.slice(0,4),x=((p=n.captions)!=null&&p.length?620:710)-s;if(m.length===1&&!m[0].video)r=[dr(m[0],380+e,s,640,880-s)];else if(m.length===1)r=[dr(m[0],650+e,s,900,x)];else{const g=m.reduce((E,b)=>E+b.w/b.h,0),h=Math.round(Math.min(x,(1160-40*(m.length-1))/g)),M=m.map(E=>Math.round(E.w/E.h*h)),S=M.reduce((E,b)=>E+b,0)+40*(m.length-1);let y=Math.round(650+e-S/2);r=M.map(E=>{const b={x:y,y:s,w:E,h};return y+=E+40,b})}o=m.map(v=>v.video?m1:v.src)}if(n.kind==="imgopt"&&n.photos.length){const m=n.photos.length,x=m<=3?m:m===4?2:3,v=Math.ceil(m/x),g=1200/x,h=(890-s+40)/v;r=n.photos.map((M,S)=>dr(M,60+e+g*(S%x+.5),Math.round(s+Math.floor(S/x)*h),g-80,Math.min(520,h-40))),o=n.photos.map(M=>M.src)}const c=Math.max(1,n.options.length),l=1160/c,d=n.kind==="img"&&n.photos.length===1&&!n.photos[0].video,u=d?ja(n.answer,540,330,104):n.kind==="img"?ja(n.answer,1160,104,150):ja(n.answer,1160,150,250),f=d?Math.max(s+70,s+Math.round(r[0].h/2)-40):0;return{side:d,sideTop:f,dx:e,recallFs:t,frame:{rects:r,srcs:o},ans:u,ansBase:n.kind==="img"?104:150,cx:m=>70+e+l*(m+.5),optW:Math.min(270,Math.round(l-20)),flower:Math.min(1,l/290),optFs:Math.min(32,...n.options.map(m=>Mc(m.text,Math.min(270,Math.round(l-20)),32,3,20,.56))),noteTop:n.kind==="text"?730:n.kind==="mc"?900:992}}function v1(n,e){n.fromTo(e(".s4-recall"),{opacity:0,y:-10},{opacity:1,y:0,duration:.5},.1)}function M1(n,e){n.fromTo(e(".s4-th, .s4-ta"),{opacity:0,x:24},{opacity:1,x:0,duration:.45,stagger:.07},.3).fromTo(e(".s4-ta .txt, .s4-ta .mk"),{opacity:0},{opacity:0,duration:.01},.3)}function y1(n,e,t){n.to(e(".s4-ta .dots"),{opacity:0,duration:.3,stagger:.06},t).fromTo(e(".s4-ta .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.07},t)}function b1(n,e,t,i=.2){n.fromTo(e(".s4-ta .mk"),{opacity:0,scale:0,rotation:-40},{opacity:1,scale:1,rotation:0,duration:.4,stagger:i,ease:"back.out(2.4)"},t)}const gh=n=>n.replace(/\s/g,"").length;function w1(n,e,t,i,s,r=!1){const{R:o,k:c}=s,l=gh(t.answer);if(t.kind==="text")return n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},o-.4).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},o).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},o+.1).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1.2},o+.6).fromTo(e(".s4-fl"),{scale:0,rotation:-60},{scale:1,rotation:0,svgOrigin:"0 0",duration:.8,ease:"back.out(2)"},o+l*c+.3),{show:o+.9,mark:o+l*c+1.2};if(t.kind==="mc"){const u=t.correct;return t.options.forEach((f,p)=>{p===u?n.fromTo(e(`.s4-mf[data-i="${p}"]`),{scale:1},{scale:1.25,svgOrigin:"0 0",duration:.9,ease:"back.out(2)"},o+.9).fromTo(e(`.s4-mf[data-i="${p}"] .pt`),{fill:"#c9b6ff"},{fill:"#ffd986",duration:.9},o+.9).fromTo(e(`.s4-halo[data-i="${p}"]`),{opacity:0,attr:{r:36}},{opacity:1,attr:{r:124},duration:.9,ease:"power2.out"},o+.9).fromTo(e(`.s4-opt[data-i="${p}"]`),{color:"#f4fff9"},{color:"#ffe2a0",duration:.6},o+1):u>=0&&n.to(e(`.s4-mf[data-i="${p}"]`),{scale:.62,rotation:p%2?-16:16,svgOrigin:"0 0",duration:1,ease:"power2.inOut"},o+.2+p*.1).to(e(`.s4-mf[data-i="${p}"] .pt`),{fill:"#5d5a7a",duration:1},o+.2+p*.1).to(e(`.s4-opt[data-i="${p}"]`),{opacity:.45,duration:.8},o+.3+p*.1)}),n.fromTo(e(".s4-gl"),{strokeDashoffset:1400},{strokeDashoffset:0,duration:1.3,ease:"power1.in"},o),{show:o+.9,mark:o+2.3}}if(t.kind==="img"){const u=s.lt??o+1.1,f=i.bloom.map((m,x)=>x),p=m=>Object.fromEntries(f.map(x=>[x,m]));return r&&f.length&&n.fromTo(i.grow,p(0),{...p(1),duration:.6,ease:"power2.out"},o).fromTo(i.reveal,p(0),{...p(1),duration:.6,ease:"power2.inOut"},o+.2),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o),f.length&&n.fromTo(i.bloom,p(0),{...p(1),duration:1.4,ease:"power1.out"},o+.6),n.fromTo(e(".s4-lab"),{opacity:0},{opacity:1,duration:.5},u-.3).fromTo(e(".s4-vine-light"),{strokeDashoffset:1e3},{strokeDashoffset:0,duration:l*c+.5,ease:"none"},u-.1).fromTo(e(".s4-ans .l"),{opacity:0,scale:.25,y:34},{opacity:1,scale:1,y:0,duration:.5,stagger:c,ease:"back.out(2)"},u).fromTo(e(".s4-glow"),{opacity:0},{opacity:1,duration:1},u+.3),{show:u+.5,mark:u+1.9}}const d=t.correct;return t.photos.forEach((u,f)=>{f===d?n.fromTo(i.bloom,{[f]:0},{[f]:1,duration:1.4,ease:"power1.out"},o+.8):d>=0&&n.fromTo(i.reveal,{[f]:1},{[f]:0,duration:1.1,ease:"power2.in"},o+.2+f*.12)}),n.fromTo(i,{pulse:0},{pulse:1.15,duration:1.3,ease:"power1.inOut"},o+.5).fromTo(e(".s4-capt"),{opacity:0,y:10},{opacity:1,y:0,duration:.6},o+1.8),{show:o+1.4,mark:o+2.8}}const Sd=(n,e,t,i)=>Array.from({length:n},(s,r)=>a.jsx("g",{transform:`rotate(${r*360/n})`,children:a.jsx("ellipse",{className:"pt",cx:"0",cy:i,rx:e,ry:t})},r));function Ga(n){const e=n.toUpperCase().split(/\s+/).filter(Boolean);return e.length<=1?(e[0]??"").split("").map((t,i)=>a.jsx("span",{className:"l",children:t},i)):e.map((t,i)=>a.jsx("span",{className:"wd",children:t.split("").map((s,r)=>a.jsx("span",{className:"l",children:s},r))},i))}function S1({d:n,ly:e,fs:t,rows:i,phase:s="all",judged:r=!0,colLay:o,count:c,shown:l=!0,n:d=null,rootRef:u,cls:f="",video:p}){const{dx:m}=e,x=b=>b+m,v=[{x:x(40),y:80,w:1220,h:900},...i?[{x:1270,y:90,w:620,h:860}]:[]],g=e.recallFs!==40?{fontSize:e.recallFs,left:x(70)}:m?{left:x(70)}:void 0,h=b=>({left:x(70),width:1160,top:b,...e.ans.fs!==e.ansBase?{fontSize:e.ans.fs}:{}}),M=n.answer.trim().includes(" ")?" wrap":"",S=n.correct,y=n.kind==="img"?n.photos.findIndex(b=>b.video):-1,E=y>=0?e.frame.rects[y]:null;return a.jsxs(xn,{rects:v,n:d,rootRef:u,cls:`s3 s4 st-${x1[n.kind]}${f}`,children:[a.jsxs("div",{className:"s3-head",children:[a.jsx("b",{children:n.title}),a.jsxs("span",{children:["разбор · вопрос ",n.qn," / ",n.qcount]})]}),e.frame.rects.length>0&&a.jsx(ou,{rects:e.frame.rects,srcs:e.frame.srcs,fs:t}),n.kind==="text"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:g,children:n.question}),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:x(120),top:330,width:1060,height:340}}),a.jsx("div",{className:"s4-lab",style:{left:x(70),width:1160,top:300},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans${M}`,style:h(350),children:Ga(n.answer)}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-vine",d:`M ${x(250)} 650 C ${x(380)} 690 ${x(520)} 620 ${x(650)} 660 S ${x(920)} 690 ${x(1020)} 640`}),a.jsx("path",{className:"s4-vine-light",d:`M ${x(250)} 650 C ${x(380)} 690 ${x(520)} 620 ${x(650)} 660 S ${x(920)} 690 ${x(1020)} 640`}),a.jsx("g",{transform:`translate(${x(1100)} 636)`,children:a.jsxs("g",{className:"s4-fl",children:[Sd(8,13,26,-30),a.jsx("circle",{r:"12",className:"ct"})]})})]})]})]}),n.kind==="mc"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:g,children:n.question}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-ground",d:`M ${x(70)} 700 C ${x(400)} 690 ${x(800)} 712 ${x(1230)} 696`}),l&&S>=0&&a.jsx("path",{className:"s4-gl",d:`M ${x(70)} 700 C ${x(300)} 692 ${e.cx(S)-200} 706 ${e.cx(S)} 700`}),n.options.map((b,N)=>a.jsxs("g",{transform:`translate(${e.cx(N)} 520)${e.flower<1?` scale(${e.flower.toFixed(3)})`:""}`,children:[a.jsx("path",{className:"s4-stem",d:"M 0 60 C -10 110 10 150 0 180"}),a.jsx("circle",{className:"s4-halo","data-i":N,r:"124"}),a.jsxs("g",{className:"s4-mf","data-i":N,children:[Sd(8,22,44,-52),a.jsx("circle",{r:"34",className:"ct"})]})]},b.key))]}),n.options.map((b,N)=>a.jsxs("div",{className:"s4-opt","data-i":N,style:{left:e.cx(N)-e.optW/2,top:730,...e.optW!==270?{width:e.optW}:{},...e.optFs!==32?{fontSize:e.optFs}:{}},children:[a.jsx("b",{children:b.key}),a.jsx("span",{children:b.text})]},b.key)),n.options.map((b,N)=>a.jsx("b",{className:"s4-key",style:{left:e.cx(N)-24,top:496},children:b.key},b.key))]}),n.kind==="img"&&e.side&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:g,children:n.question}),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:x(700),top:e.sideTop-90,width:620,height:330}}),a.jsx("div",{className:"s4-lab",style:{left:x(740),width:540,top:e.sideTop-48},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans sm${M}`,style:{left:x(740),width:540,top:e.sideTop,fontSize:e.ans.fs},children:Ga(n.answer)})]})]}),n.kind==="img"&&!e.side&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:g,children:n.question}),l&&n.captions&&e.frame.rects.map((b,N)=>n.captions[N]&&a.jsx("div",{className:"s4-rcap",style:{left:b.x-20,top:b.y+b.h+26,width:b.w+40},children:n.captions[N].first?a.jsxs(a.Fragment,{children:[n.captions[N].plain,a.jsx("b",{children:n.captions[N].hot})]}):a.jsxs(a.Fragment,{children:[a.jsx("b",{children:n.captions[N].hot}),n.captions[N].plain]})},"rc"+N)),l&&a.jsxs(a.Fragment,{children:[a.jsx("i",{className:"s4-glow",style:{left:x(120),top:760,width:1060,height:240}}),a.jsx("div",{className:"s4-lab",style:{left:x(70),width:1160,top:744},children:"Правильный ответ"}),a.jsx("div",{className:`s4-ans sm${M}`,style:h(780),children:Ga(n.answer)}),a.jsxs("svg",{className:"s4-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"s4-vine",d:`M ${x(330)} 944 C ${x(440)} 970 ${x(520)} 920 ${x(650)} 950 S ${x(860)} 972 ${x(970)} 936`}),a.jsx("path",{className:"s4-vine-light",d:`M ${x(330)} 944 C ${x(440)} 970 ${x(520)} 920 ${x(650)} 950 S ${x(860)} 972 ${x(970)} 936`})]})]})]}),n.kind==="imgopt"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"s4-recall",style:g,children:n.question}),e.frame.rects.map((b,N)=>a.jsx("b",{className:"s4-pk",style:{left:b.x-6,top:b.y-6},children:n.keys[N]},N)),l&&S>=0&&a.jsxs("div",{className:"s4-capt",style:m?{left:x(70)}:void 0,children:["Ответ: ",a.jsx("b",{children:n.keys[S]}),n.caption?` — ${n.caption}`:""]})]}),i&&a.jsx(p1,{rows:i,phase:s,judged:r,lay:o,count:c}),E&&p&&a.jsx("div",{className:"s4-vid",style:{left:E.x,top:E.y,width:E.w,height:E.h},children:p}),r&&l&&n.note&&a.jsx("div",{className:"s4-note",style:{left:x(70),top:e.noteTop},children:n.note})]})}const Ha=60,E1=290,T1=960,Va=226,A1=(n,e)=>{var t;return((t=n.correct_pairs.find(i=>i.startsWith(e)))==null?void 0:t.slice(e.length))??""},yc=n=>n.items.map((e,t)=>n.right.indexOf(A1(n,String(t+1))));function R1(n,e,t){const i=t>4?26:n.length>60?25:n.length>40?27:30,s=Math.ceil(n.length*.5*i/Math.max(80,e-(t>4?86:100)));return Math.max(t>4?100:120,Math.round(s*i*1.14+26))}function C1(n,e={}){const t=!!e.long,i=e.lift??0,s=n.items.length,r=n.items.map(y=>y.kind==="img"?y.w/y.h:0),o=n.items.filter(y=>y.kind==="txt").length,c=s>4?250:E1,l=r.reduce((y,E)=>y+E,0),d=Math.round(Math.min((s>4?300:380)-i,l?(1800-Ha*(s-1)-c*o)/l:380)),u=n.items.map((y,E)=>y.kind==="img"?Math.round(r[E]*d):c),f=u.reduce((y,E)=>y+E,0)+Ha*(s-1);let p=T1-f/2;const m=u.map(y=>{const E={x:p,y:Va,w:y,h:d};return p+=y+Ha,E}),x=s>4?250:t?400:330,v=m.map(y=>{const E=Math.max(x,Math.min(470,Math.round(y.w*.97)));return{x:y.x+y.w/2-E/2,y:Va+d+56,w:E,h:0}}),g=n.right.length,h=1450,M=h/Math.max(1,g),S=n.right.map((y,E)=>({cx:400+M*(E+.5)+(E%2?14:-14),y:(s>4?E%2?790:640:E%2?936:t?796:806)-i}));if(e.stripTop!=null){const y=yc(n),E=T=>{const I=y.indexOf(T);return I>=0?v[I].w:x},b=Math.max(...S.map((T,I)=>T.y+R1(n.right_labels[I]??"",E(I),s))),N=Math.max(0,b-(e.stripTop-52)),w=Va+d+40;S.forEach(T=>{T.y=Math.max(w,T.y-N)})}return{img:m,fin:v,bank:S,h:d,lift:i,minW:x}}const Ed=n=>n.length>60?" xl":n.length>40?" lg":"";function N1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function P1(n,e){n.fromTo(e(".mt-img"),{opacity:0,scale:.92},{opacity:1,scale:1,duration:.6,stagger:.1,ease:"power2.out"},.3).fromTo(e(".mtC-bud"),{scale:0},{scale:1,duration:.4,stagger:.1,ease:"back.out(2)",transformOrigin:"50% 50%"},.8).fromTo(e(".mt-lab"),{opacity:0,y:40,rotation:-6},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.4)"},.9)}function L1(n,e,t,i,s){const r=yc(t);t.items.forEach((o,c)=>{const l=s.t0+c*s.step,d=r[c]>=0?e(`.mt-lab[data-k="${r[c]}"]`)[0]:void 0,u=i.bank[r[c]],f=i.fin[c];n.fromTo(e(`.mtC-img[data-k="${c}"]`),{"--hl":0},{"--hl":1,duration:.3,yoyo:!0,repeat:1},l).fromTo(e(`.mtC-stalk[data-k="${c}"]`),{strokeDashoffset:400},{strokeDashoffset:0,duration:.55,ease:"power2.out"},l+.1).fromTo(e(`.mtC-leaf[data-k="${c}"]`),{opacity:0},{opacity:1,duration:.3,stagger:.12},l+.35),d&&u&&n.fromTo(d,{x:0,y:0,rotation:r[c]%2?3:-3},{keyframes:[{y:-60,rotation:0,duration:.3,ease:"power2.out"},{x:f.x+f.w/2-u.cx,y:f.y-u.y,duration:.6,ease:"power2.inOut"}]},l+.35),n.fromTo(e(`.mt-num[data-k="${c}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.45,ease:"back.out(2.2)"},l+1)}),n.fromTo(e(".mt-pairs > *"),{opacity:0,y:10},{opacity:1,y:0,duration:.35,stagger:.08},s.pairsAt)}function I1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:r,strip:o,cls:c=""}){const l=yc(n),d=n.items.length,u=e.lift,f=[...e.img,{x:300,y:(d>4?620:780)-u,w:1500,h:280},{x:360,y:40,w:1200,h:90}];return a.jsxs(xn,{rects:f,n:s,rootRef:r,cls:`s3 mt mtC st-${t?"reveal":"question"}${i?" done":""} n${d}${c}`,children:[Qo(n.title,n.qn,n.qcount),a.jsx("div",{className:"s3-q mt-q",children:n.text.split(" ").map((p,m)=>a.jsxs("span",{className:"w",children:[p," "]},m))}),a.jsxs("svg",{className:"mtC-svg",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("ellipse",{className:"mtC-meadow",cx:"1040",cy:(d>4?740:900)-u,rx:"900",ry:"170"}),t&&n.items.map((p,m)=>{const x=e.img[m],v=e.fin[m],g=x.x+x.w/2,h=x.y+x.h+4,M=v.y+2;return a.jsxs("g",{children:[a.jsx("path",{className:"mtC-stalk","data-k":m,d:`M ${g} ${h} C ${g-10} ${h+18} ${g+10} ${M-18} ${g} ${M}`}),a.jsxs("g",{transform:`translate(${g} ${(h+M)/2})`,children:[a.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 0 C 16 -14 34 -12 40 -4 C 28 4 12 6 0 0 Z"}),a.jsx("path",{className:"mtC-leaf","data-k":m,d:"M 0 4 C -16 -8 -34 -6 -40 2 C -28 10 -12 12 0 4 Z"})]})]},m)})]}),e.img.map((p,m)=>{const x=n.items[m];return a.jsxs("div",{className:`mt-img mtC-img${x.kind==="txt"?" txtcard":""}`,"data-k":m,style:{left:p.x,top:p.y,width:p.w,height:p.h},children:[x.kind==="img"?a.jsx("img",{src:x.src,alt:""}):a.jsx("span",{className:`mtC-itxt${Ed(x.text)}`,children:x.text}),a.jsx("b",{className:"mt-imgno",children:m+1}),!t&&a.jsx("i",{className:"mtC-bud",style:{left:p.w/2-14}})]},m)}),n.right.map((p,m)=>{const x=l.indexOf(m),v=x>=0?e.fin[x].w:e.minW,g=i&&x>=0?e.fin[x]:{x:e.bank[m].cx-v/2,y:e.bank[m].y};return a.jsxs("div",{className:`mt-lab mtC-lab${Ed(n.right_labels[m]??"")}`,"data-k":m,style:{left:g.x,top:g.y,width:v},children:[a.jsx("svg",{className:"mt-labbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:"M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z"})}),a.jsx("span",{className:"key",children:p}),a.jsx("span",{className:"txt",children:n.right_labels[m]??""}),t&&x>=0&&a.jsx("b",{className:"mt-num","data-k":x,children:x+1})]},p)}),o&&a.jsx(mh,{...o}),t&&a.jsx("div",{className:"mt-pairs",style:u?{top:884-u}:void 0,children:n.items.map((p,m)=>a.jsxs("span",{children:[a.jsx("b",{children:m+1})," — ",a.jsx("b",{children:n.right[l[m]]??"—"})]},m))}),a.jsx(ec,{n:s,total:n.timer})]})}const D1="M 0 50 C 2 12 28 1 60 2 C 82 3 94 22 100 50 C 94 78 82 97 60 98 C 28 99 2 88 0 50 Z";function F1(n,e={}){const t=n.choices.length,i=!!e.long,s=858-(e.lift??0),r=t>=6?244:t===5?292:n.media?300:360,o=t>=6?112:t===5?140:i?196:150,c=n.media?470:380,l=1880,d=Array.from({length:t},(p,m)=>c+r/2+(t===1?0:m*(l-c-r)/(t-1))),u=d.map(p=>({x:p,y:s-130-o/2})),f=n.choices.map((p,m)=>({x:d[m],y:350+m%2*(i?130:60)}));return{n:t,cw:r,ch:o,slot:u,home:f,xs:d,VY:s}}const U1=n=>n.length>50?" xl":n.length>28?" lg":"",O1=(n,e)=>n.correct_order.indexOf(e);function B1(n,e){n.fromTo(e(".s3-q .w"),{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.04},.1)}function k1(n,e){n.fromTo(e(".orA-vine"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:1.4,ease:"power2.inOut"},.1).fromTo(e(".orA-bud"),{scale:0},{scale:1,svgOrigin:"0 0",duration:.4,stagger:.2,ease:"back.out(2)"},.5).fromTo(e(".or-place"),{opacity:0},{opacity:1,duration:.4,stagger:.15},.6).fromTo(e(".or-card"),{opacity:0,y:-30,rotation:-4},{opacity:1,y:0,rotation:0,duration:.6,stagger:.1,ease:"back.out(1.5)"},.8)}function z1(n,e,t,i,s){const r=t.choices.map(c=>c.key),o=s.step;t.correct_order.split("").forEach((c,l)=>{const d=r.indexOf(c),u=d>=0?e(`.or-card[data-i="${d}"]`)[0]:void 0,f=i.home[d],p=i.slot[l],m=s.t0+l*o;u&&f&&p&&n.fromTo(u,{x:0,y:0,rotation:d%2?3:-3},{keyframes:[{x:(p.x-f.x)*.5,y:(p.y-f.y)*.5-50,rotation:p.x>f.x?7:-7,duration:o*.5,ease:"sine.inOut"},{x:p.x-f.x,y:p.y-f.y,rotation:0,duration:o*.45,ease:"power2.out"}]},m),n.fromTo(e(`.orA-stem[data-j="${l}"]`),{strokeDashoffset:120},{strokeDashoffset:0,duration:.3},m+o*.75).fromTo(e(`.orA-fl[data-j="${l}"]`),{scale:0},{scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2.2)"},m+o*.8).to(e(`.orA-bud[data-j="${l}"]`),{scale:0,svgOrigin:"0 0",duration:.2},m+o*.75).fromTo(e(`.or-pos[data-i="${d}"]`),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.4,ease:"back.out(2.2)"},m+o*.9)}),n.fromTo(e(".orA-light"),{strokeDashoffset:2400},{strokeDashoffset:0,duration:.4+i.n*o,ease:"none"},s.t0)}function j1({S:n,Ly:e,rev:t,done:i,n:s,rootRef:r,strip:o,media:c,cls:l=""}){const d=e.VY,u=x=>O1(n,x),f=[...e.home,...e.slot].map(x=>({x:x.x-e.cw/2,y:x.y-e.ch/2,w:e.cw,h:e.ch})).concat([{x:360,y:40,w:1200,h:90}]),p=[{x:360,y:d},...e.xs.map((x,v)=>({x,y:d+(v%2?12:-12)})),{x:1850,y:d-6}],m=p.reduce((x,v,g)=>g===0?`M ${v.x} ${v.y}`:`${x} C ${(p[g-1].x+v.x)/2} ${p[g-1].y} ${(p[g-1].x+v.x)/2} ${v.y} ${v.x} ${v.y}`,"");return a.jsxs(xn,{rects:f,n:s,rootRef:r,cls:`s3 or orA st-${t?"reveal":"question"}${i?" done":""} n${e.n}${l}`,children:[Qo(n.title,n.qn,n.qcount),a.jsx("div",{className:"s3-q or-q",style:n.media?{left:470,right:240}:void 0,children:n.text.split(" ").map((x,v)=>a.jsxs("span",{className:"w",children:[x," "]},v))}),n.media&&a.jsx("figure",{className:"or-media",children:a.jsx("img",{src:c??n.media,alt:""})}),a.jsxs("svg",{className:"orA-back",viewBox:"0 0 1920 1080","aria-hidden":!0,children:[a.jsx("path",{className:"orA-vine",d:m}),a.jsx("path",{className:"orA-light",d:m}),a.jsxs("g",{className:"orA-seed",transform:`translate(360 ${d})`,children:[a.jsx("ellipse",{rx:"26",ry:"17"}),a.jsx("path",{d:"M -6 -14 C -2 -30 8 -34 16 -32"})]}),a.jsx("g",{transform:`translate(1850 ${d-6})`,children:a.jsxs("g",{className:"orA-flower",children:[Array.from({length:8},(x,v)=>a.jsx("g",{transform:`rotate(${v*45})`,children:a.jsx("ellipse",{cx:"0",cy:"-26",rx:"12",ry:"26"})},v)),a.jsx("circle",{r:"11"})]})}),e.slot.map((x,v)=>a.jsxs("g",{transform:`translate(${x.x} ${p[v+1].y})`,children:[a.jsx("path",{className:"orA-stem","data-j":v,d:`M 0 0 L 0 ${x.y+e.ch/2-p[v+1].y}`}),a.jsx("ellipse",{className:"orA-bud","data-j":v,rx:"18",ry:"22",cy:"-6"}),a.jsxs("g",{className:"orA-fl","data-j":v,style:i?{transform:"scale(1)"}:void 0,children:[Array.from({length:7},(g,h)=>a.jsx("g",{transform:`rotate(${h*51.4})`,children:a.jsx("ellipse",{cx:"0",cy:"-22",rx:"11",ry:"22"})},h)),a.jsx("circle",{r:"9"})]})]},v))]}),e.slot.map((x,v)=>a.jsx("b",{className:"or-place",style:{left:x.x,top:d+38},children:v+1},v)),n.choices.map((x,v)=>{const g=i&&u(x.key)>=0?e.slot[u(x.key)]:e.home[v];return a.jsxs("div",{className:`or-card orA-card${U1(x.text)}${t?" placed":""}`,"data-i":v,style:{left:g.x-e.cw/2,top:g.y-e.ch/2,width:e.cw,height:e.ch},children:[a.jsx("svg",{className:"or-cardbg",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":!0,children:a.jsx("path",{d:D1})}),a.jsx("span",{className:"key",children:x.key}),a.jsx("span",{className:"txt",children:x.text}),t&&u(x.key)>=0&&a.jsx("em",{className:"or-pos","data-i":v,children:u(x.key)+1})]},x.key)}),o&&a.jsx(mh,{top:968,...o}),a.jsx(ec,{n:s,total:n.timer})]})}function G1(n,e,t){const i=n.answer;return i.mode==="match"?"match":i.mode==="order"?"order":i.mode==="choice"?t.qImgs>0&&t.qImgs===i.choices.length?"imgopt":"mc":e==="rebus"||t.revealImgs>0||t.video?"img":"text"}function H1(n,e){const t=n.answer,i=e.trim();if(t.mode==="choice"){const s=t.choices.find(r=>Rf(i,r.key));return s&&s.text.trim()?`${s.key} · ${s.text.trim()}`:i}return t.mode==="match"?i.split(/[,;]\s*/).map(s=>s.trim()).filter(Boolean).join(" "):i}function V1(n,e,t,i,s){const r=`q-${n.id}`,o=i.filter(u=>u.question_ref===r),c=[...e,...t.filter(u=>!e.some(f=>f.id===u.id)&&o.some(f=>f.team_id===u.id))];let l=0;return{rows:c.map(u=>{var m;const f=o.find(x=>x.team_id===u.id),p=((m=f==null?void 0:f.answer_text)==null?void 0:m.trim())||"";return p&&l++,{key:u.id,name:`${u.icon?`${u.icon} `:""}${u.name}`,color:Vi(An(u.color??"")),text:p?H1(n,p):null,ok:s&&f&&p?f.is_correct??li(n.answer,f.answer_text):null,stake:(f==null?void 0:f.stake)??null}}),answered:l}}function W1(n,e,t){return n<=1?t:Math.max(.05,Math.min(t,(e-.3-1.45)/(n-1)))}function $1(n,e,t){return Math.max(.35,Math.min(t,(e-.3-.4)/Math.max(.9,n-.1)))}const Td=(n,e=.7)=>Math.min(.14,e/Math.max(1,n-1));function X1(n,e){const[t,i]=F.useState(n?"open":"covered"),[s,r]=F.useState(0);F.useEffect(()=>{n?t==="covered"&&i("anim"):t!=="covered"&&(i("covered"),r(c=>c+1))},[n]);const o=F.useCallback(()=>i(c=>c==="anim"?"open":c),[]);return{stage:t,epoch:s,judged:e&&t==="open",done:o}}const bc=n=>n==="covered"?"dots":n;function wc(n,e,t,i,s,r){const o=F.useRef(null),c=F.useMemo(()=>ot.utils.selector(o),[]),l=F.useRef(n==="open"),d=F.useRef(!1);return F.useLayoutEffect(()=>{const u=ot.timeline();return i(u,c),l.current&&u.progress(1),()=>{u.kill()}},[]),F.useLayoutEffect(()=>{if(n==="covered"||d.current)return;d.current=!0;const u=ot.timeline({onComplete:t});if(s(u,c),n==="open"){u.progress(1);return}return()=>{u.progress()<1&&(d.current=!1,u.kill())}},[n]),F.useLayoutEffect(()=>{if(!e)return;const u=ot.timeline();return r(u,c),()=>{u.kill()}},[e]),o}const _h=(n,e,t)=>n.to(e(".s4-sl .dots"),{opacity:0,duration:.3,stagger:.04},t).fromTo(e(".s4-sl .txt"),{opacity:0,y:8},{opacity:1,y:0,duration:.4,stagger:.05},t),vh=(n,e)=>{const t=e(".s4-sl .mk").length;return n.fromTo(e(".s4-sl .mk"),{opacity:0,scale:0},{opacity:1,scale:1,duration:.35,stagger:Math.min(.1,2/Math.max(1,t)),ease:"back.out(2.4)"},0)},Mh=(n,e)=>n.fromTo(e(".s4-sl, .s4-scnt"),{opacity:0,y:14},{opacity:1,y:0,duration:.4,stagger:.05},.6);function q1({inp:n,rows:e,answered:t,revealed:i,checked:s,revealMs:r,video:o}){const{stage:c,epoch:l,judged:d,done:u}=X1(i,s),f=n.kind==="match"?n.allImgs.slice(0,n.left.length):n.kind==="order"?n.allImgs.slice(0,1):n.kind==="imgopt"?n.allImgs:c==="covered"?n.qImgs:n.aImgs,p=F.useMemo(()=>[...new Set([...n.allImgs,...n.qImgs,...n.aImgs])],[n]),m=op(p),x=m?f.map(E=>m[p.indexOf(E)]??{w:1200,h:900}):null,v=x?JSON.stringify(f.map((E,b)=>[E,x[b].w,x[b].h])):"",g=F.useMemo(()=>v?JSON.parse(v).map(([E,b,N])=>({src:E,w:b,h:N})):[],[v]),h=e&&e.length?e:null,M=h?`Ответили: ${t} из ${h.length}`:void 0,S=(r+600)/1e3;if(!x)return a.jsx("div",{className:"s1 fo-wait"});const y={stage:c,judged:d,done:u,rows:h,count:M,doneS:S};return n.kind==="match"?a.jsx(K1,{inp:n,photos:g,...y},l):n.kind==="order"?a.jsx(Z1,{inp:n,photos:g,...y},l):a.jsxs(a.Fragment,{children:[a.jsx(Y1,{inp:n,photos:g,video:o,...y},l),o&&n.kind!=="img"&&a.jsx("div",{className:"s4-vid corner",children:o})]})}function Y1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,video:c}){const l=t!=="covered",d=F.useRef(n.kind==="img"&&t==="covered"&&e.length===0),u=n.kind,f=F.useMemo(()=>{var S;const M=u==="img"&&l&&c?[{src:"",w:16,h:9,video:!0},...e].slice(0,4):e;return{kind:u,title:n.title,qn:n.qn,qcount:n.qcount,question:n.question,answer:n.answer,options:n.options,correct:u==="imgopt"||u==="mc"?n.options.findIndex(y=>y.key===n.correctKey):-1,photos:u==="img"||u==="imgopt"?M:[],keys:n.options.map(y=>y.key),caption:((S=n.options.find(y=>y.key===n.correctKey))==null?void 0:S.text.trim())??"",note:n.note,captions:n.captions}},[n,e,l,u,!!c]),p=!!r,m=F.useMemo(()=>_1(f,p?0:310),[f,p]),x=F.useMemo(()=>{const M=m.frame.rects.length;return{grow:Array(M).fill(1),reveal:Array(M).fill(1),bloom:Array(M).fill(0),pulse:0}},[m]),v=F.useMemo(()=>f1((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),g=gh(f.answer),h=wc(t,i,s,(M,S)=>{v1(M,S),M1(M,S)},(M,S)=>{const y=u==="text"?{R:.4,k:Td(g)}:u==="img"?{R:0,k:Td(g),lt:.35}:{R:.2,k:.14},{show:E}=w1(M,S,f,x,y,d.current);y1(M,S,E)},(M,S)=>{b1(M,S,0,Math.min(.2,2.4/Math.max(1,(r==null?void 0:r.length)??1))),M.fromTo(S(".s4-note"),{opacity:0,y:10},{opacity:1,y:0,duration:.5},.2)});return a.jsx(S1,{d:f,ly:m,fs:x,rows:r,phase:bc(t),judged:i,colLay:v,count:o,shown:l,rootRef:h,cls:r?" fg":" fg paper",video:c})}function K1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,doneS:c}){const l=F.useMemo(()=>({title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,items:n.left.map((M,S)=>e[S]?{kind:"img",src:e[S].src,w:e[S].w,h:e[S].h}:{kind:"txt",text:n.hasAudio?`Трек ${M}`:M}),right:n.right,right_labels:n.right.map((M,S)=>n.rightLabels[S]??""),correct_pairs:n.pairs}),[n,e]),d=F.useMemo(()=>dh((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),u=958-d.lift,f=l.right_labels.some(M=>M.length>60),p=!!r,m=F.useMemo(()=>C1(l,{long:f,lift:d.lift,stripTop:p?u:void 0}),[l,f,d,p,u]),x=l.items.length,v=W1(x,c,x>4?.95:1.25),g=.3+(x-1)*v+1,h=wc(t,i,s,(M,S)=>{N1(M,S),P1(M,S),Mh(M,S)},(M,S)=>{L1(M,S,l,m,{t0:.3,step:v,pairsAt:g}),_h(M,S,g+.4)},(M,S)=>{vh(M,S)});return a.jsx(I1,{S:l,Ly:m,rev:t!=="covered",done:!1,n:null,rootRef:h,cls:" fg",strip:r?{rows:r,top:u,phase:bc(t),judged:i,lay:d,count:o}:null})}function Z1({inp:n,photos:e,stage:t,judged:i,done:s,rows:r,count:o,doneS:c}){const l=F.useMemo(()=>{var x;return{title:n.title,qn:n.qn,qcount:n.qcount,text:n.question,timer:0,choices:n.options,correct_order:n.correctOrder,media:((x=e[0])==null?void 0:x.src)??null}},[n,e]),d=F.useMemo(()=>dh((r==null?void 0:r.length)??0),[r==null?void 0:r.length]),u=l.choices.some(x=>x.text.length>50),f=F.useMemo(()=>F1(l,{long:u,lift:d.lift}),[l,u,d]),p=$1(f.n,c,f.n>5?.85:1),m=wc(t,i,s,(x,v)=>{B1(x,v),k1(x,v),Mh(x,v)},(x,v)=>{z1(x,v,l,f,{t0:.3,step:p}),_h(x,v,.3+f.n*p+.2)},(x,v)=>{vh(x,v)});return a.jsx(j1,{S:l,Ly:f,rev:t!=="covered",done:!1,n:null,rootRef:m,cls:" fg",strip:r?{rows:r,top:968-d.lift,phase:bc(t),judged:i,lay:d,count:o}:null})}function J1(n,e){const t=(r,o)=>{const c=(r??"").trim();if(!c)return null;const l=o?Math.max(0,c.length-3):3;return o?{plain:c.slice(0,l),hot:c.slice(l),first:o}:{plain:c.slice(l),hot:c.slice(0,l),first:o}},i=t(n,!0),s=t(e,!1);return i||s?[i??{plain:"",hot:"",first:!0},s??{plain:"",hot:"",first:!1}]:void 0}const Ad=n=>!/\.(mp3|mp4|webm|wav|m4a|ogg)$/i.test(n),Q1=n=>/\.(mp3|wav|m4a|ogg)$/i.test(n);function eb({round:n,q:e,step:t,answers:i,teams:s,allTeams:r,revealed:o,checked:c,paper:l,revealMs:d,answerText:u,effects:f,video:p,actions:m}){const x=F.useMemo(()=>{var B;const E=e.media.question??[],b=e.media.answer??[],N=E.filter(Ad),w=b.filter(Ad),T=w.length?w:N,I=!!e.media.hidden&&E.some(z=>/\.(mp4|webm)$/i.test(z)),R=G1(e,n.mechanic,{qImgs:N.length,revealImgs:T.length,video:I}),P=e.answer,O=P.mode==="choice"||P.mode==="order"?P.choices.map(z=>({key:z.key,text:z.text})):[];return{kind:R,title:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qn:t+1,qcount:n.questions.length,question:e.question_text.trim(),answer:u,options:O,correctKey:P.mode==="choice"?P.correct_choice:"",correctOrder:P.mode==="order"?P.correct_order:"",left:P.mode==="match"?P.left:[],right:P.mode==="match"?P.right:[],rightLabels:P.mode==="match"?P.right_labels??[]:[],pairs:P.mode==="match"?P.correct_pairs:[],qImgs:e.media.hidden?[]:N.map(st),aImgs:T.map(st),allImgs:(R==="imgopt"||!e.media.hidden?N:[]).map(st),hasAudio:E.some(Q1),note:((B=e.answer_note)==null?void 0:B.trim())??"",captions:n.mechanic==="rebus"?J1(e.service.word1,e.service.word2):void 0}},[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),e.answer_note,u,n.mechanic,n.title_lines.join("|"),n.questions.length,t]),{rows:v,answered:g}=V1(e,s,r,i,c),h=F.useMemo(()=>nu(e,st,u),[e.id,e.question_text,JSON.stringify(e.media),JSON.stringify(e.answer),u]),[M,S]=F.useState(!0);F.useEffect(()=>{if(!o){S(!0);return}const E=setTimeout(()=>S(!1),1e3);return()=>clearTimeout(E)},[o,e.id]),F.useEffect(()=>{o&&ap.set({hidden:!1})},[o]);const y=(o?M:!0)&&a.jsx("div",{className:`fo-x ${o?"fo-xout":""}`,children:a.jsx(iu,{q:h,roundName:n.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Вопрос ${t+1} из ${n.questions.length}`,startedAt:null,seconds:n.timer_seconds,reveal:!1,calm:!0,instant:!0,noTimer:!0})});return o?a.jsxs(a.Fragment,{children:[f,y,a.jsx("div",{className:"fo-x fo-xin",children:a.jsx(q1,{inp:x,rows:l?null:v,answered:g,revealed:o,checked:c,revealMs:d,video:p},e.id)}),m]}):a.jsxs(a.Fragment,{children:[f,y,m]})}function Rd(n,e,t){const i=new Set(n.filter(s=>!s.hidden).map(s=>`q-${s.id}`));return e.filter(s=>{var r;return s.team_id===t&&i.has(s.question_ref)&&!!((r=s.answer_text)!=null&&r.trim())}).length}const tb=F.lazy(()=>kd(()=>import("./MazeRound-B7tbMNqh.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16])).then(n=>({default:n.MazeBoard}))),nb=F.lazy(()=>kd(()=>import("./DuelRound-BwZNCBje.js"),__vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,12,18,14,15])).then(n=>({default:n.DuelBoard})));function kb(){var d,u,f,p;const{gameState:n,loading:e,roomId:t}=Ph(),[i,s]=F.useState(null);if(F.useEffect(()=>{n!=null&&n.pack_id?Cf(n.pack_id,!0).then(s).catch(()=>{}):s(null)},[n==null?void 0:n.pack_id,n==null?void 0:n.round_number]),F.useEffect(()=>Ap(),[]),!e&&!t)return a.jsx(Lh,{route:"/"});const r=(i==null?void 0:i.theme)??"classic",o=n?n.phase==="finale"||n.phase==="recap"?`${n.phase}-${n.round_number}`:`${n.phase}-${n.round_number}-${n.question_index}`:"",c=(n==null?void 0:n.phase)==="question"?`Q-${((n.round_number+1)*97+n.question_index).toString(16).toUpperCase().padStart(3,"0")}`:null,l=tu(r)&&(n==null?void 0:n.phase)==="question"&&i?Zf((d=i.rounds[n.round_number])==null?void 0:d.questions[n.question_index],(u=i.rounds[n.round_number])==null?void 0:u.mechanic):!1;return a.jsxs(Jf,{theme:r,isProjector:!0,phase:n==null?void 0:n.phase,plain:l,paper:((f=i==null?void 0:i.settings)==null?void 0:f.play_mode)==="paper",turn:n?{game_id:n.game_id,phase:n.phase,round_number:n.round_number,question_index:n.question_index}:null,children:[r==="new_year"&&a.jsx(Qf,{trigger:`${n==null?void 0:n.phase}-${n==null?void 0:n.round_number}-${n==null?void 0:n.question_index}`}),a.jsx(ib,{gameState:n,pack:i}),a.jsx(o0,{theme:r,trigger:o,hud:c}),a.jsx(Nm,{on:Ct(r),phase:n==null?void 0:n.phase}),i&&a.jsx("div",{className:`pack-badge${(n==null?void 0:n.phase)==="lobby"&&((p=i.settings)==null?void 0:p.play_mode)!=="paper"?" pack-badge-lobby":""}`,children:i.name}),a.jsx(pp,{corner:!0})]})}function Nr({theme:n}){return n==="new_year"?a.jsx("div",{className:"title-deco",children:"🎄 ❄ 🎁 ❄ 🎄"}):n==="potter"?a.jsx("div",{className:"title-deco mg-glow",children:"✧ ◆ ✦ ◆ ✧"}):null}function Cd({theme:n}){return n!=="classic"?null:a.jsxs("div",{className:"cyber-deco","aria-hidden":"true",children:[a.jsx("span",{className:"cd-line"}),a.jsx("span",{className:"cd-chip",children:"◆"}),a.jsx("span",{className:"cd-line"})]})}function ib({gameState:n,pack:e}){var S,y,E,b,N,w,T,I;const[t,i]=F.useState([]),[s,r]=F.useState("");F.useEffect(()=>{Nf().then(i).catch(()=>i([]))},[]);const o=Ln((n==null?void 0:n.game_id)??null),c=F.useMemo(()=>p0(o),[o]),l=F.useMemo(()=>{const R=`${location.origin}${location.pathname}#/player?room=${Pf()??""}`;return n!=null&&n.pack_id?`${R}&pack=${n.pack_id}`:R},[n==null?void 0:n.pack_id]),d=((n==null?void 0:n.random_groups)??[]).filter(R=>Array.isArray(R)&&R.length>0),u=d.map(R=>R.join(",")).join("|"),[f,p]=F.useState(!0);F.useEffect(()=>{p(!0)},[u]);const m=d.length>0&&f;hb((S=e==null?void 0:e.rounds)==null?void 0:S[(n==null?void 0:n.round_number)??0],(n==null?void 0:n.question_index)??0),E0(e??null,n??null);const x=((E=(y=e==null?void 0:e.rounds)==null?void 0:y[(n==null?void 0:n.round_number)??0])==null?void 0:E.mechanic)==="race"||((N=(b=e==null?void 0:e.rounds)==null?void 0:b[((n==null?void 0:n.round_number)??0)+1])==null?void 0:N.mechanic)==="race";if(F.useEffect(()=>{x&&Ep("/quiz-party/")},[x]),fb(e,(n==null?void 0:n.round_number)??0),!n)return a.jsx("div",{className:"host-screen grid-bg",children:"Загрузка…"});const v=((w=e==null?void 0:e.settings)==null?void 0:w.play_mode)==="paper",g=a.jsxs("div",{className:"host-actions",children:[a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Сбросить игру и выбрать другой пакет?")&&ps()},children:"⟲ Сменить пакет"}),a.jsx("button",{onClick:()=>{var R,P;return void Df({intro:!!((R=e==null?void 0:e.settings)!=null&&R.show_intro),slide:$c((P=e==null?void 0:e.settings)==null?void 0:P.info_slides,0)??void 0},yt(n)).catch(mt)},children:"К первому раунду →"})]});if(n.phase==="lobby"&&n.pack_id&&e&&Ct(e.theme))return a.jsxs(a.Fragment,{children:[a.jsx(il,{pack:e}),a.jsx(Kp,{teams:c.map(R=>({id:R.id,name:R.name,color:R.color,alive:jr(R)})),playerUrl:l,paper:v,groups:d,groupsOpen:f,onGroupsOpen:()=>p(!0),onGroupsClose:()=>p(!1)}),g]});if(n.phase==="lobby"||!n.pack_id||!e)return a.jsxs("div",{className:`host-screen grid-bg lobby-screen${v?" paper-lobby":""}`,children:[n.phase==="lobby"&&!!n.pack_id&&e&&a.jsx(il,{pack:e}),((e==null?void 0:e.theme)??"classic")==="classic"?a.jsxs("div",{className:"cyber-lobby-head",children:[a.jsx(Dd,{side:"left"}),a.jsxs("div",{className:"clh-title",children:[a.jsx(Tn,{theme:"classic",lines:["QUIZ","PARTY"]}),a.jsx(Cd,{theme:"classic"})]}),a.jsx(Dd,{side:"right"})]}):a.jsxs(a.Fragment,{children:[a.jsx(Tn,{theme:(e==null?void 0:e.theme)??"classic",lines:["QUIZ PARTY"]}),a.jsx(Nr,{theme:(e==null?void 0:e.theme)??"classic"})]}),n.pack_id?a.jsxs(a.Fragment,{children:[m&&a.jsx(db,{groups:d,book:(e==null?void 0:e.theme)==="ny_book",onClose:()=>p(!1)}),d.length>0&&!f&&a.jsx("button",{className:"ghost dark lobby-groups-btn",onClick:()=>p(!0),children:"СОСТАВЫ КОМАНД"}),tu(e==null?void 0:e.theme)?a.jsx(Fm,{theme:e.theme,showQr:!v,lit:m,playerUrl:l,teams:c.map(R=>({id:R.id,name:R.name,icon:R.icon,color:R.color,alive:jr(R)}))}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"lobby-teams",children:[o.length>0&&a.jsxs("div",{className:"mono-tag",children:["ПОДКЛЮЧИЛИСЬ (",o.length,")"]}),o.length===0?v?null:a.jsx("span",{style:{opacity:.5},children:"ждём команды…"}):c.map(R=>a.jsxs("span",{className:"lobby-team team-chip-fx",style:{"--tc":R.color,opacity:jr(R)?1:.4},children:[R.icon&&a.jsx(fi,{className:"lobby-team-icon",icon:R.icon,color:R.color}),R.name]},R.id))]}),!v&&a.jsx(vr,{className:`lobby-qr-corner${m?" lobby-qr-lit":""}`,value:l,title:"QR для подключения"}),!v&&m&&a.jsx("div",{className:"lobby-qr-hint",children:"СКАНИРУЙ, ЧТОБЫ ИГРАТЬ"})]}),g]}):a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[a.jsxs("select",{value:s,onChange:R=>r(R.target.value),style:{fontSize:"1.2rem"},children:[a.jsx("option",{value:"",children:"— выбрать пакет —"}),t.map(R=>a.jsxs("option",{value:R.id,children:[R.name," (",R.status==="ready"?"готов":R.status==="played"?"сыгран":R.status,")"]},R.id))]}),a.jsx("button",{disabled:!s,style:{fontSize:"1.2rem"},onClick:()=>{const R=t.find(P=>P.id===s);R&&R.status==="draft"&&!confirm("Пакет — черновик (валидатор не пройден). Играть как есть?")||Lf(s)},children:"Начать игру"})]})]});if(n.phase==="intro")return a.jsx(Gy,{onDone:()=>{var R;If(0,$c((R=e==null?void 0:e.settings)==null?void 0:R.info_slides,0)??void 0)}});const h=e.rounds[n.round_number];if(!h)return a.jsx("div",{className:"host-screen grid-bg",children:"Раунд не найден — проверь пакет"});const M=h.questions[n.question_index];if(n.phase==="round_intro"){const R=h.settings.grid,P=a.jsx("div",{className:"host-actions",children:h.mechanic==="anagram"?a.jsx(rb,{round:h,gameState:n}):a.jsx("button",{onClick:()=>void mi(0,yt(n)).catch(mt),children:h.mechanic==="jeopardy"?"Начать раунд →":h.mechanic==="race"?"К скачкам →":h.mechanic==="melody"?"К трекам →":h.mechanic==="four_pics"||h.mechanic==="sprint"?"Поехали →":"Первый вопрос →"})});return Ct(e.theme)?a.jsxs(a.Fragment,{children:[h.rules_audio&&a.jsx(dl,{path:h.rules_audio},h.rules_audio),a.jsx(Tm,{kind:sm(h.mechanic),intro:{num:Zt(e,n.round_number),titleLines:h.title_lines,meta:As(h),rules:h.rules}}),P]}):a.jsxs("div",{className:"host-screen grid-bg round-intro",children:[h.rules_audio&&a.jsx(dl,{path:h.rules_audio},h.rules_audio),e.theme==="potter"&&a.jsx("div",{className:"mg-veil","aria-hidden":!0}),h.mechanic==="crossword"&&R&&e.theme==="ny_book"?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Zt(e,n.round_number)})}),a.jsxs("div",{className:"bk-cw",children:[a.jsxs("div",{className:"bk-cw-left",children:[a.jsx(cl,{lines:h.title_lines,size:"sm"}),a.jsx("div",{className:"meta-line",children:As(h)}),a.jsx("div",{className:"bk-cw-grid",children:a.jsx(nl,{grid:R,cellSize:(()=>{const O=Math.min(innerWidth/1920,innerHeight/1080);return Math.max(10,Math.floor(Math.min(640*O/R.cols,350*O/R.rows,64*O)))})()})})]}),a.jsx("div",{className:"bk-cw-right",children:h.rules.length>0&&a.jsx(ea,{rules:h.rules,minScale:.3,delay:O=>.5+O*.6})})]})]}):h.mechanic==="crossword"&&R?a.jsxs("div",{className:"cw-layout",children:[a.jsx(nl,{grid:R,cellSize:e.theme==="ny_book"?Math.max(24,Math.min(68,Math.floor(Math.min(innerWidth*.3/R.cols,innerHeight*.55/R.rows)))):Math.max(18,Math.min(44,Math.floor(Math.min(innerWidth*.48/R.cols,innerHeight*.8/R.rows))))}),a.jsxs("div",{className:"side",children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Zt(e,n.round_number)})}),a.jsx(Tn,{theme:e.theme,lines:h.title_lines}),a.jsx("div",{className:"meta-line",style:{alignSelf:"flex-start"},children:As(h)}),e.theme==="ny_book"?h.rules.length>0&&a.jsx(ea,{rules:h.rules,minScale:.3,delay:O=>.5+O*.6}):h.rules.map((O,B)=>a.jsxs("div",{className:"rule-item",style:{animationDelay:`${.5+B*.5}s`},children:[a.jsx("span",{className:"idx",children:String(B+1).padStart(2,"0")}),O]},B))]})]}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"round-badge",children:a.jsx("span",{className:"rb-num",children:Zt(e,n.round_number)})}),a.jsxs("div",{className:"ri-main",children:[e.theme==="ny_book"?a.jsx(cl,{lines:h.title_lines}):a.jsx(Tn,{theme:e.theme,lines:h.title_lines}),a.jsx(Nr,{theme:e.theme}),a.jsx(Cd,{theme:e.theme}),a.jsx("div",{className:"meta-line",children:As(h)})]}),h.rules.length>0&&a.jsx(ea,{rules:h.rules,minScale:e.theme==="ny_book"?.3:.5,delay:O=>(e.theme==="classic"?1.3:e.theme==="potter"?1.7:.5)+O*.7})]}),P]})}if(n.phase==="question"&&h.mechanic==="sprint")return Ct(e.theme)?a.jsxs(a.Fragment,{children:[a.jsx(zc,{pack:e,round:h,gameState:n,timerNode:null}),a.jsx("div",{className:"host-actions",children:a.jsx("button",{className:"ghost dark",onClick:()=>void _s(0,!1,yt(n)).catch(mt),children:"К ответам →"})})]}):a.jsxs("div",{className:"host-screen grid-bg",children:[a.jsx(zc,{pack:e,round:h,gameState:n,timerNode:a.jsx(fs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme})}),a.jsx("div",{className:"host-actions",children:a.jsx("button",{className:"ghost dark",onClick:()=>void _s(0,!1,yt(n)).catch(mt),children:"К ответам →"})})]});if(n.phase==="question"&&h.mechanic==="blitz")return a.jsx(gb,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="race")return a.jsx(Yh,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`);if(n.phase==="question"&&h.mechanic==="melody_duel")return a.jsx(F.Suspense,{fallback:a.jsx("div",{className:"host-screen grid-bg"}),children:a.jsx(nb,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&h.mechanic==="maze")return a.jsx(F.Suspense,{fallback:a.jsx("div",{className:"host-screen grid-bg"}),children:a.jsx(tb,{pack:e,round:h,gameState:n},`${n.game_id}-${n.round_number}`)});if(n.phase==="question"&&h.mechanic==="melody")return a.jsx(Kh,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="four_pics")return a.jsx(Zh,{pack:e,round:h,gameState:n,timerNode:(R,P,O)=>{var B,z;return a.jsx(fs,{startedAt:((z=(B=n.melody)==null?void 0:B.rv)==null?void 0:z.startedAt)??null,seconds:R,theme:e.theme,chime:O},P)}});if(n.phase==="question"&&h.mechanic==="jeopardy")return a.jsx(Jh,{pack:e,round:h,gameState:n});if(n.phase==="question"&&h.mechanic==="anagram"&&M){const R=n.question_index+1>=h.questions.length;return a.jsx(Qh,{pack:e,round:h,roundIdx:n.round_number,q:M,qIndex:n.question_index,qCount:h.questions.length,gameState:n,timerSlot:n.reveal&&!n.timer_started_at?null:a.jsx(fs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme},M.id),effectsSlot:a.jsxs(a.Fragment,{children:[!(n.reveal&&!n.timer_started_at)&&a.jsx(Ud,{startedAt:n.timer_started_at,seconds:h.timer_seconds,q:M,round:h,pack:e,timerRunning:!!n.timer_started_at,manual:v,gameId:n.game_id,roundNumber:n.round_number}),a.jsx(Bd,{round:h,gameState:n,isLast:R}),a.jsx(Od,{enabled:!n.reveal,startedAt:n.timer_started_at,seconds:h.timer_seconds,from:yt(n)})]}),actionsSlot:a.jsx(sb,{pack:e,round:h,gameState:n})},M.id)}if(n.phase==="question"&&M){const R=!!n.timer_started_at&&(pt()-new Date(n.timer_started_at).getTime())/1e3>h.timer_seconds-10,P=((T=e.settings)!=null&&T.answers_reveal&&h.answers_reveal==="after_question",h.answers_reveal??"after_round"),O=h.mechanic!=="jeopardy"&&a.jsxs(a.Fragment,{children:[a.jsx(Ud,{startedAt:n.timer_started_at,seconds:h.timer_seconds,q:M,round:h,pack:e,timerRunning:!!n.timer_started_at,manual:v,gameId:n.game_id,roundNumber:n.round_number}),a.jsx(Bd,{round:h,gameState:n,isLast:n.question_index+1>=h.questions.length}),a.jsx(Od,{enabled:P==="after_question"&&!n.reveal,startedAt:n.timer_started_at,seconds:h.timer_seconds,from:yt(n)})]}),B=a.jsxs("div",{className:"host-actions",children:[a.jsx(ab,{gameState:n}),(P==="after_question"||h.mechanic==="jeopardy")&&!n.reveal&&a.jsx("button",{onClick:()=>void Wi(),children:"Показать ответ"}),n.question_index+1<h.questions.length?a.jsx("button",{onClick:()=>void mi(n.question_index+1,yt(n)).catch(mt),children:"Дальше →"}):P==="after_round"?a.jsx("button",{onClick:()=>void Zd(yt(n)).catch(mt),children:"Время ответов →"}):a.jsx(fn,{pack:e,gameState:n})]});return h.mechanic==="crossword"&&Ct(e.theme)&&vc(h)?a.jsx(u1,{pack:e,round:h,q:M,qIndex:n.question_index,qCount:h.questions.length,gameState:n,effectsSlot:O,actionsSlot:B},M.id):a.jsx(Vd,{pack:e,round:h,roundIdx:n.round_number,q:M,qIndex:n.question_index,qCount:h.questions.length,timeLow:R,reveal:n.reveal,timerRunning:!!n.timer_started_at,timerStartedAt:n.timer_started_at,timerSlot:h.mechanic!=="jeopardy"&&a.jsx(fs,{startedAt:n.timer_started_at,seconds:h.timer_seconds,theme:e.theme},M.id),effectsSlot:O,actionsSlot:B})}if(n.phase==="info"){const R=((I=e==null?void 0:e.settings)==null?void 0:I.info_slides)??[],P=R[n.question_index]??R[0];if(P)return a.jsx(pb,{pack:e,slide:P,packId:n.pack_id,gameState:n})}return n.phase==="recap"?a.jsx(ub,{pack:e,round:h,gameState:n}):n.phase==="answer_time"?a.jsx(_b,{pack:e,round:h,gameState:n}):n.phase==="show_answers"&&M?a.jsx(vb,{pack:e,round:h,q:M,gameState:n}):n.phase==="scoreboard"?a.jsx(Mb,{pack:e,gameState:n}):n.phase==="break"?a.jsx(yb,{pack:e,round:h,gameState:n}):n.phase==="counting"?a.jsx(bb,{pack:e,gameState:n}):n.phase==="finale"?a.jsx(wb,{pack:e,gameId:n.game_id,gameState:n}):a.jsxs("div",{className:"host-screen grid-bg",children:[a.jsxs("div",{className:"mono-tag",children:["ФАЗА: ",n.phase]}),n.phase==="question"&&!M&&a.jsx("p",{style:{opacity:.7},children:"В этом раунде нет вопросов — добавь их в редакторе"}),a.jsx("div",{className:"host-actions",children:a.jsx("button",{onClick:()=>void Lr("round_intro"),children:"← К титулу раунда"})})]})}function sb({pack:n,round:e,gameState:t}){var p,m;const i=Qd(),s=Xd(t.game_id),r=Jd(s,e.questions),o=Ln(t.game_id),c=Zi(t.game_id,t.round_number),l=Vf(o,c,((p=e.questions[t.question_index])==null?void 0:p.id)??"",((m=n.settings)==null?void 0:m.play_mode)==="paper"),d=Kc({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:pt(),wasRun:r,allAnswered:l}),u=()=>{const x=$f(t.question_index),v=yt(t);(x.kind==="shown"?Ya(x.index,v):Lr("round_intro",v)).catch(mt)},f=()=>{const x=Kc({reveal:t.reveal,timerStartedAt:t.timer_started_at,index:t.question_index,count:e.questions.length,nowMs:pt(),wasRun:r,allAnswered:l});if(x.kind==="wait")return i.show(x.text);const v=yt(t);if(x.kind==="reveal")return void Wi(v).catch(mt);if(x.kind==="next")return void(x.shown?Ya(x.index,v):mi(x.index,v)).catch(mt)};return a.jsxs("div",{className:"host-actions",children:[a.jsx(eu,{text:i.text}),a.jsx("button",{className:"ghost",onClick:u,children:t.question_index>0?"← Назад":"← К титулу"}),!t.reveal&&a.jsx("button",{onClick:()=>void Wi(yt(t)).catch(mt),children:"Показать ответ"}),d.kind==="afterRound"?a.jsx(fn,{pack:n,gameState:t}):a.jsx("button",{onClick:f,children:"Дальше →"})]})}function rb({round:n,gameState:e}){const t=Xd(e.game_id),i=Ff(Jd(t,n.questions));return a.jsx("button",{onClick:()=>void(i.shown?Ya(0,yt(e)):mi(0,yt(e))).catch(mt),children:"Первый вопрос →"})}function ab({gameState:n}){return n.question_index>0?a.jsx("button",{className:"ghost",onClick:()=>void mi(n.question_index-1,yt(n)).catch(mt),children:"← Назад"}):a.jsx("button",{className:"ghost",onClick:()=>void Lr("round_intro",yt(n)).catch(mt),children:"← К титулу"})}function ob(n){const e=n.join(" ").split(/\s+/).filter(Boolean);return Math.min(20,e.reduce((t,i)=>Math.max(t,i.length),0))}const Tn=F.forwardRef(function({theme:e,lines:t},i){const s=ob(t),r=t.join(`
`),o=ef(r,e==="classic"),c=e==="classic"?o.split(`
`):t;if(e!=="new_year")return a.jsx("h1",{ref:i,className:"neon-title title-anim","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((d,u)=>a.jsxs("span",{style:u===t.length-1&&t.length>1?{color:"var(--accent)"}:{},children:[c[u]??d,a.jsx("br",{})]},u))});let l=0;return a.jsx("h1",{ref:i,className:"neon-title","data-longest":s,style:{"--longest":s,"--lines":t.length},children:t.map((d,u)=>a.jsx("span",{style:{display:"block"},children:[...d].map((f,p)=>f===" "?a.jsx("span",{children:" "},p):a.jsx("span",{className:"ny-letter",style:{animationDelay:`${.06*l++}s`},children:f},p))},u))})});function cb(){qh()}const lb=5e3,Nd=100,Pd=600,Ld=500;function Id(n){const e=n.answer;return e.mode==="choice"?_f+vf+Mf:e.mode==="match"?Nd+Pd*Math.max(0,Math.min(e.left.length,6)-1)+Ld:e.mode==="order"?Nd+Pd*Math.max(0,e.correct_order.length-1)+Ld:1200}function Wa({src:n}){const e=F.useRef(null);return F.useEffect(()=>{const t=e.current;if(!t)return;t.currentTime=0,t.play().catch(()=>{});const i=setTimeout(()=>{try{t.pause()}catch{}},1e4);return()=>{clearTimeout(i);try{t.pause()}catch{}}},[n]),a.jsx("div",{className:"reveal-video",children:a.jsx("video",{ref:e,src:n,playsInline:!0,muted:!1})})}function yh(n){return n>15?" rows-16":n>13?" rows-14":n>11?" rows-12":n>9?" rows-10":n>6?" rows-7":""}function Dd({side:n}){const e=n==="left"?["SYS::READY","NET 100%","NODE 07","SYNC OK","BUF 4096","CH 02"]:["LINK UP","PING 12ms","QUEUE 0","AUTH OK","TEMP 41C","RUN"];return a.jsxs("div",{className:`cyber-panel cp-${n}`,"aria-hidden":"true",children:[a.jsx("span",{className:"cp-bar"}),a.jsx("div",{className:"cp-rows",children:e.map((t,i)=>a.jsx("span",{className:"cp-row",style:{animationDelay:`${i*.4}s`},children:t},t))}),a.jsx("div",{className:"cp-code",children:Array.from({length:14},(t,i)=>a.jsx("i",{style:{width:`${2+i*7%5}px`}},i))})]})}function db({groups:n,onClose:e,book:t}){if(F.useEffect(()=>{const s=r=>{r.key==="Escape"&&e()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e]),t)return a.jsx(e0,{groups:n,onClose:e});const i=n.reduce((s,r)=>s+r.length,0);return a.jsx("div",{className:"groups-overlay",onClick:e,children:a.jsxs("div",{className:"groups-modal","data-count":n.length,onClick:s=>s.stopPropagation(),children:[a.jsxs("div",{className:"gm-head",children:[a.jsxs("span",{className:"mono-tag",children:["СОСТАВЫ КОМАНД · ",n.length," · ",i," чел."]}),a.jsx("button",{className:"gm-close",onClick:e,"aria-label":"Закрыть",children:"✕"})]}),a.jsx("div",{className:"lg-list",children:n.map((s,r)=>a.jsxs("div",{className:"lg-team",children:[a.jsxs("div",{className:"lg-name",style:{color:_r(r)},children:["Команда ",r+1]}),a.jsx("div",{className:"lg-players",children:s.join(" · ")})]},r))})]})})}function ub({pack:n,round:e,gameState:t}){const i=F.useMemo(()=>e.questions.filter(m=>!m.hidden),[e.questions]),[s,r]=F.useState(0),o=i[s],c=s+1>=i.length,l=()=>void Zd({phase:"recap",round_number:t.round_number}).catch(mt),d=()=>{c?l():r(m=>m+1)};if(F.useEffect(()=>{if(!o){l();return}let m=!0;const x=()=>{m&&d()},v=setTimeout(x,lb),g=o.media.voice;if(!g)return()=>{m=!1,clearTimeout(v)};let h=!1;const M=Kt();M.src=Hn(g);const S=gr(M,"повтор вопросов");M.play().then(()=>{if(h)try{M.pause(),M.src=""}catch{}}).catch(()=>{});const y=()=>{clearTimeout(v),x()};return M.addEventListener("ended",y),()=>{m=!1,h=!0,clearTimeout(v),S(),M.removeEventListener("ended",y);try{M.pause(),M.src=""}catch{}}},[s,o==null?void 0:o.id]),!o)return null;const u=a.jsxs("div",{className:"host-actions",children:[a.jsx("button",{className:"ghost",onClick:l,children:"Пропустить повтор"}),a.jsx("button",{onClick:d,children:c?"К ответам →":"Следующий →"})]});if(Ct(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(Cm,{q:o,roundName:e.title_lines.join(" ").replace(/\s+/g," ").trim(),qno:`Повтор вопросов · ${s+1} из ${i.length}`,seconds:e.timer_seconds},o.id),u]});const f=(o.media.question??[]).filter(m=>!/\.(mp3|wav|mp4|webm)$/i.test(m)),p=!!o.question_text.trim();return a.jsxs("div",{className:`host-screen grid-bg recap-screen${f.length?" has-media":""}${p?"":" no-qtext"}`,children:[a.jsxs("div",{className:"host-topbar",children:[a.jsx("span",{className:"mono-tag",children:"ПОВТОР ВОПРОСОВ"}),a.jsxs("span",{className:"qnum",children:[s+1," / ",i.length]})]}),a.jsxs("div",{className:"recap-body",children:[p&&a.jsx("p",{className:`q-text${qa(o.question_text)}`,children:o.question_text}),f.length>0&&a.jsx("div",{className:`q-media-grid n${Math.min(f.length,4)}${f.length>1?" eq-row":""}${f.length>4?" wrap2":""}`,style:qd(o),children:f.map((m,x)=>a.jsx(Xa,{src:st(m)},x))})]},o.id),a.jsx("div",{className:"recap-dots","aria-hidden":"true",children:i.map((m,x)=>a.jsx("i",{className:x===s?"on":x<s?"done":""},x))}),u]})}function hb(n,e){F.useEffect(()=>{if(!n)return;const i=n.questions.filter(c=>!c.hidden)[e+1];if(!i)return;const s=[...i.media.question??[],...i.media.answer??[],...i.media.voice?[i.media.voice]:[]],r=i.media.reverse?(i.media.question??[]).find(c=>/\.(mp3|wav|m4a|ogg)$/i.test(c)):void 0;r&&xu(r,Hn(r));const o=[];for(const c of s){if(/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(c))continue;const l=st(c);if(/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(c)){const d=document.createElement(/\.(mp4|webm)$/i.test(c)?"video":"audio");d.preload="auto",d.src=l,o.push(d)}else{const d=new Image;d.src=l,o.push(d)}}return()=>{for(const c of o)try{c.src=""}catch{}}},[n,e])}function fb(n,e){F.useEffect(()=>{if(!n)return;const t=[n.rounds[e],n.rounds[e+1]].filter(s=>!!s);if(t.length===0)return;const i=[...yf({id:n.id,rounds:t})];return bf(i),()=>wf(i)},[n,e])}function pb({pack:n,slide:e,packId:t,gameState:i}){var f,p;const s=n.rounds.filter(m=>!m.off_scoreboard).map(m=>({id:m.id,name:(m.title_lines??[]).join(" ")||"—",count:m.questions.filter(x=>!x.hidden).length})),r=Ln(i.game_id),o=sf(n,r.length),c=Ct(n.theme),l=c&&(e.images??[]).length===1?[st(e.images[0])]:[],d=rf(l),u=a.jsx("div",{className:"host-actions",children:a.jsx(xb,{slides:((f=n.settings)==null?void 0:f.info_slides)??[],index:mb(n,e),packId:t,paper:((p=n.settings)==null?void 0:p.play_mode)==="paper"})});if(c){const m=Jp({slide:e,rounds:s,stats:o,image:l.length?{src:l[0],...d.sizes[0]}:null});if(m)return a.jsxs(a.Fragment,{children:[l.length&&!d.ready?null:a.jsx(Em,{view:m}),u]})}return a.jsxs(a.Fragment,{children:[a.jsx(af,{slide:e,rounds:s,stats:o,mediaUrl:st}),u]})}function mb(n,e){var t;return(((t=n.settings)==null?void 0:t.info_slides)??[]).findIndex(i=>i.id===e.id)}function xb({slides:n,index:e,packId:t,paper:i}){var r;const s=((r=n[e])==null?void 0:r.show_at)==="finale";return a.jsxs(a.Fragment,{children:[e>0&&a.jsx("button",{className:"ghost",onClick:()=>void ii(e-1),children:"← Назад"}),e+1<n.length&&a.jsx("button",{className:"ghost",onClick:()=>void ii(e+1),children:"Дальше →"}),s?i?a.jsx("button",{onClick:()=>void Xf(),children:"К подсчёту →"}):a.jsx("button",{onClick:()=>void Ka(t),children:"К итогам →"}):a.jsx("button",{onClick:()=>void Lr("round_intro"),children:"К раунду →"})]})}function gb({pack:n,round:e,gameState:t}){var h;const{state:i,setState:s}=Ih(t.game_id,t.round_number),r=Ln(t.game_id),o=Zi(t.game_id,t.round_number,400),c=F.useMemo(()=>e.questions.map(M=>({id:M.id,hidden:M.hidden})),[e.questions]),l=e.settings;F.useEffect(()=>{var E;const M=l.bg_music??((E=n.settings)==null?void 0:E.bg_music);if(!M)return;let S=!1;const y=Kt();return y.src=st(M),y.loop=!0,y.volume=.6,y.play().then(()=>{if(S)try{y.pause(),y.src=""}catch{}}).catch(()=>{}),()=>{S=!0;try{y.pause(),y.src=""}catch{}}},[e.id,l.bg_music,(h=n.settings)==null?void 0:h.bg_music]);const d=F.useRef(!1),u=async M=>{if(!d.current){d.current=!0,s(M);try{await Dh(t.game_id,t.round_number,M),M.finished&&!(i!=null&&i.finished)&&(await Fh(t.game_id,t.round_number,Xc(Yc(M),l.timeoutPenalty??10)),Ef(e.id,Tf(i,M)).catch(S=>console.warn("банк блица: неотыгранные не вернулись —",S instanceof Error?S.message:S)))}finally{d.current=!1}}};F.useEffect(()=>{if(i||r.length<2)return;const M=setTimeout(()=>{const S=[...r].sort(()=>Math.random()-.5).map(y=>y.id);u(Uf(S,l.teamSeconds??60))},3e3);return()=>clearTimeout(M)},[i,r.length]),F.useEffect(()=>{if(!i||i.finished||i.current)return;const M=setTimeout(()=>{const S=Of(c,i.used);if(!S)return void u(Gr(i));Sf(S.id).catch(()=>{}),u(Bf(i,S.id,pt()))},qc);return()=>clearTimeout(M)},[i==null?void 0:i.current,i==null?void 0:i.turn,i==null?void 0:i.finished]);const f=i==null?void 0:i.current,p=f?e.questions.find(M=>M.id===f.questionId):void 0,m=i?kf(i):void 0;F.useEffect(()=>{if(!i||!f||!p||!m)return;const M=o.find(y=>y.team_id===m&&y.question_ref===`q-${p.id}`);if(!(M!=null&&M.answer_text)||f.lastAnswer===M.answer_text)return;if(M.answer_text===zf){u(Hr(Rs(i,pt()),pt()));return}const S=li(p.answer,M.answer_text)===!0;u(jf(i,pt(),S?"ok":"no",M.answer_text))},[o,f==null?void 0:f.questionId,f==null?void 0:f.lastAnswer]);const x=(f==null?void 0:f.verdict)==="no"&&f.attempts+1>=Gf;if(F.useEffect(()=>{if(!i||!(f!=null&&f.verdict))return;const S=Math.max(0,(x?Wf:qc)-(pt()-(f.pausedAt??pt()))),y=setTimeout(()=>{const E=pt(),b=Rs(i,E),N=o.find(w=>w.team_id===m&&w.question_ref===`q-${f.questionId}`);N&&su.patchAnswer(N.id,{is_correct:f.verdict==="ok"}).catch(()=>{}),u(f.verdict==="ok"?Vr(b,E):Wr(b,E))},S);return()=>clearTimeout(y)},[f==null?void 0:f.verdict,f==null?void 0:f.lastAnswer]),Ct(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(tf,{state:i,teams:r,bank:c,teamSeconds:l.teamSeconds??60,penalty:l.timeoutPenalty??10,question:M=>{const S=e.questions.find(y=>y.id===M);return S?{text:S.question_text,answer:oi(S)}:void 0}}),a.jsx("div",{className:"host-actions",children:i!=null&&i.finished?a.jsx(fn,{pack:n,gameState:t}):i&&a.jsxs(a.Fragment,{children:[(f==null?void 0:f.verdict)&&a.jsxs("button",{className:"ghost",onClick:()=>{const M=pt(),S=Rs(i,M);u(f.verdict==="ok"?Wr(S,M):Vr(S,M))},children:["Исправить на «",f.verdict==="ok"?"неверно":"верно","»"]}),f&&f.verdict!=="ok"&&a.jsx("button",{className:"ghost",onClick:()=>void u(Hr(i,pt())),children:"Скип −1"}),a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&u(Gr(i))},children:"Завершить раунд"})]})})]});if(!i)return a.jsxs("div",{className:"host-screen grid-bg bz-screen",children:[a.jsx("div",{className:"host-topbar",children:a.jsx("span",{className:"mono-tag",children:"БЛИЦ"})}),a.jsx(jc,{teams:r,rolling:!0,book:n.theme==="ny_book"})]});if(i.finished){const M=Xc(Yc(i),l.timeoutPenalty??10);return a.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[a.jsx("div",{className:"mono-tag",children:"ИТОГИ БЛИЦА"}),a.jsxs("table",{className:"score-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),a.jsx("th",{children:"Очки"}),a.jsx("th",{children:"Баллы"})]})}),a.jsx("tbody",{children:M.map(S=>{var y;return a.jsxs("tr",{children:[a.jsxs("td",{children:[S.place,S.shared?"=":""]}),a.jsx("td",{children:((y=r.find(E=>E.id===S.teamId))==null?void 0:y.name)??"—"}),a.jsx("td",{children:S.points}),a.jsx("td",{children:S.score})]},S.teamId)})})]}),a.jsx("div",{className:"host-actions",children:a.jsx(fn,{pack:n,gameState:t})})]})}const v=i.current!=null||Object.values(i.correct).some(M=>M>0)||Object.values(i.missed).some(M=>M>0),g=!f&&i.lastReveal?(()=>{const M=e.questions.find(S=>S.id===i.lastReveal.questionId);if(M)return{questionText:M.question_text,answerText:oi(M),verdict:i.lastReveal.verdict}})():void 0;return a.jsxs(a.Fragment,{children:[a.jsx(nf,{book:n.theme==="ny_book",teams:r,state:i,bank:c,questionText:p==null?void 0:p.question_text,verdict:f==null?void 0:f.verdict,reveal:g,answerText:Hf(f)?oi(p):void 0,dice:v?void 0:a.jsx(jc,{teams:r,rolling:!1,pickedId:i.order[0],book:n.theme==="ny_book"})}),a.jsxs("div",{className:"host-actions",children:[(f==null?void 0:f.verdict)&&a.jsxs("button",{className:"ghost",onClick:()=>{const M=pt(),S=Rs(i,M);u(f.verdict==="ok"?Wr(S,M):Vr(S,M))},children:["Исправить на «",f.verdict==="ok"?"неверно":"верно","»"]}),f&&f.verdict!=="ok"&&a.jsx("button",{className:"ghost",onClick:()=>void u(Hr(i,pt())),children:"Скип −1"}),a.jsx("button",{className:"ghost dark",onClick:()=>{confirm("Завершить блиц досрочно?")&&u(Gr(i))},children:"Завершить раунд"})]})]})}function Fd(n,e,t,i){M0({path:e,src:Hn(e),isCancelled:t,onAudio:i,report:s=>{const r=s.state==="ok"?{qid:n.id,state:"ok"}:{qid:n.id,state:"failed",reason:s.reason};$d(null,o=>{const c=o.reverse;return s.state==="ok"&&!(c&&c.state==="failed")||c&&c.qid===r.qid&&c.state===r.state&&c.reason===r.reason?null:{...o,reverse:r}}).catch(()=>{})}})}function Ud({q:n,round:e,timerRunning:t,pack:i,startedAt:s,seconds:r,manual:o=!1,gameId:c,roundNumber:l}){const d=(n.media.question??[]).some(m=>/\.(mp3|mp4|webm|wav)$/i.test(m)),u=F.useRef(null),f=F.useRef(null),p=F.useRef(!1);return F.useEffect(()=>{if(cb(),o&&!d||t)return;let m=!1;const x=(n.media.question??[]).find(y=>/\.(mp3|wav|m4a|ogg)$/i.test(y));p.current=!1;const v=()=>{if(!m){if(p.current=!0,x&&n.media.reverse)Fd(n,x,()=>m,y=>{f.current=y});else if(x){const y=Kt();y.src=Hn(x),f.current=y,y.play().catch(()=>{})}Zc(c&&l!=null?{gameId:c,roundNumber:l,questionRef:`q-${n.id}`}:void 0)}};if(!n.media.voice){v();return}const g=n.media.voice,h=Kt();h.src=Hn(g),u.current=h;const M=gr(h,"озвучка вопроса");h.onended=v,h.onerror=()=>{Gc(h,g)||v()};const S=h.src.startsWith("blob:");return h.play().then(()=>{if(m)try{h.pause(),h.src=""}catch{}}).catch(y=>{Hc(h,y,S)||v()}),()=>{var E;m=!0,M();const y=u.current;if(y){y.onended=null,y.onerror=null;try{y.pause(),y.src=""}catch{}}u.current=null,(E=f.current)==null||E.pause()}},[n.id,o]),F.useEffect(()=>{if(!o||!t||d)return;let m=!1;const x=(n.media.question??[]).find(h=>/\.(mp3|wav|m4a|ogg)$/i.test(h)),v=()=>{if(m||!x)return;if(n.media.reverse){Fd(n,x,()=>m,M=>{f.current=M});return}const h=Kt();h.src=Hn(x),f.current=h,h.play().catch(()=>{})};let g=null;if(n.media.voice){const h=n.media.voice,M=Kt();M.src=Hn(h),u.current=M,g=gr(M,"озвучка вопроса"),M.onended=v,M.onerror=()=>{Gc(M,h)||v()};const S=M.src.startsWith("blob:");M.play().then(()=>{if(m)try{M.pause(),M.src=""}catch{}}).catch(y=>{Hc(M,y,S)||v()})}else v();return()=>{var M;m=!0,g==null||g();const h=u.current;if(h){h.onended=null,h.onerror=null;try{h.pause(),h.src=""}catch{}}u.current=null,(M=f.current)==null||M.pause()}},[n.id,o,t]),F.useEffect(()=>{if(t||o)return;const m=setInterval(()=>{if(t)return;const x=u.current;x&&!x.paused&&!x.ended||Zc(c&&l!=null?{gameId:c,roundNumber:l,questionRef:`q-${n.id}`}:void 0)},2e3);return()=>clearInterval(m)},[n.id,t,o]),F.useEffect(()=>{var y;const m=e.settings.bg_music??((y=i==null?void 0:i.settings)==null?void 0:y.bg_music);if(!t||!m||d)return;let x=!1;const v=Kt();v.src=st(m),v.loop=!0,v.volume=.6,v.play().then(()=>{if(x)try{v.pause(),v.src=""}catch{}}).catch(()=>{});let g;const h=(r??e.timer_seconds??60)*1e3,M=s?h-(pt()-new Date(s).getTime()):h,S=window.setTimeout(()=>{g=window.setInterval(()=>{v.volume=Math.max(0,v.volume-.1),v.volume<=.01&&(g&&clearInterval(g),v.pause())},80)},Math.max(0,M)+3e3);return()=>{x=!0,clearTimeout(S),g&&clearInterval(g);try{v.pause(),v.src=""}catch{}}},[t,n.id]),null}function _b({pack:n,round:e,gameState:t}){var p;const i=e.settings.answerTimeSeconds??60,s=((p=n.settings)==null?void 0:p.play_mode)==="paper",r=Ln(t.game_id),o=Zi(t.game_id,t.round_number),c=e.questions.filter(m=>!m.hidden).length;F.useEffect(()=>{var g;const m=e.settings.bg_music??((g=n.settings)==null?void 0:g.bg_music);if(!m)return;let x=!1;const v=Kt();return v.src=st(m),v.loop=!0,v.volume=.6,v.play().then(()=>{if(x)try{v.pause(),v.src=""}catch{}}).catch(()=>{}),()=>{x=!0;try{v.pause(),v.src=""}catch{}}},[e.id]);const l=a.jsxs("div",{className:"host-actions",children:[a.jsx("button",{className:"ghost dark",onClick:()=>void mi(e.questions.length-1,yt(t)).catch(mt),children:"← Назад"}),a.jsx("button",{onClick:()=>void _s(0,!1,yt(t)).catch(mt),children:"К ответам →"})]});if(Ct(n.theme))return a.jsxs(a.Fragment,{children:[a.jsx(Rm,{num:Zt(n,t.round_number),paper:s,startedAt:t.timer_started_at,seconds:i,teams:s?null:r.map(m=>{const x=Rd(e.questions,o,m.id);return{id:m.id,name:m.name,color:ci(m.color),got:x,total:c,done:x>=c}})}),l]});const d=n.theme==="ny_book",u=t0(s?0:r.length),f=d&&!s?{"--at-cols":u.cols,"--at-title":`calc(${u.title} * var(--u))`,"--at-timer":`calc(${u.timer} * var(--u))`,"--at-w":`calc(${u.width} * var(--u))`}:void 0;return a.jsxs("div",{className:`host-screen grid-bg${s?" paper-answer-time":""}`,style:f,"data-at-n":d&&!s?r.length:void 0,children:[!d&&a.jsxs("div",{className:"mono-tag",children:["РАУНД ",Zt(n,t.round_number)," :: ОЖИДАЮ ОТВЕТЫ"]}),a.jsx("div",{className:"answer-pulse",children:a.jsx(Tn,{theme:n.theme,lines:[s?"СДАВАЙТЕ БЛАНКИ":"ОТВЕЧАЙТЕ!"]})}),(!d||s)&&a.jsx("div",{className:"meta-line",children:s?"ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ":"КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ"}),a.jsx(fs,{startedAt:t.timer_started_at,seconds:i,theme:n.theme,variant:"ring"}),!s&&a.jsx("div",{className:"answer-time-teams",children:r.map(m=>{const x=Rd(e.questions,o,m.id),v=x>=c;return n.theme==="ny_book"?a.jsx("div",{className:"at-team bk-at",children:a.jsx(Ki,{name:m.name,ch:u.ch,color:m.color,icon:m.icon,score:`${x}/${c}`,state:v?"selected":x===0?"none":"normal"})},m.id):a.jsxs("div",{className:`at-team${v?" done":""}`,children:[a.jsx("span",{style:{color:m.color},children:m.name})," · ",x,"/",c]},m.id)})}),l]})}function vb({pack:n,round:e,q:t,gameState:i}){var I;const s=((I=n.settings)==null?void 0:I.play_mode)==="paper",r=Zi(i.game_id,i.round_number),o=i.reveal,c=Ln(i.game_id),[l,d]=F.useState([]);F.useEffect(()=>{Nh.from("teams").select("id,name,color,icon").then(({data:R})=>d(R??[]))},[]);const u=r.filter(R=>R.question_ref===`q-${t.id}`),f=e.questions.length,p=i.question_index,m=F.useRef(ep);m.current=tp(m.current,`${i.game_id}:${i.round_number}:${p}`,o);const x=m.current.live,v=n.theme==="ny_book";F.useEffect(()=>{if(o)return;const R=yt(i),P=setTimeout(()=>{Wi(R).catch(mt)},3e3);return()=>clearTimeout(P)},[o,p]);const[g,h]=F.useState(!1);F.useEffect(()=>{if(h(!1),!o)return;const R=setTimeout(()=>h(!0),Id(t)+600);return()=>clearTimeout(R)},[o,t.id]),F.useEffect(()=>{!g||document.hidden||u.forEach(R=>{if(R.is_correct!=null)return;const P=li(t.answer,R.answer_text);P!==null&&su.patchAnswer(R.id,{is_correct:P}).catch(()=>{})})},[g,p,u.length,u.map(R=>R.answer_text).join("|")]);const{answerImgs:M,questionImgs:S,revealImgs:y}=of(t.media),E=t.media.hidden?(t.media.question??[]).find(R=>/\.(mp4|webm)$/i.test(R)):void 0,b=(t.media.answer??[]).find(R=>/\.(mp3|wav|m4a|ogg)$/i.test(R)),N=a.jsxs("div",{className:"host-actions",children:[p>0&&a.jsx("button",{className:"ghost",onClick:()=>void _s(p-1,!0,yt(i)).catch(mt),children:"← Назад"}),o?p<f-1?a.jsx("button",{onClick:()=>void _s(p+1,!1,yt(i)).catch(mt),children:"Следующий вопрос →"}):a.jsx(fn,{pack:n,gameState:i}):a.jsx("button",{onClick:()=>void Wi(yt(i)).catch(mt),children:"Показать ответ →"})]});if(e.mechanic==="crossword"&&Ct(n.theme)&&vc(e))return a.jsx(h1,{pack:n,round:e,q:t,step:p,answers:r,teams:c,allTeams:l,revealed:o,checked:g,paper:s,effects:o&&b?a.jsx(Bi,{src:st(b)}):null,video:o&&E?a.jsx(Wa,{src:st(E)}):void 0,imgs:o?y:t.media.hidden?[]:S,actions:N},t.id);if(Ct(n.theme)&&e.mechanic==="sprint")return a.jsxs(a.Fragment,{children:[a.jsx(cf,{title:e.title_lines.join(" "),count:f,step:p,q:{text:t.question_text,answer:oi(t)},shown:o,verdicts:g,answers:s?null:u.map(R=>{const P=c.find(O=>O.id===R.team_id)??l.find(O=>O.id===R.team_id);return{team:(P==null?void 0:P.name)??"—",color:ci(P==null?void 0:P.color),text:R.answer_text||"—",ok:g?R.is_correct??li(t.answer,R.answer_text):null}}),qImgs:t.media.hidden?[]:S.map(st),aImgs:y.map(st),note:t.answer_note||void 0,extra:o&&b?a.jsx(Bi,{src:st(b)}):null}),N]});if(Ct(n.theme)&&e.mechanic!=="crossword"&&e.mechanic!=="anagram"&&t.answer.mode!=="crossword_word"&&t.answer.mode!=="anagram")return a.jsx(eb,{round:e,q:t,step:p,answers:r,teams:c,allTeams:l,revealed:o,checked:g,paper:s,revealMs:Id(t),answerText:oi(t),effects:o&&b?a.jsx(Bi,{src:st(b)}):null,video:o&&E?a.jsx(Wa,{src:st(E)}):void 0,actions:N},t.id);if(!o&&e.mechanic!=="anagram"&&t.answer.mode!=="anagram")return a.jsx(Vd,{pack:n,round:e,roundIdx:i.round_number,q:t,qIndex:p,qCount:f,timeLow:!1,reveal:!1,timerRunning:!1,timerStartedAt:null,quiet:!0,timerSlot:null,effectsSlot:null,actionsSlot:N});const w=a.jsxs(a.Fragment,{children:[E&&a.jsx(Wa,{src:st(E)}),b&&a.jsx(Bi,{src:st(b)})]}),T=(t.answer.mode==="choice"||t.answer.mode==="order"||t.answer.mode==="match")&&lf(t.service,"answer",[],n.theme,df(t))!==null;return uf(n.theme,e.mechanic,t,o,T)?a.jsx(hf,{pack:n,round:e,q:t,step:p,total:f,roundIdx:i.round_number,paper:s,rows:u,teamOf:R=>c.find(P=>P.id===R)??l.find(P=>P.id===R),checked:g,revealLive:x,shownOf:R=>R.is_correct??li(t.answer,R.answer_text),actions:N,extra:b?a.jsx(Bi,{src:st(b)}):null}):a.jsxs("div",{className:`host-screen grid-bg${s?" paper-answers":""}`,style:{justifyContent:"flex-start"},children:[a.jsxs("div",{className:"host-topbar",children:[a.jsxs("span",{className:"mono-tag",children:["РАУНД ",Zt(n,i.round_number)," :: ОТВЕТЫ"]}),a.jsxs("span",{className:"qnum",children:["ВОПРОС ",a.jsx("b",{children:p+1})," / ",f]})]}),a.jsxs("div",{className:`answers-layout${o?" revealed":""}`,style:{marginTop:60},children:[a.jsxs("div",{className:`answers-main${o?" revealed":""}`,style:{flex:1.4,minHeight:0},children:[!o&&a.jsxs(a.Fragment,{children:[a.jsx("p",{className:`q-text${qa(t.question_text)}`,children:t.question_text}),S.length>0&&!t.media.hidden&&a.jsx("div",{className:`q-media-grid n${Math.min(S.length,4)}${S.length>1?" eq-row":""}${S.length>4?" wrap2":""}`,style:qd(t),children:S.map((R,P)=>a.jsx(Xa,{src:st(R)},P))})]}),o&&t.answer.mode!=="match"&&t.question_text.trim()&&a.jsx("p",{className:`q-recall${qa(t.question_text)}`,children:t.question_text}),o&&a.jsxs("div",{className:`answer-block reveal-in${x?" bk-live":""}${v&&(t.answer_note??"").length<=160?" bk-shortnote":""}`,children:[e.mechanic==="rebus"?a.jsxs(a.Fragment,{children:[a.jsx(Vc,{book:v,answer:oi(t),between:w}),a.jsx(ff,{paths:S,words:[t.service.word1,t.service.word2]})]}):pf(t)?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"answer-label",children:"ПРАВИЛЬНЫЙ ОТВЕТ"}),w,mf(t,{theme:n.theme})]}):a.jsxs(a.Fragment,{children:[a.jsx(Vc,{book:v,answer:oi(t),between:w}),y.length>0&&a.jsx("div",{className:`q-media-grid answer-media n${Math.min(y.length,4)}${y.length>1?" eq-row":""}${y.length>4?" wrap2":""}${M.length?" is-own":" is-recall"}`,children:y.map((R,P)=>a.jsx(Xa,{src:st(R)},P))})]}),g&&t.answer_note&&(v?a.jsx(xf,{text:t.answer_note,className:Wc(t.answer_note).trim()}):a.jsx("div",{className:`answer-note${Wc(t.answer_note)}`,children:t.answer_note}))]})]}),!s&&a.jsxs("div",{className:"team-answers","data-n":u.length,children:[a.jsx("div",{className:"mono-tag",children:o?"ОТВЕТЫ КОМАНД":`ОТВЕТИЛИ: ${u.length}`}),u.length===0&&a.jsx("div",{style:{color:"var(--dim)"},children:"нет ответов"}),u.map(R=>{var B,z;const P=c.find(Y=>Y.id===R.team_id)??l.find(Y=>Y.id===R.team_id),O=g?R.is_correct??li(t.answer,R.answer_text):null;return n.theme==="ny_book"?a.jsxs("div",{className:"team-answer bk-ta",children:[a.jsx(Ki,{name:(P==null?void 0:P.name)??"—",ch:gf(u.length),color:P==null?void 0:P.color,icon:P==null?void 0:P.icon}),a.jsxs("span",{className:"text",children:[o?R.answer_text||"—":"• • •",R.stake!=null&&R.stake!==0&&a.jsxs("span",{style:{color:"var(--accent)",fontSize:".7em"},children:[" · ",R.stake]})]}),a.jsx("span",{className:`bk-ball is-${(B=R.answer_text)!=null&&B.trim()?O===!0?"ok":O===!1?"no":"wait":"none"}`,"aria-hidden":"true",children:a.jsx("i",{children:(z=R.answer_text)!=null&&z.trim()?O===!0?"✓":O===!1?"✗":"":""})})]},R.id):a.jsxs("div",{className:"team-answer",style:{borderLeft:`5px solid ${O===!0?"var(--ok)":O===!1?"var(--danger)":"var(--dim)"}`},children:[a.jsx("span",{className:"name",style:{color:P==null?void 0:P.color},children:(P==null?void 0:P.name)??"—"}),a.jsxs("span",{className:"text",children:[o?R.answer_text||"—":"• • •",R.stake!=null&&R.stake!==0&&a.jsxs("span",{style:{color:"var(--accent)",fontSize:".7em"},children:[" · ",R.stake]})]}),O!=null&&a.jsx("span",{className:"mark",style:{color:O?"var(--ok)":"var(--danger)"},children:O?"✓":"✗"})]},R.id)})]})]}),N]})}function Od({enabled:n,startedAt:e,seconds:t,from:i}){const s=F.useRef(i);return s.current=i,F.useEffect(()=>{if(!n||!e)return;const r=new Date(e).getTime()+t*1e3-pt(),o=s.current,c=setTimeout(()=>{Wi(o).catch(mt)},Math.max(0,r));return()=>clearTimeout(c)},[n,e,t]),null}function Bd({round:n,gameState:e,isLast:t}){const i=n.settings.autoAdvanceSec??0;return F.useEffect(()=>{if(!i||!e.timer_started_at||t)return;const r=new Date(e.timer_started_at).getTime()+(n.timer_seconds+i)*1e3,o=Math.max(500,r-pt()),c=yt(e),l=setTimeout(()=>{mi(e.question_index+1,c).catch(mt)},o);return()=>clearTimeout(l)},[e.timer_started_at,e.question_index,i]),null}function Mb({pack:n,gameState:e}){var g;const t=Ln(e.game_id),i=Zi(e.game_id),s=Yd(n,t,i),r=Kd(n,t,i),o=n.rounds.filter(h=>!h.off_scoreboard),c=Za(t,s,i,r),l=c.map(h=>h.team),[d,u]=F.useState(0);F.useEffect(()=>{if(u(0),l.length===0)return;const h=setInterval(()=>u(M=>M>=l.length?M:M+1),2200);return()=>clearInterval(h)},[l.length,e.round_number]);const f=F.useRef(null),p=qn([l.length,o.length],{shrinkBefore:f}),m=F.useMemo(()=>{const h=new Map(t.map(S=>{const y=s.get(S.id)??0,E=(r.get(S.id)??[])[e.round_number]??0;return[S.id,y-E]})),M=new Map(t.map(S=>[S.id,(r.get(S.id)??[]).slice(0,e.round_number)]));return Za(t,h,i,M).map(S=>S.team)},[t,s,r,i,e.round_number]),x=F.useRef(new Map),v=F.useRef(null);if(F.useLayoutEffect(()=>{if(n.theme!=="classic"&&n.theme!=="potter"||l.length===0||d<l.length||v.current===e.round_number||(v.current=e.round_number,!(typeof document<"u"&&document.documentElement.classList.contains("fx-force-motion"))&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;const M=new Map(m.map((y,E)=>[y.id,E]));l.forEach((y,E)=>{const b=x.current.get(y.id);if(!b)return;const w=(M.get(y.id)??E)-E;if(w===0)return;const T=b.getBoundingClientRect().height;b.style.transition="none",b.style.transform=`translateY(${w*T}px)`,b.classList.add("sb-flip"),b.offsetHeight,requestAnimationFrame(()=>{b.style.transition="",b.style.transform=""})});const S=setTimeout(()=>{x.current.forEach(y=>y.classList.remove("sb-flip"))},900);return()=>clearTimeout(S)},[d,l,m,n.theme,e.round_number]),Ct(n.theme)){const h=o.map(b=>n.rounds.indexOf(b)),M=Qp(h,e.round_number,c.map(b=>h.map(N=>(r.get(b.team.id)??[])[N]??0))),S=h.slice(0,M),y=h.some(b=>b<e.round_number),E={kind:"regular",title:"Табло",sub:`после раунда ${M} из ${o.length}`,flip:!1,cols:S.map(b=>Zt(n,b)),rows:lu(c,r,S,ci,y?{order:m.map(b=>b.id)}:void 0)};return a.jsxs(a.Fragment,{children:[a.jsx(hu,{view:E,reveal:d,flipKey:y?String(e.round_number):null}),a.jsx("div",{className:"host-actions",children:a.jsx(fn,{pack:n,gameState:e})})]})}if(n.theme==="ny_book"){const h=!((g=n.rounds[e.round_number])!=null&&g.off_scoreboard);return a.jsx(Vm,{rows:c,revealed:d,total:M=>s.get(M.team.id)??0,delta:M=>h?(r.get(M.team.id)??[])[e.round_number]??0:null,actions:a.jsx(fn,{pack:n,gameState:e})})}return a.jsxs("div",{className:"host-screen grid-bg sb-screen",children:[a.jsx("div",{className:"mono-tag",children:"ПОЛОЖЕНИЕ КОМАНД"}),a.jsx("h2",{className:"sb-title",ref:f,children:"ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ"}),a.jsx("div",{className:"sb-table-wrap",children:a.jsxs("table",{ref:p,className:`score-table${yh(l.length)}`,children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),o.map((h,M)=>a.jsxs("th",{children:["Р",M+1]},h.id)),a.jsx("th",{children:"Σ"})]})}),a.jsx("tbody",{children:l.map((h,M)=>{const S=c.find(b=>b.team.id===h.id),y=(S==null?void 0:S.place)??1,E=M>=l.length-d;return a.jsxs("tr",{ref:b=>{b?x.current.set(h.id,b):x.current.delete(h.id)},className:`sb-row${E?" is-in":" is-veiled"}${y===1?" leader":""}`,children:[a.jsxs("td",{children:[y<=3?a.jsx("span",{className:"sb-medal",children:a.jsx(eo,{theme:n.theme,place:y})}):y,(S==null?void 0:S.shared)&&a.jsx("span",{className:"sb-eq",children:"="})]}),a.jsx("td",{style:{color:h.color,fontFamily:"var(--font-display)"},children:n.theme==="ny_book"?a.jsx(Ki,{em:!0,ch:1.9,name:h.name,color:h.color,icon:h.icon}):a.jsx("span",{className:"sb-name",children:h.name})}),o.map(b=>{const N=r.get(h.id)??[];return a.jsx("td",{children:N[n.rounds.indexOf(b)]??0},b.id)}),a.jsx("td",{className:"total",children:s.get(h.id)??0})]},h.id)})})]})}),a.jsx("div",{className:"host-actions",children:a.jsx(fn,{pack:n,gameState:e})})]})}function yb({pack:n,round:e,gameState:t}){const i=e.settings.break_after_minutes??10,[s,r]=F.useState(i*60);F.useEffect(()=>{const l=t.timer_started_at?new Date(t.timer_started_at).getTime():pt(),d=()=>r(Math.max(0,Math.round(i*60-(pt()-l)/1e3)));d();const u=setInterval(d,500);return()=>clearInterval(u)},[t.timer_started_at,i]);const o=String(Math.floor(s/60)).padStart(2,"0"),c=String(s%60).padStart(2,"0");return Ct(n.theme)?a.jsxs(a.Fragment,{children:[a.jsx(ki,{view:{state:"break",clock:du(s),sub:"Антракт · скоро продолжим"},step:"break"}),a.jsx("div",{className:"host-actions",children:a.jsx(fn,{pack:n,gameState:t})})]}):a.jsxs("div",{className:"host-screen grid-bg break-screen",children:[n.theme!=="potter"&&a.jsx("div",{className:"mono-tag accent",children:"АНТРАКТ"}),a.jsx(Tn,{theme:n.theme,lines:["ПЕРЕРЫВ"]}),a.jsx(Nr,{theme:n.theme}),n.theme==="potter"&&a.jsx(Wd,{left:s,seconds:i*60,low:s<=30}),a.jsxs("div",{className:"break-timer",children:[o,":",c]}),a.jsx("div",{className:"host-actions",children:a.jsx(fn,{pack:n,gameState:t})})]})}function bb({pack:n,gameState:e}){var l,d;const[i,s]=F.useState(300);F.useEffect(()=>{const u=e.timer_started_at?new Date(e.timer_started_at).getTime():pt(),f=()=>s(Math.max(0,Math.round(5*60-(pt()-u)/1e3)));f();const p=setInterval(f,500);return()=>clearInterval(p)},[e.timer_started_at]),F.useEffect(()=>{var p,m;const u=((p=n.settings)==null?void 0:p.finale_music)??((m=n.settings)==null?void 0:m.bg_music);if(!u||document.hidden)return;const f=Kt();return f.src=st(u),f.loop=!0,f.volume=.55,f.play().catch(()=>{}),()=>{try{f.pause(),f.src=""}catch{}}},[(l=n.settings)==null?void 0:l.finale_music,(d=n.settings)==null?void 0:d.bg_music]);const r=Ln(Ct(n.theme)?e.game_id:null),o=String(Math.floor(i/60)).padStart(2,"0"),c=String(i%60).padStart(2,"0");return Ct(n.theme)?a.jsxs(a.Fragment,{children:[a.jsx(ki,{view:{state:"antic",hues:r.map(u=>An(u.color)),title:"Подводим итоги",sub:"Скоро объявим победителей",clock:du(i)},step:`antic-${r.length>0}`}),a.jsx("div",{className:"host-actions",children:a.jsx("button",{onClick:()=>void Ka(e.pack_id,!0),children:"К итогам →"})})]}):a.jsxs("div",{className:"host-screen grid-bg break-screen counting-screen",children:[a.jsx("div",{className:"mono-tag accent",children:"ПОДВОДИМ ИТОГИ"}),a.jsx(Tn,{theme:n.theme,lines:["СЧИТАЕМ","БАЛЛЫ"]}),a.jsx(Nr,{theme:n.theme}),n.theme==="potter"&&a.jsx(Wd,{left:i,seconds:5*60,low:i<=30}),a.jsxs("div",{className:"break-timer",children:[o,":",c]}),a.jsx("div",{className:"counting-sub",children:"Скоро объявим победителей"}),a.jsx("div",{className:"host-actions",children:a.jsx("button",{onClick:()=>void Ka(e.pack_id,!0),children:"К итогам →"})})]})}function wb({pack:n,gameId:e,gameState:t}){var Ge,se,H,Z,ve,Ie,Re,Ze,Ve;const i=Ln(e),s=Zi(e),r=Yd(n,i,s),o=Kd(n,i,s),c=Za(i,r,s,o),l=!!t.reveal,d=t.question_index??0,[u,f]=F.useState(!((Ge=n.settings)!=null&&Ge.show_final_cinematic));F.useEffect(()=>{var Ce,Pe;const xe=((Ce=n.settings)==null?void 0:Ce.finale_music)??((Pe=n.settings)==null?void 0:Pe.bg_music);if(!xe||document.hidden||!u)return;const fe=Kt();return fe.src=st(xe),fe.loop=!0,fe.volume=.55,fe.play().catch(()=>{}),()=>{try{fe.pause(),fe.src=""}catch{}}},[(se=n.settings)==null?void 0:se.finale_music,(H=n.settings)==null?void 0:H.bg_music,u]);const p=F.useRef(null),m=qn([c.length],{shrinkBefore:p,minScale:.3}),x=n.rounds.map((xe,fe)=>({r:xe,i:fe})).filter(xe=>!xe.r.off_scoreboard),v=x.map(({r:xe,i:fe})=>{var Ye;let Ce=null,Pe=-1/0;for(const je of i){const $e=((Ye=o.get(je.id))==null?void 0:Ye[fe])??0;$e>Pe&&(Pe=$e,Ce=je)}return{round:xe,idx:fe,team:Ce,score:Pe}}),g=3e3,h=1e4,M=v.length,S=n.theme==="ny_book";F.useEffect(()=>{if(!mp({bookFin:S,bar:l,step:d,winnerStep:M,cinematicDone:u}))return;const fe=setTimeout(()=>void ii(d+1),d===M?h:g);return()=>clearTimeout(fe)},[S,l,d,M,u]);const[y,E]=F.useState(0);F.useEffect(()=>{if(E(0),c.length===0)return;let xe=!1,fe=0,Ce;const Pe=()=>{xe||(fe+=1,E(fe),!(fe>=c.length)&&(Ce=setTimeout(Pe,Math.max(320,900-90*fe))))};return Ce=setTimeout(Pe,Math.max(320,900-90*fe)),()=>{xe=!0,clearTimeout(Ce)}},[c.length,d,l]);const b=S?xp(n,i,s):null,N=b?gp(b):"",w=F.useMemo(()=>b,[N]),T=w?_p(w,d):0,I=!!((ve=(Z=t.melody)==null?void 0:Z.fin)!=null&&ve.auto),R=Qd(),[P,O]=F.useState(null),B=F.useCallback(xe=>O({step:xe,sig:N,at:pt()}),[N]),z=t.game_id,Y=t.round_number;F.useEffect(()=>{O(null)},[T,N]),F.useEffect(()=>{if(!w||!P||P.step!==T||P.sig!==N||!u)return;const xe=vp(w,T,I);if(xe.kind!=="auto")return;const fe=Math.max(P.at,pt());let Ce,Pe=!1;const Ye=()=>{const je=bp(fe,xe.delayMs,pt());if(je>0){Ce=setTimeout(Ye,Math.min(je,1e3));return}wp(el({game_id:z,round_number:Y,question_index:d}),T+1,()=>Pe).catch(mt)};return Ce=setTimeout(Ye,Math.min(xe.delayMs,1e3)),()=>{Pe=!0,clearTimeout(Ce)}},[w,N,P,T,d,I,u,z,Y]);const X=F.useRef(0),te=Ct(n.theme);if(!u)return te?a.jsx(Am,{hues:i.map(xe=>An(xe.color)),onDone:()=>f(!0)}):a.jsx(qy,{onDone:()=>f(!0)});if(te){const xe=a.jsx("div",{className:"host-actions",children:a.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ps()},children:"⟲ Новая игра"})}),fe=x.map(je=>je.i),Ce={kind:"final",title:"Итоги игры",sub:"разбивка по раундам",flip:!1,cols:fe.map(je=>Zt(n,je)),rows:lu(c,o,fe,ci)},Pe=a.jsxs(a.Fragment,{children:[a.jsx(hu,{view:Ce,reveal:y,flipKey:null}),xe]}),Ye=()=>void ii(d+1);if(l){const je=[...new Set(c.map($=>$.place))].filter($=>$<=3).sort(($,L)=>L-$);if(d>=je.length)return Pe;const $e=new Set(je.slice(0,d+1)),rt=em(c,ci,An).filter($=>$e.has($.place));return a.jsx(ki,{view:{state:"medals",slots:rt},step:`medals-${d}`,only:je[d]-1,onClick:Ye})}if(d<M){const je=v.map($e=>({n:Zt(n,$e.idx),name:$e.round.title_lines.join(" ").replace(/\s+/g," ").trim(),team:$e.team?{name:$e.team.name,color:ci($e.team.color)}:null,pts:$e.team?$e.score:0}));return a.jsx(ki,{view:{state:"retro",cards:je,shown:d+1},step:`retro-${d}`,only:d,onClick:Ye})}if(d===M){const je=c.filter($e=>$e.place===1);return a.jsx(ki,{view:{state:"winner",names:je.map($e=>({name:$e.team.name,color:ci($e.team.color)})),sum:((Ie=je[0])==null?void 0:Ie.total)??0,hues:i.map($e=>An($e.color))},step:"winner",onClick:Ye})}return Pe}if(S&&w){const xe=el(t),fe=w.steps.length-1,Ce=Mp(w,T),Pe=yp(w,T,(P==null?void 0:P.step)===T&&P.sig===N),Ye=a.jsxs(a.Fragment,{children:[T<fe&&a.jsx("button",{className:"ghost",onClick:()=>{confirm("Пропустить анимацию и сразу показать итоговую таблицу?")&&tl({...xe,question_index:void 0},fe).catch(mt)},children:"⏭ Закончить сразу"}),Ce&&a.jsx("button",{onClick:()=>{if(Pe&&Date.now()-X.current>6e3){X.current=Date.now(),R.show("Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.");return}tl(xe,T+1).catch(mt)},children:Ce}),T>=fe&&a.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ps()},children:"⟲ Новая игра"}),a.jsx(eu,{text:R.text})]});return a.jsx(Zm,{plan:w,step:T,onDone:B,actions:Ye,teams:i.map(je=>({id:je.id,name:je.name,color:je.color,icon:je.icon}))})}const ue=["#ffd700","#ff2fa0","#00e5ff","#b6ff3c","#ff8c42"],pe=a.jsx(a.Fragment,{children:Array.from({length:5},(xe,fe)=>a.jsxs("div",{className:"fw-burst",style:{left:`${12+fe*19}%`,top:`${18+fe%3*14}%`},children:[a.jsx("span",{className:"fw-flash",style:{background:`radial-gradient(circle, ${ue[fe%ue.length]}55, transparent 70%)`,"--dur":`${2.2+fe*.3}s`,"--delay":`${fe*.45}s`}}),Array.from({length:10},(Ce,Pe)=>a.jsx("span",{className:"fw-spark",style:{background:ue[(fe+Pe)%ue.length],"--a":`${Pe*36}deg`,"--dur":`${2.2+fe*.3}s`,"--delay":`${fe*.45}s`}},Pe))]},fe))}),me=n.theme==="ny_book",be=me?` bk-fin bk-fin-v${np()}`:"",Oe=me?[...ip]:["РЕЗУЛЬТАТЫ"],ye=a.jsxs("div",{className:"fin-breakdown",children:[a.jsx("div",{className:"mono-tag",children:"РАЗБИВКА ПО РАУНДАМ"}),a.jsx("div",{className:"fin-table-wrap",children:a.jsxs("table",{ref:m,className:`fin-table${yh(c.length)}`,style:{"--half":Math.ceil(c.length/2)},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{}),a.jsx("th",{children:"Команда"}),n.rounds.map((xe,fe)=>!xe.off_scoreboard&&a.jsxs("th",{children:["Р",Zt(n,fe),me&&a.jsx("small",{className:"fin-rname",children:xe.title_lines.join(" ").replace(/\s+/g," ").trim()})]},xe.id)),a.jsx("th",{children:me?"Итого":"Σ"})]})}),a.jsx("tbody",{children:c.map(({team:xe,place:fe,shared:Ce},Pe)=>{const Ye=Pe>=c.length-y;return a.jsxs("tr",{style:{"--tc":xe.color},className:`fin-row${fe<=3?" top3":""}${fe===1?" fin-first":""}${Ye?" is-in":" is-veiled"}`,children:[a.jsxs("td",{className:"fin-pos",children:[fe<=3&&a.jsx(sc,{place:fe}),fe,Ce&&a.jsx("span",{className:"sb-eq",children:"="})]}),a.jsx("td",{style:{color:xe.color},children:n.theme==="ny_book"?a.jsx(Ki,{em:!0,ch:1.9,name:xe.name,color:xe.color,icon:xe.icon}):a.jsx("span",{className:"sb-name",children:xe.name})}),n.rounds.map((je,$e)=>{var rt;return!je.off_scoreboard&&a.jsx("td",{children:((rt=o.get(xe.id))==null?void 0:rt[$e])??0},je.id)}),a.jsx("td",{children:a.jsx("b",{children:r.get(xe.id)??0})})]},xe.id)})})]})})]});if(l){const xe=[...new Set(c.map(Pe=>Pe.place))].filter(Pe=>Pe<=3).sort((Pe,Ye)=>Ye-Pe);if(d>=xe.length)return a.jsxs("div",{className:`host-screen grid-bg fin-screen${be}`,children:[pe,a.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),a.jsx(Tn,{ref:p,theme:n.theme,lines:Oe}),ye,a.jsx("div",{className:"host-actions",children:a.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ps()},children:"⟲ Новая игра"})})]});const fe=xe[d],Ce=c.filter(Pe=>Pe.place===fe);return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:()=>void ii(d+1),children:[fe===1&&pe,a.jsx("div",{className:"mono-tag",children:"НАГРАЖДЕНИЕ"}),a.jsxs("div",{className:`fin-award p${fe}`,children:[a.jsxs("div",{className:"fin-award-place",children:[fe," МЕСТО"]}),a.jsx("div",{className:"fin-award-medal",children:a.jsx(eo,{theme:n.theme,place:fe})}),Ce.length>0?Ce.map(Pe=>me?a.jsxs("div",{className:"fin-award-name bk-aw",children:[Pe.team.icon&&a.jsx(fi,{className:"bk-aw-mark",icon:Pe.team.icon,color:Pe.team.color}),Pe.team.name]},Pe.team.id):a.jsx("div",{className:"fin-award-name",style:{color:Pe.team.color},children:Pe.team.name},Pe.team.id)):a.jsx("div",{className:"fin-award-name",children:"—"})]})]})}if(d<M){const xe=v[d];return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:()=>void ii(d+1),children:[a.jsx("div",{className:"mono-tag",children:"ВСПОМИНАЕМ ИГРУ"}),a.jsxs("div",{className:"fin-slide",children:[a.jsxs("div",{className:"fin-slide-round",children:["Раунд ",Zt(n,xe.idx)," · ",xe.round.title_lines.join(" ")]}),a.jsx("div",{className:"fin-slide-label",children:"лучший результат"}),me&&xe.team?a.jsxs("div",{className:"fin-slide-team bk-aw",children:[xe.team.icon&&a.jsx(fi,{className:"bk-aw-mark",icon:xe.team.icon,color:xe.team.color}),xe.team.name]}):a.jsx("div",{className:"fin-slide-team",style:{color:(Re=xe.team)==null?void 0:Re.color},children:((Ze=xe.team)==null?void 0:Ze.name)??"—"})]}),a.jsx("div",{className:"fin-progress",children:a.jsx("i",{style:{animationDuration:"3s"}})},d),a.jsx("div",{className:"fin-dots",children:v.map((fe,Ce)=>a.jsx("span",{className:Ce===d?"on":""},Ce))})]})}if(d===M){const xe=c.filter(fe=>fe.place===1);return a.jsxs("div",{className:"host-screen grid-bg fin-screen",onClick:()=>void ii(d+1),children:[pe,a.jsx("div",{className:"mono-tag",children:xe.length>1?"ПОБЕДИТЕЛИ ИГРЫ":"ПОБЕДИТЕЛЬ ИГРЫ"}),a.jsxs("div",{className:"fin-award p1",children:[a.jsx("div",{className:"fin-award-medal",children:a.jsx(eo,{theme:n.theme,place:1})}),xe.length>0?xe.map(fe=>me?a.jsxs("div",{className:"fin-award-name bk-aw",children:[fe.team.icon&&a.jsx(fi,{className:"bk-aw-mark",icon:fe.team.icon,color:fe.team.color}),fe.team.name]},fe.team.id):a.jsx("div",{className:"fin-award-name",style:{color:fe.team.color},children:fe.team.name},fe.team.id)):a.jsx("div",{className:"fin-award-name",children:"—"}),a.jsx("div",{className:"fin-award-score",children:((Ve=xe[0])==null?void 0:Ve.total)??0})]}),a.jsx("div",{className:"fin-progress",children:a.jsx("i",{style:{animationDuration:"10s"}})},"w")]})}return a.jsxs("div",{className:`host-screen grid-bg fin-screen${be}`,children:[pe,a.jsx("div",{className:"mono-tag",children:"ИТОГИ ИГРЫ"}),a.jsx(Tn,{ref:me?p:void 0,theme:n.theme,lines:Oe}),ye,a.jsx("div",{className:"host-actions",children:a.jsx("button",{onClick:()=>{confirm("Начать новую игру?")&&ps()},children:"⟲ Новая игра"})})]})}export{kb as HostScreen,cb as stopAllMedia};
