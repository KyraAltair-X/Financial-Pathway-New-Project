/* ===================== Ledger & Legacy v5.0 — inti: migrasi, rarity 7 tingkat, bingkai, radar, pembahasan ujian, laporan soal ===================== */
/* ---------- 1. Rarity 7 tingkat (Unique di antara Epic dan Legendary) ---------- */
const R7=['common','uncommon','rare','epic','unique','legendary','mythic'];
// penetapan ulang rarity karakter bawaan (indeks v5: 0 C · 1 U · 2 R · 3 E · 4 Un · 5 L · 6 M)
// v6.1 (29 Nov 2026): Mythic khusus Rival & Arky (lihat docs/desain/RIVALITAS.md); piramida rarity dirapikan agar tier lebih tinggi selalu lebih sedikit.
// Karakter penting 40: C8 U8 R8 E6 Un6 L4 (+ Rival & Arky Mythic). Karakter spesial 90: C22 U21 R16 E14 Un11 L6.
const R5_MAP={clara:4,margaret:4,surya:4,benny:4,ayu:4,gunawan:4,halim:5,dirga:5,kirana:5,ratu:5,
  kapten:4,bella:4,ines:4,fatma:4,kartika:4,puspa:4,amara:4,harun:4,kurniawan:4,dewanti:4,veronika:4,alicia:5,aurel:5,baskoro:5,elena:5,naomi:5,samudra:5,
  sumi:0,rahmat:0,anto:0};
function packLegacy(p){const v=(p&&p.manifest&&p.manifest.minEngineVersion)||'0';return cmpVer(v,'5.0.0')<0;}
function r5Shift(p){if(!p)return;const leg=packLegacy(p);['ics','specials'].forEach(k=>(p[k]||[]).forEach(x=>{if(x._r5)return;x._r5=1;if(leg&&Number.isInteger(x.rar)&&x.rar>=4)x.rar+=1;}));}
const _buildReg50=buildRegistry;buildRegistry=function(){try{[CORE,CORE2,CORE3,CORE31,CORE32,CORE33,CORE34,CORE35,CORE40,CORE50,CORE60,...((S&&S.packs)||[])].forEach(r5Shift);}catch(e){}
  _buildReg50.apply(this,arguments);
  try{const fix=d=>{if(!d)return;if(R5_MAP[d.id]!=null&&!d._r5x){d.rar=R5_MAP[d.id];d._r5x=1;}if(d.look){d.look.rar=d.rar;if(d.look.sig&&d.rar!=null)d.look.sig.aura=RAR_C[CR[d.rar]]||d.look.sig.aura;}};
    [ICS,typeof ICS_LOCK!=='undefined'?ICS_LOCK:new Map(),SPECIALS].forEach(M=>M.forEach(fix));}catch(e){console.warn(e);}};

/* ---------- 2. Migrasi save v4.0 → v5.0 ---------- */
function v50Fields(o){o.flags=o.flags||{};o.settings=o.settings||{};const s=o.settings;if(s.rmotion==null)s.rmotion=false;if(s.tsize==null)s.tsize=1;
  if(!o.flags.v50){o.flags.v50=1;o.flags.v50from=o.flags.v40?'4.0':o.flags.v35?'3.5':'3.x';}
  o.reports=o.reports||[];o.notif=o.notif||{seen:0};o.edu50=o.edu50||{loa:{},campus:{},cool:{}};o.shop50=o.shop50||{seen:{}};
  if(!o.flags.r50){o.flags.r50=1;const up=v=>Number.isInteger(v)&&v>=4?v+1:v;
    try{if(o.proj){(o.proj.items||[]).forEach(x=>x.r=up(x.r));(o.proj.hist||[]).forEach(x=>x.r=up(x.r));}}catch(e){}
    try{const ents=(o.biz&&o.biz.ents)||{};for(const id in ents){const e=ents[id];for(const k in (e.lpj||{}))e.lpj[k].L=up(e.lpj[k].L);}}catch(e){}
    try{if(o.jobs&&o.jobs.list)o.jobs.list.forEach(j=>j.rar=up(j.rar));if(o.emp&&o.emp.rar!=null){o.emp.rar=up(o.emp.rar);o.emp.salm=JOB_SALM[o.emp.rar]||o.emp.salm;}}catch(e){}
    try{const core=['bed','desk','lamp','shelf','fridge','sofa','ac','coffee','kitchen','gym','plant','theater','art','study','spa','smart','piano','pool'];
      if(o.home40){o.home40.inv.forEach(it=>{const m=/^fn_([a-z]+)_([0-9])$/.exec(it.id||'');if(m&&core.includes(m[1])&&+m[2]>=4)it.id='fn_'+m[1]+'_'+(+m[2]+1);});}
      if(o.flags.furnNew)o.flags.furnNew.forEach(x=>{x.r=up(x.r);const m=/^fn_([a-z]+)_([0-9])$/.exec(x.id||'');if(m&&core.includes(m[1])&&+m[2]>=4)x.id='fn_'+m[1]+'_'+(+m[2]+1);});}catch(e){}}
  return o;}
(function hook50(){const f=v34Fields;v34Fields=function(o){const r=f(o)||o;v50Fields(r);return r;};})();

/* ---------- 3. Gaya: Mythic prismatik, bingkai bertingkat, mode kurangi gerakan ---------- */
const MYTH_GRAD='linear-gradient(120deg,#ff7ad9,#ffb020,#4ade80,#4fd1ff,#8f7bff,#ff7ad9)';
(function css50(){const st=document.createElement('style');st.textContent=
 '.r-myth{background:'+MYTH_GRAD+'!important;background-size:300% 100%!important;color:#fff!important;border-color:transparent!important;text-shadow:0 1px 1px #0009;animation:myS 3s linear infinite}'+
 '.rtag.r-myth{color:#fff}.r-myth-t{background:'+MYTH_GRAD+';background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:900;animation:myS 3s linear infinite}@keyframes myS{to{background-position:300% 0}}'+
 /* bingkai karakter: makin tinggi makin mewah */
 '.uqf{overflow:visible}.uqf.rf-common{box-shadow:0 0 0 1px #8a93a3 inset;background:radial-gradient(circle at 50% 72%,#8a93a322,transparent 72%)}.uqf.rf-common::after{display:none}'+
 '.uqf.rf-uncommon{box-shadow:0 0 0 1.5px var(--uc) inset;border-radius:10px}.uqf.rf-uncommon::before{content:"";position:absolute;inset:-2px;border-radius:12px;background:conic-gradient(from 45deg,var(--uc) 0 8%,transparent 8% 25%,var(--uc) 25% 33%,transparent 33% 50%,var(--uc) 50% 58%,transparent 58% 75%,var(--uc) 75% 83%,transparent 83%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;padding:2px;pointer-events:none}'+
 '.uqf.rf-rare{box-shadow:0 0 0 2px var(--uc) inset,0 0 0 4px #0b1430 inset,0 0 0 5px color-mix(in srgb,var(--uc) 60%,transparent) inset,0 0 8px color-mix(in srgb,var(--uc) 50%,transparent)}'+
 '.uqf.rf-epic{box-shadow:0 0 0 2px var(--uc) inset,0 0 12px var(--uc)}.uqf .gem{position:absolute;width:9px;height:9px;transform:rotate(45deg);background:radial-gradient(circle at 35% 35%,#fff,var(--uc) 45%,#2a0f45);border:1px solid #fff8;z-index:3;pointer-events:none}'+
 '.uqf .gem.a{top:-4px;left:-4px}.uqf .gem.b{top:-4px;right:-4px}.uqf .gem.c{bottom:-4px;left:-4px}.uqf .gem.d{bottom:-4px;right:-4px}'+
 '.uqf.rf-unique{box-shadow:0 0 0 2px var(--uc) inset,0 0 0 4px #2a0710 inset,0 0 14px var(--uc)}.uqf .orn{position:absolute;inset:-6px;pointer-events:none;z-index:3}'+
 '.uqf.rf-legendary{box-shadow:0 0 0 2.5px #ffcf6e inset,0 0 0 4px #5a3300 inset,0 0 16px #ff9f43}.uqf.rf-legendary .shine{position:absolute;inset:0;border-radius:12px;overflow:hidden;pointer-events:none}.uqf.rf-legendary .shine::before{content:"";position:absolute;top:-20%;left:-60%;width:40%;height:140%;background:linear-gradient(100deg,transparent,#fff7,transparent);transform:skewX(-18deg);animation:shn 3.2s ease-in-out infinite}@keyframes shn{60%,100%{left:130%}}'+
 '.uqf.rf-mythic{animation:none!important;box-shadow:0 0 18px #ff7ad9aa,0 0 26px #4fd1ff66}.uqf.rf-mythic::before{content:"";position:absolute;inset:-3px;border-radius:14px;padding:3px;background:'+MYTH_GRAD+';background-size:300% 300%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:myS 3s linear infinite;pointer-events:none;z-index:2}'+
 '.uqf.rf-mythic::after{background:'+MYTH_GRAD+'!important;background-size:300% 100%!important;animation:myS 3s linear infinite!important;color:#fff!important}'+
 '.uqf .spk{position:absolute;font-size:9px;z-index:4;pointer-events:none;animation:spk 2.2s ease-in-out infinite}.uqf .spk.s1{top:8%;left:-6px}.uqf .spk.s2{top:40%;right:-7px;animation-delay:.7s}.uqf .spk.s3{bottom:10%;left:-5px;animation-delay:1.4s}@keyframes spk{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.15)}}'+
 '.uqf[data-rl]::after{z-index:5}'+
 /* kartu reveal Unique & Mythic */
 '#rrv.r-unique .rc .face{border-color:#ff4d6d!important;box-shadow:0 0 30px #ff4d6d}#rrv.r-mythic .rc .face{border-image:'+MYTH_GRAD+' 1;box-shadow:0 0 34px #ff7ad9,0 0 50px #4fd1ff88}'+
 /* kurangi gerakan */
 'body.rm50 *,body.rm50 *::before,body.rm50 *::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition:none!important}'+
 /* laporan soal & pilihan terpilih */
 '.rep50{background:none;border:1px dashed #5a6aa8;color:#9fb0dd;border-radius:8px;font-size:11.5px;padding:3px 8px;margin-top:6px;cursor:pointer}.rep50:hover{color:#ffd65a;border-color:#ffd65a}'+
 '.opt.sel50{outline:2px solid #ffd65a;outline-offset:1px}.rv50{margin:8px 0;padding:8px;border-radius:10px;background:#0b1430;border:1px solid #2f4699;font-size:12.5px}.rv50 .ok{color:#4ade80}.rv50 .no{color:#ff6b81}';
 document.head.appendChild(st);})();
/* ornamen bingkai: dipasang setelah portret dirender */
const FR_ORN={
 unique:'<svg class="orn" viewBox="0 0 76 104" preserveAspectRatio="none"><g fill="none" stroke="#ff8fa3" stroke-width="1.4"><path d="M2 18 Q2 2 18 2"/><path d="M58 2 Q74 2 74 18"/><path d="M2 86 Q2 102 18 102"/><path d="M58 102 Q74 102 74 86"/><path d="M6 10 q6 -2 8 4 q-6 2 -8 -4z" fill="#ff4d6d"/><path d="M70 10 q-6 -2 -8 4 q6 2 8 -4z" fill="#ff4d6d"/><path d="M6 94 q6 2 8 -4 q-6 -2 -8 4z" fill="#ff4d6d"/><path d="M70 94 q-6 2 -8 -4 q6 -2 8 4z" fill="#ff4d6d"/></g></svg>',
 legendary:'<svg class="orn" viewBox="0 0 76 104" preserveAspectRatio="none"><g fill="#ffcf6e" stroke="#7a4300" stroke-width=".8"><path d="M28 4 l4 -4 l3 4 l3 -4 l3 4 l3 -4 l4 4 l-2 5 h-16z"/><circle cx="38" cy="2" r="1.6" fill="#fff6c8"/><path d="M0 14 l6 -6 l2 8z"/><path d="M76 14 l-6 -6 l-2 8z"/><path d="M0 90 l6 6 l2 -8z"/><path d="M76 90 l-6 6 l-2 -8z"/></g></svg>',
 mythic:'<svg class="orn" viewBox="0 0 76 104" preserveAspectRatio="none"><defs><linearGradient id="mg50" x1="0" x2="1"><stop offset="0" stop-color="#ff7ad9"/><stop offset=".5" stop-color="#4fd1ff"/><stop offset="1" stop-color="#ffb020"/></linearGradient></defs><g fill="url(#mg50)" stroke="#fff" stroke-width=".6"><path d="M26 6 l4 -6 l4 5 l4 -5 l4 5 l4 -5 l4 6 l-3 5 h-18z"/><path d="M-2 30 q-6 -14 6 -22 q-2 10 4 16 q-6 0 -10 6z"/><path d="M78 30 q6 -14 -6 -22 q2 10 -4 16 q6 0 10 6z"/><path d="M-2 80 q-6 14 6 22 q-2 -10 4 -16 q-6 0 -10 -6z"/><path d="M78 80 q6 14 -6 22 q2 -10 -4 -16 q6 0 10 -6z"/></g><circle cx="38" cy="3" r="2" fill="#fff"/></svg>'};
function frameDeco(root){(root||document).querySelectorAll('.uqf[class*="rf-"]:not([data-o5])').forEach(el=>{el.dataset.o5=1;const r=(el.className.match(/rf-([a-z]+)/)||[])[1];if(!r)return;let h='';
  if(r==='epic'||r==='unique'||r==='legendary'||r==='mythic')h+='<i class="gem a"></i><i class="gem b"></i>'+(r!=='epic'?'<i class="gem c"></i><i class="gem d"></i>':'');
  if(FR_ORN[r])h+=FR_ORN[r];if(r==='legendary')h+='<span class="shine"></span>';if(r==='mythic')h+='<span class="spk s1">✦</span><span class="spk s2">✧</span><span class="spk s3">✦</span>';
  el.insertAdjacentHTML('beforeend',h);});}
new MutationObserver(()=>{try{frameDeco();}catch(e){}}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});

/* ---------- 4. Radar segi 8: tanpa titik yang menutupi bentuk, dengan zoom otomatis ---------- */
let RADAR_ZOOM=true;
radar40=function(vals){const n=STAT8.length,W=320,H=330,cx=W/2,cy=H/2,R=Math.min(W,H)/2-50;const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];};
  const mx=Math.max(...STAT8.map(k=>vals[k]||0));const top=RADAR_ZOOM?Math.min(100,Math.max(40,Math.ceil((mx+4)/20)*20)):100;const rings=Math.round(top/20);
  let g='<defs><radialGradient id="rg50" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#ffe27a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a59" stop-opacity=".28"/></radialGradient></defs>';
  g+='<polygon points="'+STAT8.map((k,i)=>pt(i,R+14).join(',')).join(' ')+'" fill="#0f1d4c" stroke="#3a56b8" stroke-width="2"/>';
  for(let ring=rings;ring>=1;ring--){const r=R*ring/rings,gk=SG[ring-1];g+='<polygon points="'+STAT8.map((k,i)=>pt(i,r).join(',')).join(' ')+'" fill="'+SG_C[gk]+'" fill-opacity="'+(ring%2?.06:.025)+'" stroke="'+SG_C[gk]+'" stroke-opacity=".5" stroke-width="1"/>';
    const [lx,ly]=pt(0,r);g+='<text x="'+(lx+4)+'" y="'+(ly+3)+'" font-size="9.5" font-weight="900" fill="'+SG_C[gk]+'">'+gk+'</text>';}
  STAT8.forEach((k,i)=>{const [x,y]=pt(i,R);g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(159,176,221,.25)"/>';});
  const pv=STAT8.map((k,i)=>pt(i,R*Math.max(0.015,Math.min(1,(vals[k]||0)/top))));
  g+='<polygon class="rd40" points="'+pv.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="url(#rg50)" stroke="#ffd65a" stroke-width="1.8" stroke-linejoin="round"/>';
  STAT8.forEach((k,i)=>{const [lx,ly]=pt(i,R+30);const x=sgOf(vals[k]);g+='<text x="'+lx.toFixed(1)+'" y="'+(ly-3).toFixed(1)+'" text-anchor="middle" font-size="12.5" font-weight="800" fill="#eef3ff">'+k+'</text><text x="'+lx.toFixed(1)+'" y="'+(ly+11).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="900" fill="'+x.c+'">'+x.g+' '+x.p+'</text>';});
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:'+W+'px;display:block;margin:0 auto" role="img" aria-label="Radar delapan stat bergrade C sampai SS">'+g+'</svg>'+
    '<div style="text-align:center;margin-top:4px"><button class="btn sm ghost" id="rz50">'+(RADAR_ZOOM?'🔍 Skala diperbesar sampai grade '+SG[rings-1]+' · tampilkan skala penuh':'🔎 Skala penuh C–SS · perbesar')+'</button></div>';};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#rz50');if(b){RADAR_ZOOM=!RADAR_ZOOM;try{MENUS.stat();}catch(x){}}});

/* ---------- 5. Kuis & ujian: tanpa ketukan ganda, pembahasan lengkap (skenario + jawabanmu + kunci) ---------- */
runQuiz=function(cfg,done){const st={i:0,ans:{},end:Date.now()+cfg.qs.length*cfg.secPerQ*1000,lock:0};const order=cfg.qs.map(q=>({q,opts:shuffle(q.o.map((x,k)=>({x,k})))}));
  const r=()=>{const it=order[st.i];const left=Math.max(0,Math.round((st.end-Date.now())/1000));
    P('<div class="box"><h3><span>'+esc(cfg.title)+' · '+(st.i+1)+'/'+order.length+'</span><span id="tm" style="color:var(--red)">⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</span></h3>'+(it.q.sc?'<div class="mut">'+esc(it.q.sc)+'</div>':'')+(it.q.clue?'<div class="clue">'+esc(it.q.clue)+'</div>':'')+'<b>'+esc(it.q.q)+'</b>'+
      it.opts.map((o,k)=>'<button class="opt '+(st.ans[st.i]===o.k?'sel50':'')+((it.q.strike||[]).includes(o.k)?' elim':'')+'" data-k="'+o.k+'"><b>'+'ABCDE'[k]+'.</b>'+esc(o.x)+'</button>').join('')+calcHTML()+
      '<div class="row sp" style="margin-top:8px"><button class="btn sm ghost" id="pv" '+(st.i?'':'disabled')+'>◀</button><span class="mut">Terjawab '+Object.keys(st.ans).length+'/'+order.length+'</span>'+(st.i<order.length-1?'<button class="btn sm" id="nx">▶</button>':'<button class="btn sm green" id="sb">Kirim & selesai</button>')+'</div></div>');
    bindCalc($('#panel'));st.shown=Date.now();
    on('.opt',e=>{if(Date.now()-st.shown<300||st.lock)return;const k=+e.dataset.k;st.ans[st.i]=k;document.querySelectorAll('#panel .opt').forEach(b=>b.classList.toggle('sel50',b===e));
      if(st.i<order.length-1){st.lock=1;setTimeout(()=>{st.lock=0;st.i++;r();},380);}else r();});
    on('#pv',()=>{st.i--;r();});on('#nx',()=>{st.i++;r();});on('#sb',fin);};
  const fin=()=>{clearInterval(QT);QT=null;let ok=0;order.forEach((it,k)=>{if(st.ans[k]===it.q.a)ok++;});const score=Math.round(ok/order.length*100);(score>=60?SFX.lv:SFX.bad)();cfg.after&&cfg.after(order,st.ans);done(score,order,st.ans);};
  clearInterval(QT);QT=setInterval(()=>{const left=Math.max(0,Math.round((st.end-Date.now())/1000));const e=$('#tm');if(e)e.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0)fin();},500);r();};
examReview=function(order,ans){return '<details><summary>Pembahasan ('+order.length+' soal) — ketuk untuk membuka</summary>'+order.map((it,k)=>{const q=it.q;const mine=ans[k];const ok=mine===q.a;
    const ex=q.c?q.c.explanation:q.f?(q.f.f||''):(q.fx||'');const src=q.c?(q.c.legalBasis||[]).join('; '):q.f?(q.f.src||''):'';
    return '<div class="rv50"><b>'+(ok?'<span class="ok">✅</span>':'<span class="no">❌</span>')+' Soal '+(k+1)+'</b>'+(q.sc?'<div class="mut" style="margin:3px 0">'+esc(q.sc)+'</div>':'')+'<div><b>'+esc(q.q)+'</b></div>'+
      '<div style="margin-top:3px">Jawabanmu: <b class="'+(ok?'ok':'no')+'">'+(mine==null?'— (tidak dijawab)':esc(q.o[mine]))+'</b></div>'+(ok?'':'<div>Kunci: <b class="ok">'+esc(q.o[q.a])+'</b></div>')+
      '<div class="mut" style="margin-top:3px">'+esc(ex)+(src?'<br><i>'+esc(src)+'</i>':'')+'</div>'+repBtn({src:'ujian',sc:q.sc||'',q:q.q,o:q.o,a:q.a,mine,ex,basis:src,id:q.c?(q.c.tplId||q.c.id):q.f?q.f.id:''})+'</div>';}).join('')+'</details>';};

/* kuis kelas/malam dengan tombol laporan & skenario di pembahasan */
v3Quiz=function(cfg,done){const items=cfg.items.filter(Boolean);let i=0,ok=0,expertWrong=0;
  const step=()=>{if(i>=items.length){done&&done(ok,items.length,expertWrong);return;}const f=items[i];const opts=shuffle(f.o.map((x,k)=>({x,k})));const kind=f.kind||'fact';
    const known=kind==='fact'?S.clues[f.id]:kind==='gen'?((S.tplm||{})[f.tpl]||{}).ok:kind==='tv'?S.notes.some(n=>n.p===f.prog&&n.f===f.f&&n.ok):0;
    P('<div class="box"><h3><span>'+esc(cfg.title)+' · '+(i+1)+'/'+items.length+'</span>'+gBadge(f.g||'C')+'</h3>'+(cfg.sub?'<div class="mut">'+esc(cfg.sub)+'</div>':'')+(known?'<div class="clue">📌 '+(kind==='gen'?'Kamu pernah menangani kasus serupa':'Sudah ada di catatanmu')+'</div>':'')+(f.sc?'<div class="mut" style="margin:4px 0">'+esc(f.sc)+'</div>':'')+'<b>'+esc(f.q)+'</b>'+opts.map((o,k)=>'<button class="opt" data-k="'+o.k+'"><b>'+'ABCD'[k]+'.</b>'+esc(o.x)+'</button>').join('')+(kind==='gen'?calcHTML():'')+'<div id="fb"></div></div>');
    if(kind==='gen')bindCalc($('#panel'));const shown=Date.now();
    on('.opt',e=>{if(Date.now()-shown<300)return;const k=+e.dataset.k;const right=k===0;document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(+b.dataset.k===0)b.classList.add('good');else if(b===e)b.classList.add('bad');});
      const ex=!right&&cfg.penalty!==false&&kind!=='tv'&&f.topic&&isExpert(f);if(right){ok++;SFX.ok();}else{SFX.bad();if(ex){expertWrong++;shake();}}
      if(kind==='tv')S.notes.push({p:f.prog,f:f.f,ok:right});else itemNote(f,right);
      const good=kind==='tv'?'Tepat! 📒 Dicatat di catatan kelas.':kind==='gen'?'Tepat! 📌 Kasus serupa akan lebih mudah di ujian.':'Tepat! 📌 Dicatat sebagai clue ujian.';
      $('#fb').innerHTML='<div class="item" style="margin-top:6px">'+(right?'<b style="color:var(--green)">'+good+'</b>':ex?'<b style="color:var(--red)">Seharusnya kamu sudah menguasai ini.</b> <span class="mut">Kesalahan sebagai praktisi '+gBadge(GRADES[Math.max(0,pGradeRaw())])+' berdampak pada reputasi.</span>':'<b style="color:var(--orange)">Belum tepat, wajar karena masih belajar.</b> <span class="mut">Tidak ada penalti.'+(kind==='fact'?' Fakta masuk daftar review.':'')+'</span>')+
        (right?'':'<div style="margin-top:4px">Jawabanmu: <b style="color:#ff6b81">'+esc(f.o[k])+'</b><br>Kunci: <b style="color:#4ade80">'+esc(f.o[0])+'</b></div>')+'<div class="mut" style="margin-top:4px">'+esc(f.f)+'<br><i>'+esc(f.src||'')+'</i></div>'+repBtn({src:cfg.title||'kuis',sc:f.sc||'',q:f.q,o:f.o,a:0,mine:k,ex:f.f,basis:f.src||'',id:f.tpl||f.id||''})+'</div><button class="btn gold" id="nx" style="width:100%;margin-top:6px">Lanjut</button>';
      on('#nx',()=>{i++;step();});save();});};step();};

/* ---------- 6. Laporan soal (untuk penguji & pemain) ---------- */
const REPQ=new Map();let REPN=0;
function repBtn(p){const k='q'+(++REPN);REPQ.set(k,p);if(REPQ.size>300){const f=REPQ.keys().next().value;REPQ.delete(f);}return '<button class="rep50" data-rep="'+k+'">🚩 Laporkan soal ini</button>';}
function repOpen(k){const p=REPQ.get(k);if(!p||!S)return;const R=['Kunci jawaban salah','Penjelasan bertentangan dengan kunci','Soal ambigu / kurang informasi','Dasar hukum tidak cocok','Lainnya'];
  modal('<h3>🚩 Laporkan soal</h3><div class="mut" style="margin-bottom:6px">'+(p.sc?esc(p.sc)+'<br>':'')+'<b>'+esc(p.q)+'</b><br>Jawabanmu: '+esc(p.mine==null?'—':p.o[p.mine])+' · Kunci: '+esc(p.o[p.a])+'</div>'+
    R.map((r,i)=>'<label class="row" style="margin:3px 0"><input type="radio" name="rr5" value="'+i+'" '+(i?'':'checked')+'> '+esc(r)+'</label>').join('')+'<textarea id="rn5" class="txt" rows="3" placeholder="Catatan (mis. pasal yang benar)" style="width:100%;margin-top:6px"></textarea>'+
    '<div class="mut" style="font-size:11px;margin-top:4px">Laporan disimpan di perangkat ini. Salin semua laporan dari ⚙️ Pengaturan → Laporan soal, lalu kirim ke pengembang.</div><button class="btn gold" id="rs5" style="width:100%;margin-top:6px">Simpan laporan</button><button class="btn ghost" id="rx5" style="width:100%">Batal</button>');
  on('#rx5',closeModal);on('#rs5',()=>{const sel=document.querySelector('input[name=rr5]:checked');S.reports.push({t:Date.now(),day:S.day,v:ENGINE_VERSION,why:R[sel?+sel.value:0],note:($('#rn5').value||'').slice(0,500),src:p.src,id:p.id,sc:p.sc,q:p.q,o:p.o,key:p.o[p.a],mine:p.mine==null?null:p.o[p.mine],ex:p.ex,basis:p.basis});if(S.reports.length>200)S.reports.shift();save();closeModal();toast('🚩 Laporan tersimpan ('+S.reports.length+')');});}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rep]');if(b){e.preventDefault();e.stopPropagation();repOpen(b.dataset.rep);}},true);
function reportsText(){return (S.reports||[]).map((r,i)=>'#'+(i+1)+' ['+r.why+'] '+(r.id||'')+' · hari '+r.day+' · v'+r.v+'\n'+(r.sc?'Skenario: '+r.sc+'\n':'')+'Soal: '+r.q+'\nOpsi: '+r.o.join(' | ')+'\nKunci: '+r.key+' · Jawaban pemain: '+(r.mine||'—')+'\nPembahasan: '+r.ex+(r.basis?'\nDasar: '+r.basis:'')+(r.note?'\nCatatan: '+r.note:'')).join('\n\n');}
/* laporan dari layar konsultasi */
let LASTCASE50=null;const _konsul50=runKonsultasi;runKonsultasi=function(t){try{LASTCASE50={c:getCase(t)};}catch(e){LASTCASE50=null;}return _konsul50.apply(this,arguments);};
new MutationObserver(()=>{const c=LASTCASE50&&LASTCASE50.c;if(!c)return;const p=$('#panel');if(!p||p.querySelector('.rep50'))return;const good=p.querySelector('.opt.good');if(!good||!p.querySelector('.opt[disabled]'))return;
  const bad=p.querySelector('.opt.bad');const ids=c.options.map(o=>o.id);const a=ids.indexOf(c.correct);const mine=bad?ids.indexOf(bad.dataset.o):a;const host=p.querySelector('.verdict')||good.parentElement;
  if(host)host.insertAdjacentHTML('afterend',repBtn({src:'konsultasi',sc:c.scenario,q:c.question,o:c.options.map(o=>o.text),a,mine,ex:c.explanation,basis:(c.legalBasis||[]).join('; '),id:c.tplId||c.id}));}).observe(document.getElementById('panel')||document.body,{childList:true,subtree:true});
