/* ===================== TaxPro Story v3.5 — Animasi ala VN / Phoenix Wright ===================== */
(function animCSS(){const st=document.createElement('style');st.textContent=
 /* karakter: masuk, berganti ekspresi, kaget, marah, senang, berpikir */
 '.char.a-in-l{animation:aInL .38s cubic-bezier(.2,1.3,.4,1) both}.char.a-in-r{animation:aInR .38s cubic-bezier(.2,1.3,.4,1) both}.char.a-in-c{animation:aInC .34s ease-out both}'+
 '@keyframes aInL{from{transform:translateX(-60%);opacity:0}}@keyframes aInR{from{transform:translateX(60%);opacity:0}}@keyframes aInC{from{transform:translate(-50%,8%) scale(.94);opacity:0}}'+
 '.char.a-pop svg{animation:aPop .26s ease-out}@keyframes aPop{40%{transform:scale(1.045) translateY(-2%)}}'+
 '.char.a-jolt svg{animation:aJolt .45s}@keyframes aJolt{10%{transform:translate(-8px,-6px) scale(1.06)}30%{transform:translate(7px,2px)}50%{transform:translate(-5px,-2px)}70%{transform:translate(3px,1px)}}'+
 '.char.a-mad svg{animation:aMad .5s}@keyframes aMad{20%,60%{transform:translateX(-4px) rotate(-1deg)}40%,80%{transform:translateX(4px) rotate(1deg)}}'+
 '.char.a-hop svg{animation:aHop .5s}@keyframes aHop{30%{transform:translateY(-6%)}55%{transform:translateY(0)}75%{transform:translateY(-2%)}}'+
 '.char .a-bub{position:absolute;top:2%;right:6%;background:#fff;color:#223;border-radius:14px;padding:0 8px;font-weight:900;font-size:16px;animation:aBub 1.2s ease-in-out infinite}@keyframes aBub{50%{transform:translateY(-4px)}}'+
 '.char svg{transform-origin:50% 100%}.char.center svg{animation:sway 7s ease-in-out infinite}@keyframes sway{50%{transform:rotate(.6deg) translateY(.4%)}}'+
 /* dialog */
 '#dlg.a-show{animation:dlgUp .25s ease-out}@keyframes dlgUp{from{transform:translateY(18px);opacity:.2}}#dlg .nm.a-nm{animation:nmPop .3s cubic-bezier(.2,1.6,.4,1)}@keyframes nmPop{from{transform:scale(.3) rotate(-8deg)}}'+
 /* latar: crossfade */
 '#bgfade{position:absolute;inset:0;pointer-events:none;animation:bgOut .45s ease-out forwards}#bgfade svg{width:100%;height:100%}@keyframes bgOut{to{opacity:0}}'+
 /* garis kecepatan & kilat untuk cut-in */
 '#fx .speed{position:absolute;inset:-20%;background:repeating-conic-gradient(from 0deg,#ffffff00 0deg 6deg,#ffffff55 6deg 7deg);animation:spd .9s linear both;mask:radial-gradient(circle,transparent 18%,#000 45%);-webkit-mask:radial-gradient(circle,transparent 18%,#000 45%)}@keyframes spd{0%{transform:rotate(0) scale(1.4);opacity:0}15%{opacity:1}100%{transform:rotate(25deg) scale(1);opacity:0}}'+
 /* partikel */
 '.ptc{position:absolute;pointer-events:none;font-size:16px;animation:ptc 1.1s ease-out forwards;z-index:30}@keyframes ptc{to{transform:translate(var(--dx),var(--dy)) rotate(var(--rt));opacity:0}}'+
 '.cf{position:absolute;top:-4%;width:7px;height:11px;pointer-events:none;animation:cfall var(--t) linear forwards;z-index:30}@keyframes cfall{to{transform:translate(var(--dx),115vh) rotate(720deg)}}'+
 /* panel & menu */
 '#panel.a-stg>.box,#panel.a-stg>.item,#panel.a-stg>.opt,#panel.a-stg>details,#panel.a-stg>.row{animation:rise .32s ease-out both}@keyframes rise{from{transform:translateY(12px);opacity:0}}'+
 '#panel.a-stg .grid3 .hub{animation:hubIn .35s cubic-bezier(.2,1.4,.4,1) both}@keyframes hubIn{from{transform:scale(.6);opacity:0}}'+
 '.hub{transition:transform .12s}.hub:active{transform:scale(.93)}.hub .dot{animation:dotP 1.1s ease-in-out infinite}@keyframes dotP{50%{transform:scale(1.5);box-shadow:0 0 8px var(--red)}}'+
 '.btn{transition:transform .1s,filter .1s}.btn:active:not([disabled]){transform:scale(.95);filter:brightness(1.2)}.opt{transition:transform .12s,background .2s}.opt:active:not([disabled]){transform:scale(.98)}'+
 '#mbody>.box.a-mpop{animation:mPop .24s cubic-bezier(.2,1.4,.4,1)}@keyframes mPop{from{transform:scale(.86) translateY(10px);opacity:0}}'+
 '.chip.a-up{animation:chUp .7s}.chip.a-dn{animation:chDn .7s}@keyframes chUp{30%{background:#1f7a45;transform:scale(1.12)}}@keyframes chDn{30%{background:#7a1f2a;transform:scale(1.08)}}'+
 '.bar i{transition:width .6s cubic-bezier(.2,1,.4,1)}.verdict{animation:vIn .45s cubic-bezier(.2,1.6,.4,1)}@keyframes vIn{from{transform:scale(2.2) rotate(-8deg);opacity:0}}.stamp{animation:stampIn .5s cubic-bezier(.2,1.8,.4,1)}@keyframes stampIn{from{transform:scale(3) rotate(-25deg);opacity:0}}'+
 /* kilau rarity */
 '#rrv{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:#04081acc;animation:fadeIn .2s}@keyframes fadeIn{from{opacity:0}}'+
 '#rrv .rc{width:150px;height:200px;border-radius:16px;position:relative;transform-style:preserve-3d;animation:rFlip .9s cubic-bezier(.3,1.3,.4,1) .15s both}@keyframes rFlip{0%{transform:rotateY(180deg) scale(.6)}60%{transform:rotateY(-12deg) scale(1.08)}100%{transform:rotateY(0) scale(1)}}'+
 '#rrv .rc .face{position:absolute;inset:0;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:radial-gradient(circle at 50% 35%,var(--rc),#0b1430 75%);border:3px solid var(--rc);box-shadow:0 0 28px var(--rc),0 0 60px var(--rc);color:#fff;font-weight:900;text-shadow:0 2px 4px #000}'+
 '#rrv .rc .face b{font-size:22px;letter-spacing:1px}#rrv .rc .face i{font-size:44px;font-style:normal;animation:rBob 1.4s ease-in-out infinite}@keyframes rBob{50%{transform:translateY(-6px) scale(1.06)}}'+
 '#rrv .rays{position:absolute;width:520px;height:520px;background:repeating-conic-gradient(from 0deg,var(--rc) 0deg 8deg,transparent 8deg 20deg);opacity:.35;border-radius:50%;animation:rRay 6s linear infinite;mask:radial-gradient(circle,#000 20%,transparent 65%);-webkit-mask:radial-gradient(circle,#000 20%,transparent 65%)}@keyframes rRay{to{transform:rotate(360deg)}}'+
 '#rrv.r-mythic .face{background:linear-gradient(135deg,#ff4d6d,#ffb020,#4ade80,#4f9dff,#c084fc,#ff4d6d);background-size:300% 300%;animation:rMyth 2s linear infinite}@keyframes rMyth{to{background-position:300% 0}}#rrv .tap{position:absolute;bottom:12%;color:#cfe0ff;font-size:12px;animation:bob .9s infinite}'+
 /* penonton seminar */
 '#crowd{position:absolute;left:0;right:0;bottom:0;height:24%;pointer-events:none;display:flex;justify-content:space-around;align-items:flex-end;z-index:5}#crowd span{width:9%;height:70%;border-radius:50% 50% 8px 8px;background:#0a0f20;animation:cBob 1.3s ease-in-out infinite}#crowd span:nth-child(odd){animation-delay:.35s;height:62%}@keyframes cBob{50%{transform:translateY(-6%)}}'+
 /* debu ambient */
 '#amb{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}#amb i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.0;animation:mote var(--t) linear infinite;animation-delay:var(--d)}@keyframes mote{10%{opacity:.35}90%{opacity:.25}to{transform:translate(var(--dx),-120px);opacity:0}}';
 document.head.appendChild(st);})();
const reduceMotion=()=>!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function animEl(el,cls){if(!el||reduceMotion())return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);el.addEventListener('animationend',()=>el.classList.remove(cls),{once:true});}
/* ---------- 1. Karakter di dialog & panggung ---------- */
let _lastSpk=null,_lastCharSig='';
const _say35=say;say=function(lines,done){_lastSpk=null;const L2=(lines||[]).filter(Boolean).map(L=>{if(!L||L.w==='narr')return L;const f=L.fx;return Object.assign({},L,{fx:()=>{try{charAnim(L);}catch(e){}f&&f();}});});
  const r=_say35(L2,done);const b=$('#dlg');animEl(b,'a-show');return r;};
function charAnim(L){const el=document.querySelector('#chars .char');if(!el)return;const nm=document.querySelector('#dlg .nm');
  if(_lastSpk!==L.w){const pos=L.pos||'center';animEl(el,/left/.test(pos)?'a-in-l':/right/.test(pos)?'a-in-r':'a-in-c');if(nm)animEl(nm,'a-nm');_lastSpk=L.w;}else animEl(el,'a-pop');
  const ex=L.ex||'talk';if(ex==='shock'){animEl(el,'a-jolt');speedFx();}else if(ex==='angry'){animEl(el,'a-mad');}else if(ex==='smile'||ex==='smirk'){if(Math.random()<0.5)animEl(el,'a-hop');}
  else if(ex==='think'){el.insertAdjacentHTML('beforeend','<span class="a-bub">…</span>');}}
const _setChars35=setChars;setChars=function(list){_setChars35(list);const sig=(list||[]).map(c=>(c.w||'?')+(c.pos||'')).join('|');if(sig!==_lastCharSig){_lastCharSig=sig;document.querySelectorAll('#chars .char').forEach((el,i)=>{const p=el.className;setTimeout(()=>animEl(el,/left/.test(p)?'a-in-l':/right/.test(p)?'a-in-r':'a-in-c'),i*90);});}};
function speedFx(){if(reduceMotion())return;const fx=$('#fx');const d=document.createElement('div');d.className='speed';fx.appendChild(d);setTimeout(()=>d.remove(),900);}
/* ---------- 2. Latar berganti dengan crossfade ---------- */
let _bgSig='';const _setBg35=setBg;setBg=function(svg){const sig=(svg||'').length+':'+(svg||'').slice(0,60)+(svg||'').slice(-60);const bg=$('#bg');
  if(sig!==_bgSig&&_bgSig&&bg&&!reduceMotion()){const old=document.getElementById('bgfade');if(old)old.remove();const d=document.createElement('div');d.id='bgfade';d.innerHTML=bg.innerHTML;bg.parentNode.insertBefore(d,bg.nextSibling);setTimeout(()=>d.remove(),500);}
  _bgSig=sig;return _setBg35(svg);};
/* ---------- 3. Cut-in, partikel, konfeti ---------- */
const _cutin35=cutin;cutin=function(text,col,cb){_cutin35(text,col,cb);speedFx();if(col==='#ffe27a'||/LULUS|PROMOSI|BERDIRI|BARU|FIRMA|LEVEL/.test(text))confetti(46);};
function stageXY(){const s=$('#stage').getBoundingClientRect();return{w:s.width,h:s.height};}
function animBurst(kind,n,x,y){if(reduceMotion())return;const st=$('#stage');const W=stageXY();n=n||18;const em=kind==='coin'?['🪙','💰','✨']:kind==='heart'?['💖','💞','✨']:['✨','⭐','💫'];
  for(let i=0;i<n;i++){const p=document.createElement('span');p.className='ptc';p.textContent=pick(em);p.style.left=(x!=null?x:W.w/2)+'px';p.style.top=(y!=null?y:W.h*0.45)+'px';const a=Math.random()*Math.PI*2,r=50+Math.random()*90;
    p.style.setProperty('--dx',Math.cos(a)*r+'px');p.style.setProperty('--dy',Math.sin(a)*r-30+'px');p.style.setProperty('--rt',(Math.random()*360)+'deg');p.style.animationDelay=(Math.random()*0.12)+'s';st.appendChild(p);setTimeout(()=>p.remove(),1400);}}
function confetti(n){if(reduceMotion())return;const st=$('#stage');const W=stageXY();const C=['#ff4d6d','#ffb020','#4ade80','#4f9dff','#c084fc','#ffe27a'];
  for(let i=0;i<(n||40);i++){const c=document.createElement('i');c.className='cf';c.style.left=(Math.random()*W.w)+'px';c.style.background=pick(C);c.style.setProperty('--t',(1.4+Math.random()*1.2)+'s');c.style.setProperty('--dx',(Math.random()*80-40)+'px');c.style.animationDelay=(Math.random()*0.4)+'s';st.appendChild(c);setTimeout(()=>c.remove(),3200);}}
const _floater35=floater;floater=function(text,color){_floater35(text,color);if(/^\+.*Rp/.test(text||''))animBurst('coin',10);else if(/^\+/.test(text||''))animBurst('spark',6);};
/* ---------- 4. Kartu rarity (hasil proyek, karakter baru) ---------- */
function rarReveal(r,cb){r=clamp(r||0,0,6);const c=CR[r];const st=$('#stage');const old=document.getElementById('rrv');if(old)old.remove();
  const ic=['⚪','🟢','🔷','🟣','🔴','🟠','🌈'][r];const d=document.createElement('div');d.id='rrv';d.className='r-'+c;d.style.setProperty('--rc',RAR_C[c]);
  d.innerHTML='<div class="rays"></div><div class="rc"><div class="face"><i>'+ic+'</i><b>'+RAR_N[c].toUpperCase()+'</b><span style="font-size:11px">'+'★'.repeat(r+1)+'</span></div></div><div class="tap">ketuk untuk lanjut</div>';st.appendChild(d);
  try{SFX.quest&&SFX.quest();}catch(e){}if(r>=3)setTimeout(()=>{shake();animBurst('spark',22+r*4);},700);if(r>=4)setTimeout(()=>confetti(30+r*10),800);
  let done=false;const fin=()=>{if(done)return;done=true;d.remove();cb&&cb();};setTimeout(()=>{d.onclick=fin;},500);setTimeout(fin,r>=5?3400:r>=4?2900:2400);}
/* ---------- 5. Penonton seminar ---------- */
function crowdFx(on){const st=$('#stage');const old=document.getElementById('crowd');if(old)old.remove();if(!on||reduceMotion())return;const d=document.createElement('div');d.id='crowd';d.innerHTML='<span></span>'.repeat(9);st.appendChild(d);
  let k=0;const iv=setInterval(()=>{if(!document.getElementById('crowd')){clearInterval(iv);return;}if(k++%3===0)animBurst('spark',3,Math.random()*stageXY().w,stageXY().h*0.8);},700);}
/* ---------- 6. Panel, modal, HUD ---------- */
const _P35=P;P=function(html,keep){const old=typeof _pSig34!=='undefined'?_pSig34:'';const r=_P35(html,keep);const now=typeof _pSig34!=='undefined'?_pSig34:'';const p=$('#panel');
  if(now!==old&&!reduceMotion()){p.classList.remove('a-stg');void p.offsetWidth;p.classList.add('a-stg');[...p.children].forEach((c,i)=>{c.style.animationDelay=Math.min(i,8)*0.045+'s';});[...p.querySelectorAll('.grid3 .hub')].forEach((h,i)=>{h.style.animationDelay=(0.05+i*0.025)+'s';});setTimeout(()=>p.classList.remove('a-stg'),900);}return r;};
const _modal35=modal;modal=function(html,keep){const was=!$('#modal').classList.contains('hidden');const r=_modal35(html,keep);if(!was){const b=$('#mbody>.box');animEl(b,'a-mpop');}return r;};
let _lastMoney=null;const _hud35b=hud;hud=function(){_hud35b();if(!S)return;const mc=document.querySelector('#hud .chip.money');if(!mc)return;const e=entCur();const val=e?e.money:S._p?S._p.money:S.money;const key=(e?e.id:'me');
  if(_lastMoney&&_lastMoney.k===key&&_lastMoney.v!==val&&!reduceMotion()){const from=_lastMoney.v,to=val,pre=(S.track==='own'&&S.biz)?(e?'🏦 ':'👛 '):'';animEl(mc,to>from?'a-up':'a-dn');const t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/600);const v=from+(to-from)*(1-Math.pow(1-k,3));if(!mc.isConnected)return;mc.textContent=pre+fmtRp(k>=1?to:Math.round(v));if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);}
  _lastMoney={k:key,v:val};};
/* ---------- 7. Debu ambient di panggung ---------- */
(function ambient(){const st=$('#stage');if(!st||document.getElementById('amb')||reduceMotion())return;const d=document.createElement('div');d.id='amb';
  d.innerHTML=Array.from({length:14},()=>'<i style="left:'+Math.round(Math.random()*100)+'%;top:'+Math.round(40+Math.random()*55)+'%;--t:'+(7+Math.random()*7).toFixed(1)+'s;--d:-'+(Math.random()*8).toFixed(1)+'s;--dx:'+Math.round(Math.random()*60-30)+'px"></i>').join('');st.insertBefore(d,st.children[1]||null);})();
