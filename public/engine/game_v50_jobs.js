/* ===================== v5.0 — Hak menerima/menolak pekerjaan, materialitas, delegasi & auto-delegasi ===================== */
/* Berlaku untuk praktik sendiri & badan usaha (track 'own'). Karyawan tetap wajib mengerjakan semua tugas dari kantor. */
const MAT_N=['🪙 Receh','Kecil','Sedang','Besar'],MAT_C=['#8f9bbd','#6fc3ff','#ffd65a','#ff9f43'];
(function css50j(){const st=document.createElement('style');st.textContent=
 '.of5{border-color:#c9a227!important;background:linear-gradient(#1c1a0a,#101a3d)}.of5 .oc{padding:8px;border-radius:10px;background:#0b1430;border:1px solid #2a3f86;margin:6px 0}.of5 .oc .row{gap:6px}.mat5{display:inline-block;padding:1px 7px;border-radius:9px;font-size:11px;font-weight:800;color:#111;background:var(--mc)}'+
 '.of5 .tg{display:flex;align-items:center;gap:6px;font-size:12px;margin-top:4px}.dl5{font-size:11px;color:#7cf0c0}';document.head.appendChild(st);})();
function offersOn(){return !!(S&&S.track==='own'&&!SIM);}
function ctxId(){const e=entCur();return e?e.id:'me';}
function offersArr(id){S.off50=S.off50||{};return S.off50[id]||(S.off50[id]=[]);}
function offersOf(id){if(!S||S.track!=='own'||!S.off50)return [];return (S.off50[id]||[]).filter(t=>t.offer&&t.offer.exp>=S.day);}
function ctxTopG(id){const e=id&&id!=='me'&&S.biz&&S.biz.ents?S.biz.ents[id]:null;return Math.max(pGradeI(),e&&typeof entG==='function'?entG(e):0);}
function taskMat(t,id){const g=gI(t.grade);const top=Math.max(g,ctxTopG(id));const r=GMULT[g]/GMULT[top];return r<=0.07?0:r<=0.2?1:r<=0.5?2:3;}
function feeEst(t){try{return Math.round(FEE[t.type]*GMULT[gI(t.grade)]*feeMult()/1e4)*1e4;}catch(e){return 0;}}
function hasPos(id,p){const e=S.biz&&S.biz.ents&&S.biz.ents[id];return !!(e&&e.staff.some(s=>staffPos(e,s)>=p));}
function posName(id,p){const e=S.biz.ents[id];const s=e.staff.filter(x=>staffPos(e,x)>=p).sort((a,b)=>staffPos(e,b)-staffPos(e,a))[0];return s?(BIZ_T[e.t].pos[staffPos(e,s)]+' '+s.name):'';}
function autoFlag(k,id){S.flags[k]=S.flags[k]||{};return S.flags[k][id]!==false;}
function dspRelease(t,why){try{if(t.data&&t.data.dsp&&S.dsp&&S.dsp[t.data.dsp]&&!S.dsp[t.data.dsp].done)S.dsp[t.data.dsp].done=why;}catch(e){}}
/* tugas baru dari genTasks menjadi "permintaan" yang menunggu jawaban */
const _gen50=genTasks;genTasks=function(){const made=_gen50.apply(this,arguments)||[];try{if(!offersOn())return made;const id=ctxId();const L=offersArr(id);
  made.forEach(t=>{const i=S.tasks.indexOf(t);if(i<0||t.by)return;S.tasks.splice(i,1);t.offer={exp:S.day+1,dur:Math.max(1,t.due-S.day),day:S.day};L.push(t);});
  while(L.length>8){const x=L.shift();dspRelease(x,'tolak');}
  autoTriage(id);}catch(e){console.warn('offers',e);}return made;};
function offersExpire(){if(!S||!S.off50)return 0;let n=0;for(const id in S.off50){S.off50[id]=S.off50[id].filter(t=>{if(t.offer&&t.offer.exp>=S.day)return true;dspRelease(t,'lepas');n++;return false;});}return n;}
function offerAccept(id,t,quiet){const L=offersArr(id);const i=L.indexOf(t);if(i<0)return false;L.splice(i,1);t.due=S.day+(t.offer?t.offer.dur:2);t.acc=S.day;delete t.offer;
  withEnt(id,()=>S.tasks.push(t));S.cnt.offAcc=(S.cnt.offAcc||0)+1;if(!quiet)SFX.ok();return true;}
function offerDecline(id,t){const L=offersArr(id);const i=L.indexOf(t);if(i<0)return false;L.splice(i,1);dspRelease(t,'tolak');if(t.partner&&ICS.get(t.partner))addAff(t.partner,-3,true);S.cnt.offDec=(S.cnt.offDec||0)+1;return true;}
/* Direktur menyaring permintaan; Manajer mendistribusikan tugas ke staf */
function autoTriage(id){if(id==='me'||!hasPos(id,6)||!autoFlag('autoTri',id))return;const e=S.biz.ents[id];let a=0,d=0;
  offersArr(id).slice().forEach(t=>{const can=(t.type==='kepatuhan'||t.type==='konsultasi')&&e.staff.some(s=>gI(s.grade)>=gI(t.grade));const m=taskMat(t,id);
    if(can||m>=2){offerAccept(id,t,true);a++;}else{offerDecline(id,t);d++;}});
  if(a||d)setTimeout(()=>toast('🧭 '+posName(id,6)+' menyaring permintaan: '+a+' diterima, '+d+' ditolak sopan'),400);}
function autoDelegate(){const id=ctxId();if(id==='me'||!hasPos(id,4)||!autoFlag('autoDel',id))return 0;const e=S.biz.ents[id];let n=0;
  S.tasks.filter(t=>!t.done&&!t.by&&(t.type==='kepatuhan'||t.type==='konsultasi')&&taskMat(t,id)<=2).sort((a,b)=>a.due-b.due).forEach(t=>{
    const s=S.staff.filter(x=>!x.busy&&gI(x.grade)>=gI(t.grade)).sort((a,b)=>staffChance(b,t)-staffChance(a,t))[0];if(s){s.busy=true;t.by=s.id;n++;}});
  if(n){save();toast('📤 '+posName(id,4)+' mendistribusikan '+n+' tugas ke staf');}return n;}
/* kotak permintaan di inbox kantor */
const _office50=office;office=function(){_office50.apply(this,arguments);try{if(!offersOn())return;offersExpire();const id=ctxId();if(autoDelegate())return office();
  const L=offersOf(id);const box=document.querySelector('#panel .box');if(!box)return;const e=id!=='me'?S.biz.ents[id]:null;
  const card=(t,i)=>{const m=taskMat(t,id);const fee=feeEst(t);const fit=e&&(t.type==='kepatuhan'||t.type==='konsultasi')&&e.staff.some(s=>gI(s.grade)>=gI(t.grade));
    return '<div class="oc"><div class="row sp"><b>'+(ICON[t.type]||'📄')+' '+esc(t.title)+'</b>'+gBadge(t.grade)+'</div><div class="mut">'+esc((t.client||{}).name||'Klien')+' · '+t.hours+' jam kerja · tenggat '+(t.offer?t.offer.dur:2)+' hari setelah diterima'+(fee?' · fee ~'+fmtRp(fee):'')+'</div>'+
      '<div class="row sp" style="margin-top:4px"><span><span class="mat5" style="--mc:'+MAT_C[m]+'">'+MAT_N[m]+'</span>'+(fit?' <span class="dl5">bisa didelegasikan</span>':'')+(t.offer&&t.offer.exp<=S.day?' <span class="mut" style="color:var(--orange)">jawab hari ini</span>':'')+'</span><span class="row"><button class="btn sm ghost" data-od5="'+i+'">✖ Tolak</button><button class="btn sm green" data-oa5="'+i+'">✔ Terima</button></span></div></div>';};
  const tog=(k,lab,p)=>e&&hasPos(id,p)?'<label class="tg"><input type="checkbox" class="sw5" data-tg5="'+k+'" '+(autoFlag(k,id)?'checked':'')+'><span>'+lab+' · '+esc(posName(id,p))+'</span></label>':'';
  const hint=e?(hasPos(id,6)?'':hasPos(id,4)?'Rekrut/promosikan staf hingga '+BIZ_T[e.t].pos[6]+' agar permintaan disaring otomatis.':'Punya '+BIZ_T[e.t].pos[4]+' (posisi 5) → tugas recehan otomatis didelegasikan; '+BIZ_T[e.t].pos[6]+' → permintaan disaring otomatis.'):'Praktik pribadi tidak punya staf: terima hanya yang sanggup kamu kerjakan.';
  if(!L.length&&!tog('autoDel','',4))return;
  box.insertAdjacentHTML('beforebegin','<div class="box of5"><h3><span>📨 Permintaan klien baru</span><span class="mut">'+L.length+' menunggu</span></h3><div class="mut">Kamu berhak menerima atau menolak. Menolak dengan sopan tidak mengurangi reputasi; pekerjaan yang <b>sudah diterima</b> lalu terbengkalai menurunkan reputasi. Permintaan yang tidak dijawab gugur setelah 2 hari.</div>'+
    L.map(card).join('')+(L.length>1?'<div class="row wrap" style="margin-top:4px"><button class="btn sm" id="oaa5">✔ Terima semua</button><button class="btn sm ghost" id="odr5">✖ Tolak semua yang receh</button></div>':'')+
    tog('autoDel','📤 Auto-delegasi tugas receh–sedang',4)+tog('autoTri','🧭 Saring permintaan otomatis',6)+'<div class="mut" style="font-size:11px;margin-top:4px">'+hint+'</div></div>');
  on('[data-oa5]',el=>{offerAccept(id,L[+el.dataset.oa5]);save();office();});on('[data-od5]',el=>{offerDecline(id,L[+el.dataset.od5]);toast('✉️ Permintaan ditolak dengan sopan');save();office();});
  on('#oaa5',()=>{L.slice().forEach(t=>offerAccept(id,t,true));SFX.ok();save();office();});on('#odr5',()=>{let n=0;L.slice().forEach(t=>{if(taskMat(t,id)===0){offerDecline(id,t);n++;}});toast(n?'✉️ '+n+' permintaan receh ditolak':'Tidak ada permintaan receh');save();office();});
  document.querySelectorAll('[data-tg5]').forEach(el=>el.onchange=()=>{const k=el.dataset.tg5;S.flags[k]=S.flags[k]||{};S.flags[k][id]=el.checked;save();if(k==='autoDel'&&el.checked)autoDelegate();office();});}catch(err){console.warn('office50',err);}};
/* penalti tugas yang sudah diterima tapi terbengkalai: pesan yang jelas di laporan akhir hari */
const _endWork50=endWork;endWork=function(){const own=S.track==='own';const late=own?S.tasks.filter(t=>!t.done&&!t.by&&t.due<=S.day).length:0;_endWork50.apply(this,arguments);
  try{if(own&&late){S.cnt.offLate=(S.cnt.offLate||0)+late;const mb=$('#mbody');const ok=mb&&mb.querySelector('#ok');if(ok&&!mb.querySelector('#lt5'))ok.insertAdjacentHTML('beforebegin','<div class="mut" id="lt5" style="margin-top:6px">⚠️ '+late+' tugas yang sudah kamu <b>terima</b> terbengkalai — reputasi turun. Tolak permintaan yang tidak sanggup dikerjakan, atau delegasikan ke staf.</div>');}}catch(e){}};
const _startDay50=startDay;startDay=function(resume){if(!resume)try{offersExpire();}catch(e){}return _startDay50.apply(this,arguments);};
/* trofi */
(function tro50j(){if(typeof TROPHIES==='undefined')return;const N=[{id:'j5-no',t:'silver',n:'Berani Berkata Tidak',d:'Menolak permintaan klien dengan sopan.',c:()=>(S.cnt.offDec||0)>=1},
  {id:'j5-pick',t:'silver',n:'Kurator Klien',d:'Menerima 50 permintaan klien di praktik sendiri.',c:()=>(S.cnt.offAcc||0)>=50},
  {id:'j5-dir',t:'gold',n:'Mesin Firma',d:'Badan usaha punya Director/Pemimpin yang menyaring permintaan otomatis.',c:()=>S.track==='own'&&entList().some(e=>e.staff.some(s=>staffPos(e,s)>=6))}];
  N.forEach(x=>{if(!TROPHIES.some(y=>y.id===x.id))TROPHIES.push(x);});})();
