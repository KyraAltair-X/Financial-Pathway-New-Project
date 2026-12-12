/* ===================== Ledger & Legacy v4.0 — animasi idle & animasi setiap kegiatan ===================== */
const ACT={
 commute:{cap:'Berangkat kerja',mv:'run',bg:'#8fd0ff',props:[['🚗','drive'],['🏢','far']]},
 work:{cap:'Mengerjakan berkas…',mv:'type',bg:'#f3efe6',props:[['💻','desk'],['📄','fly1'],['📄','fly2'],['✅','pop']]},
 meet:{cap:'Rapat dengan klien',mv:'talk',bg:'#e8eef3',two:true,props:[['💬','bub1'],['📊','bub2']]},
 court:{cap:'Sidang & perundingan',mv:'talk',bg:'#3b2a1a',two:true,props:[['⚖️','pop'],['🔨','bang']]},
 study:{cap:'Belajar mandiri',mv:'think',bg:'#f6f0e2',props:[['📖','desk'],['✏️','scribble'],['💡','pop']]},
 class:{cap:'Kelas malam',mv:'hand',bg:'#f3efe6',props:[['🧑‍🏫','left'],['📝','desk'],['💡','pop']]},
 read:{cap:'Membaca buku',mv:'think',bg:'#efe2c9',props:[['📘','desk'],['📄','flip'],['🧠','pop']]},
 gym:{cap:'Olahraga',mv:'run',bg:'#dfe9f5',props:[['🏋️','desk'],['💦','drop1'],['💦','drop2'],['💪','pop']]},
 rest:{cap:'Istirahat',mv:'lie',bg:'#2a3355',props:[['🛋️','desk'],['💤','z1'],['💤','z2']]},
 sleep:{cap:'Tidur nyenyak…',mv:'lie',bg:'#121a3a',props:[['🛏️','desk'],['🌙','far'],['💤','z1'],['💤','z2'],['⭐','twinkle']]},
 eat:{cap:'Makan',mv:'bob',bg:'#fff1dc',props:[['🍜','desk'],['♨️','steam'],['🥢','chop']]},
 social:{cap:'Ngobrol santai',mv:'talk',bg:'#ffe3ec',two:true,props:[['💞','pop'],['💬','bub1'],['☕','desk']]},
 network:{cap:'Networking',mv:'talk',bg:'#e9e3ff',two:true,props:[['🤝','pop'],['✨','twinkle'],['🥂','desk']]},
 shop:{cap:'Belanja',mv:'hop',bg:'#fff4d6',props:[['🛍️','desk'],['🪙','coin1'],['🪙','coin2']]},
 teach:{cap:'Mengajar & seminar',mv:'hand',bg:'#141c2b',props:[['🎤','desk'],['👏','crowd1'],['👏','crowd2'],['✨','twinkle']]},
 write:{cap:'Menulis',mv:'type',bg:'#f6f0e2',props:[['🖋️','scribble'],['📜','desk'],['✨','pop']]},
 invest:{cap:'Memantau investasi',mv:'think',bg:'#0f1d4c',props:[['📈','rise'],['💹','pop']]},
 quest:{cap:'Menjalankan quest',mv:'run',bg:'#e3f3df',props:[['📍','bounce'],['🗺️','desk']]},
 game:{cap:'Mini-game',mv:'hop',bg:'#1d1035',props:[['🕹️','desk'],['⭐','twinkle'],['⚡','pop']]},
 dress:{cap:'Ganti perlengkapan',mv:'spin',bg:'#14254f',props:[['✨','twinkle'],['👔','pop']]},
 decor:{cap:'Menata rumah',mv:'hop',bg:'#f2efe8',props:[['🛋️','pop'],['✨','twinkle']]},
 loot:{cap:'Hadiah!',mv:'hop',bg:'#2a0f1a',props:[['🎁','pop'],['✨','twinkle'],['🎉','coin1']]},
 celebrate:{cap:'Perayaan!',mv:'hop',bg:'#2a0f1a',props:[['🎉','pop'],['🥳','coin1'],['✨','twinkle']]},
 lunch:{cap:'Istirahat siang',mv:'bob',bg:'#fff1dc',props:[['🍱','desk'],['♨️','steam']]},
 nap:{cap:'Power nap',mv:'lie',bg:'#2a3355',props:[['💤','z1'],['💤','z2']]}};
let ACT_T=null,ACT_LAST=0;
function actFX(kind,o){try{o=o||{};const A=ACT[kind];if(!A||!S)return;if(typeof reduceMotion==='function'&&reduceMotion())return;const now=Date.now();if(now-ACT_LAST<500&&!o.force)return;ACT_LAST=now;
  const st=$('#stage');if(!st)return;let el=document.getElementById('actfx40');if(el)el.remove();el=document.createElement('div');el.id='actfx40';
  const me=chibi(lookOf('me'),{ex:A.mv==='lie'?'neutral':'smile'});const two=A.two?'<div class="ac-ch ac-b mv-talk2">'+chibi(o.look||genLookCached(kind),{ex:'smile'})+'</div>':'';
  el.innerHTML='<div class="ac-card" style="--abg:'+A.bg+'"><div class="ac-sc"><div class="ac-ch ac-a mv-'+A.mv+'">'+me+'</div>'+two+A.props.map((p,i)=>'<span class="ac-p ap-'+p[1]+'" style="animation-delay:'+(i*0.12)+'s">'+p[0]+'</span>').join('')+'</div><div class="ac-cap">'+esc(o.cap||A.cap)+'</div></div>';
  el.onclick=()=>el.remove();st.appendChild(el);clearTimeout(ACT_T);ACT_T=setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),320);},o.ms||1650);}catch(e){}}
const _glc={};function genLookCached(k){return _glc[k]||(_glc[k]=genLook());}
/* ---------- kaitan ke kegiatan ---------- */
(function hooks40(){
  const W=(name,fn)=>{if(typeof window[name]!=='function')return;const o=window[name];window[name]=function(){try{fn.apply(this,arguments);}catch(e){}return o.apply(this,arguments);};};
  W('goWork',()=>{if(!isSat())actFX('commute');});
  W('doTask',t=>{if(!t||S.hours<t.hours)return;actFX({kepatuhan:'work',konsultasi:'meet',pendampingan:'meet',litigasi:'court'}[t.type]||'work',{look:t.look});});
  W('doEve',id=>{const m={rest:'rest',gym:'gym',net:'network',sj_artikel:'write',sj_konten:'write',sj_mengajar:'teach',sj_seminar:'teach',sj_dosen:'teach',sj_saksi:'court'};if(m[id])actFX(m[id]);});
  W('classDay',()=>actFX('class'));W('selfStudySubj',()=>actFX('study'));W('hangout',()=>actFX('social'));W('lunchHang',()=>actFX('eat'));W('rqDo',()=>actFX('quest'));W('runMini',()=>actFX('game'));
  W('pjWork',()=>actFX('write'));W('eventScene',()=>actFX('teach'));W('jobApply',()=>actFX('meet'));W('lootModal',()=>actFX('loot'));
  W('lunchAct',a=>{actFX(/nap|tidur/.test(String(a))?'nap':/makan|kantin|pantry|lunch/.test(String(a))?'eat':/belanja|shop/.test(String(a))?'shop':'lunch');});
  W('sleep',()=>actFX('sleep',{ms:1400}));
  W('foundEntity',()=>actFX('celebrate'));
  const pg=SFX.page;if(pg)SFX.page=function(){actFX('read');return pg.apply(this,arguments);};
  const mi=MENUS.inv;if(mi)MENUS.inv=function(){const r=mi.apply(this,arguments);actFX('invest',{ms:1100});return r;};
  const dr=window.dRun;if(dr)window.dRun=function(t){try{const D=t&&t.data&&S.dsp[t.data.dsp];const s=D&&STG[D.stage];if(s&&!(D.dom==='bc'))actFX(s.lit?'court':'meet',{look:D.look});}catch(e){}return dr.apply(this,arguments);};})();
/* ---------- CSS: idle + kegiatan ---------- */
(function animCSS40(){const st=document.createElement('style');st.textContent=
 /* idle: kedip mata, napas, goyang halus untuk semua karakter */
 '.char svg .eyes{transform-box:fill-box;transform-origin:50% 55%;animation:blink40 4.6s infinite}.char:nth-child(2) svg .eyes{animation-delay:1.7s}.char:nth-child(3) svg .eyes{animation-delay:3.1s}@keyframes blink40{0%,93%,100%{transform:scaleY(1)}95.5%{transform:scaleY(.08)}}'+
 '.char:not(.center) svg{animation:sway40 6s ease-in-out infinite}.char.right svg{animation-delay:-2s}@keyframes sway40{50%{transform:rotate(-.5deg) translateY(.5%)}}'+
 '.chibi .cb-body{animation:cbIdle 2.4s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}@keyframes cbIdle{50%{transform:translateY(-1.5px) scaleY(1.012)}}'+
 '.chibi .cb-ring{animation:cbRing 2s ease-in-out infinite}@keyframes cbRing{50%{opacity:.4}}'+
 /* kartu kegiatan */
 '#actfx40{position:absolute;left:50%;top:8%;transform:translateX(-50%);width:min(62%,330px);z-index:40;pointer-events:auto;animation:acIn .28s cubic-bezier(.2,1.4,.4,1) both}#actfx40.out{animation:acOut .3s ease-in forwards}@keyframes acIn{from{transform:translate(-50%,-14px) scale(.85);opacity:0}}@keyframes acOut{to{transform:translate(-50%,-10px) scale(.92);opacity:0}}'+
 '.ac-card{background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--abg) 85%,#fff),var(--abg));border:3px solid #ffd765;border-radius:18px;box-shadow:0 10px 30px #0008;overflow:hidden}'+
 '.ac-sc{position:relative;height:130px}.ac-ch{position:absolute;bottom:6px;width:64px}.ac-ch svg{width:100%;height:auto}.ac-a{left:24%}.ac-b{right:14%;transform:scaleX(-1)}'+
 '.ac-cap{background:#0b1638;color:#ffe9a8;font-weight:900;text-align:center;font-size:13px;padding:4px 6px;letter-spacing:.3px}'+
 '.mv-type{animation:mvType .22s ease-in-out infinite}@keyframes mvType{50%{transform:translateY(2px)}}'+
 '.mv-run{animation:mvRun .34s ease-in-out infinite}@keyframes mvRun{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-10px) rotate(3deg)}}'+
 '.mv-talk{animation:mvTalk .6s ease-in-out infinite}.ac-b.mv-talk2{animation:mvTalk2 .6s ease-in-out infinite}@keyframes mvTalk{50%{transform:translateY(-3px) rotate(-2deg)}}@keyframes mvTalk2{50%{transform:scaleX(-1) translateY(-3px) rotate(-2deg)}}'+
 '.mv-think{animation:mvThink 1.4s ease-in-out infinite}@keyframes mvThink{50%{transform:rotate(-4deg)}}'+
 '.mv-hand{animation:mvHand .5s ease-in-out infinite}@keyframes mvHand{50%{transform:translateY(-6px)}}'+
 '.mv-lie{bottom:30px;left:28%;transform:rotate(-90deg);animation:mvLie 2s ease-in-out infinite}@keyframes mvLie{50%{transform:rotate(-90deg) translateX(2px) scaleY(1.04)}}'+
 '.mv-bob{animation:mvTalk .5s ease-in-out infinite}.mv-hop{animation:mvHop .45s cubic-bezier(.3,1.6,.5,1) infinite}@keyframes mvHop{50%{transform:translateY(-14px)}}'+
 '.mv-spin{animation:mvSpin .9s ease-in-out infinite}@keyframes mvSpin{50%{transform:rotateY(180deg)}}'+
 '.ac-p{position:absolute;font-size:24px;filter:drop-shadow(0 2px 2px #0006)}'+
 '.ap-desk{left:52%;bottom:10px;font-size:30px}.ap-far{right:8%;top:10px;font-size:26px;opacity:.85}.ap-left{left:4%;bottom:12px;font-size:30px}'+
 '.ap-drive{left:-20%;bottom:6px;font-size:30px;animation:apDrive 1.6s linear forwards}@keyframes apDrive{to{left:110%}}'+
 '.ap-fly1,.ap-fly2{left:58%;bottom:40px;animation:apFly 1.1s ease-out infinite}.ap-fly2{animation-delay:.5s!important}@keyframes apFly{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(50px,-70px) rotate(40deg);opacity:0}}'+
 '.ap-pop{right:12%;top:14px;animation:apPop .9s cubic-bezier(.2,1.8,.4,1) infinite}@keyframes apPop{0%{transform:scale(.2);opacity:0}40%{transform:scale(1.25);opacity:1}100%{transform:scale(1);opacity:1}}'+
 '.ap-bub1{left:30%;top:6px;animation:apBub 1.2s ease-in-out infinite}.ap-bub2{right:22%;top:10px;animation:apBub 1.2s ease-in-out .6s infinite}@keyframes apBub{0%,100%{transform:scale(.6);opacity:0}30%,70%{transform:scale(1);opacity:1}}'+
 '.ap-bang{left:50%;top:20px;transform-origin:80% 80%;animation:apBang .5s ease-in infinite}@keyframes apBang{0%{transform:rotate(-40deg)}60%{transform:rotate(10deg)}100%{transform:rotate(-40deg)}}'+
 '.ap-scribble{left:56%;bottom:30px;animation:apScr .35s ease-in-out infinite}@keyframes apScr{50%{transform:translate(6px,3px) rotate(10deg)}}'+
 '.ap-flip{left:58%;bottom:22px;animation:apFlip .8s ease-in-out infinite}@keyframes apFlip{50%{transform:rotateY(180deg)}}'+
 '.ap-drop1,.ap-drop2{left:40%;top:30px;font-size:16px;animation:apDrop .8s ease-in infinite}.ap-drop2{left:30%;animation-delay:.4s!important}@keyframes apDrop{to{transform:translateY(40px);opacity:0}}'+
 '.ap-z1,.ap-z2{left:48%;top:30px;font-size:18px;animation:apZ 1.6s ease-out infinite}.ap-z2{animation-delay:.8s!important}@keyframes apZ{0%{transform:translate(0,0) scale(.6);opacity:0}30%{opacity:1}100%{transform:translate(30px,-40px) scale(1.2);opacity:0}}'+
 '.ap-steam{left:54%;bottom:40px;font-size:18px;animation:apZ 1.2s ease-out infinite}.ap-chop{left:62%;bottom:30px;animation:apScr .4s ease-in-out infinite}'+
 '.ap-coin1,.ap-coin2{right:20%;top:6px;animation:apCoin 1s ease-in infinite}.ap-coin2{right:34%;animation-delay:.5s!important}@keyframes apCoin{0%{transform:translateY(-10px) rotateY(0);opacity:0}30%{opacity:1}100%{transform:translateY(60px) rotateY(360deg);opacity:0}}'+
 '.ap-crowd1,.ap-crowd2{bottom:4px;font-size:20px;animation:apPop .6s ease-in-out infinite}.ap-crowd1{left:6%}.ap-crowd2{right:6%;animation-delay:.3s!important}'+
 '.ap-twinkle{right:8%;top:8px;animation:apTw 1s ease-in-out infinite}@keyframes apTw{50%{transform:scale(1.5) rotate(20deg);opacity:.4}}'+
 '.ap-rise{left:54%;bottom:10px;font-size:32px;animation:apRise 1.4s ease-out infinite}@keyframes apRise{0%{transform:translateY(20px) scale(.7);opacity:0}50%{opacity:1}100%{transform:translateY(-20px) scale(1.1)}}'+
 '.ap-bounce{left:60%;top:16px;animation:mvHop .5s cubic-bezier(.3,1.6,.5,1) infinite}'+
 '@media (prefers-reduced-motion:reduce){#actfx40{display:none}.char svg .eyes,.char svg,.chibi .cb-body{animation:none!important}}';document.head.appendChild(st);})();
