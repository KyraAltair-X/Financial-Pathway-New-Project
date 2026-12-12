/* ===================== TaxPro Story v3.5 — Karakter ×5, rarity, unlock, bingkai, interaksi berbasis stat/sertifikat ===================== */
Object.assign(JOBS,{akuntan:'Akuntan',auditor:'Auditor',penilai:'Penilai',pabean:'Ahli Kepabeanan'});
const IC_PATCH={raka:{rar:1,biz:['kkp']},dewi:{rar:1,biz:['kkp','kjpp']},nadia:{rar:2,biz:['kkp']},yusuf:{rar:2,biz:['kkp','kja','kap']},
 bima:{rar:3,biz:['kkp'],unlock:{any:[{tro:'t-asos'},{chain:'raka'}]},uh:'Lulus Ujian Profesi Konsultan Pajak atau tuntaskan kisah Raka'},
 hendra:{rar:3,biz:['kkp'],unlock:{any:[{tro:'t-ukpb'},{chain:'nadia'}]},uh:'Lulus UKP B atau tuntaskan kisah Nadia'},
 clara:{rar:4,biz:['kkp','kjpp'],unlock:{any:[{tro:'t-ukpc'},{chain:'yusuf'}]},uh:'Lulus UKP C atau tuntaskan kisah Yusuf'},
 ayu:{rar:4,biz:['kkp'],unlock:{any:[{tro:'t-izin'},{chain:'dewi'}]},uh:'Raih Izin Konsultan Pajak atau tuntaskan kisah Dewi'}};
const SP_PATCH={darto:0,sri:0,ujang:0,wati:0,slamet:0,lina:1,dina:1,sinta:2,bayu:1,rina:2,hana:1,oki:1,jo:0,maya:1,teguh:2,laras:3,kenzo:3,puspa:4};
let ICS_LOCK=new Map();
function charDef(id){return ICS.get(id)||ICS_LOCK.get(id)||SPECIALS.get(id);}
function charRar(id){const d=charDef(id);return d&&d.rar!=null?d.rar:0;}
const RAR_STAT=r=>1+0.08*r,RAR_XP=r=>1+0.2*r;
function unlockOK(u){if(!u)return true;if(u.any)return u.any.some(unlockOK);if(u.all)return u.all.every(unlockOK);
  if(u.tro)return !!(S.tro&&S.tro[u.tro]);if(u.chain){const n=(CHAINS[u.chain]||[]).length;return n>0&&((S.rq&&S.rq.chain&&S.rq.chain[u.chain])||0)>=n;}
  if(u.cert)return !!S.certs[u.cert];if(u.ent)return !!(S.biz&&S.biz.ents[u.ent]);if(u.lv)return S.level>=u.lv;
  // AIS-C3: dukungan syarat bertemu IC lain & reputasi untuk Arky Ristiandicta
  if(u.met)return !!(S.icd&&S.icd[u.met]&&S.icd[u.met].met);if(u.rep!=null)return (S._p?S._p.rep:S.rep||0)>=u.rep;return false;}
function icKnown(d){if(!d.unlock||(d.rar||0)<3)return true;const x=S&&S.icd&&S.icd[d.id];if(x&&x.met)return true;if(S&&S.icu&&S.icu[d.id])return true;return unlockOK(d.unlock);}

/* ---------- 1. Registri: rarity, profesi, SIG, chain quest ---------- */
const SIG_PROP={kkp:['law','tablet','book','calc'],kja:['ledger','calc'],kap:['magnifier','clipboard','ledger'],kjpp:['map','chart'],ppjk:['clipboard','globe','keys'],
 satpam:['flashlight'],kantin:['ladle'],ob:['tray'],kebersihan:['broom'],sopir:['keys'],resepsionis:[null],admin:['clipboard'],marketing:['mic'],it:['laptop'],legal:['law'],hr:['clipboard'],finance:['calc'],
 associate:['coffee'],senior:['ledger'],manager:['tablet'],director:['book'],tp:['chart'],intl:['globe'],akuntan:['ledger','calc'],auditor:['magnifier','clipboard'],penilai:['map','chart'],pabean:['clipboard','globe']};
function hs35(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
function genSig(id,key,rar,title){const h=hs35(id);const pr=SIG_PROP[key]||['book'];const g={aura:RAR_C[CR[rar]],prop:pr[h%pr.length],title};
  if(rar>=2)g.vest=['#374151','#1e3a8a','#3b3b5c','#7c2d12'][h%4];if(rar>=3){g.coat=['#111827','#4c1d95','#0f766e','#1e1b4b'][(h>>2)%4];g.brooch='#d4af37';}if(rar>=4){g.earring='#fde68a';g.pocketsq='#fbbf24';g.star=rar-3;}
  if(key==='resepsionis')g.headset='#e5e7eb';if(key==='kantin'||key==='kebersihan')g.apron=key==='kantin'?'#f97316':'#22c55e';if(key==='satpam'||key==='sopir'){g.hat='cap';g.hatc='#1f2a44';}return g;}
const CH_T=[['Kasus pembuka','Aku penasaran seberapa paham kamu soal bidangku. Jawab dua kasus ini, ya.'],['Oleh-oleh kesukaan','Akhir-akhir ini aku rindu sesuatu yang kusukai… kalau kamu kebetulan menemukannya.'],['Proyek bersama','Ada pekerjaan besar minggu ini. Selesaikan tiga tugas apa pun dalam lima hari, aku urus sisanya.']];
function genChain(d){const sp=d.spec&&d.spec.length?d.spec:['kup_pp'];return [
  {need:10,t:CH_T[0][0],intro:[CH_T[0][1]],obj:{type:'gen',topics:sp,n:2,k:1},rw:{aff:6,st:{ANL:2,KOM:1},m:4e5*(1+(d.rar||0))}},
  {need:30,t:CH_T[1][0],intro:[CH_T[1][1]],obj:{type:'gift',item:(d.likes||['g_kopi'])[0]},rw:{aff:8,st:{NET:2,KAR:1}}},
  {need:60,t:CH_T[2][0],intro:[CH_T[2][1]],obj:{type:'work',ty:'any',n:3,days:5},rw:{aff:12,st:{ANL:2,KPM:2},loot:(d.rar||0)>=3?'high':'mid'}}];}
const _buildReg35=buildRegistry;buildRegistry=function(){_buildReg35();ICS_LOCK=new Map();
  for(const id in IC_PATCH){const d=ICS.get(id);if(d)Object.assign(d,IC_PATCH[id]);}for(const id in SP_PATCH){const d=SPECIALS.get(id);if(d&&d.rar==null)d.rar=SP_PATCH[id];}
  for(const d of ICS.values()){if(d.rar==null)d.rar=Math.min(3,gI(d.grade));if(!d.biz)d.biz=KP_IC[d.id]===0?['kkp','kja']:['kkp'];if(d.kp!=null)KP_IC[d.id]=d.kp;else if(KP_IC[d.id]==null)KP_IC[d.id]=d.biz.includes('kkp')?1:0;
    if(d.look){d.look.cid=d.id;d.look.rar=d.rar;if(!d.look.sig)d.look.sig=SIG[d.id]||genSig(d.id,d.biz[0],d.rar,d.role.split(/[,&]/)[0]);}if(!CHAINS[d.id])CHAINS[d.id]=genChain(d);}
  for(const d of SPECIALS.values()){if(d.rar==null)d.rar=Math.min(3,gI(d.grade));if(d.look){d.look.cid=d.id;d.look.rar=d.rar;if(!d.look.sig)d.look.sig=SIG['sp_'+d.id]||genSig(d.id,d.job,d.rar,(d.trait||'').split(':')[0]);}}
  if(S)icSync(true);};
function icSync(quiet){if(!S||!S.icd)return[];S.icu=S.icu||{};const news=[];
  for(const d of [...ICS.values()])if(!icKnown(d)){ICS_LOCK.set(d.id,d);ICS.delete(d.id);}
  for(const d of [...ICS_LOCK.values()])if(icKnown(d)){ICS_LOCK.delete(d.id);ICS.set(d.id,d);NPC[d.id]={n:d.n,role:d.role,look:d.look};if(!S.icu[d.id]){S.icu[d.id]=S.day+1;news.push(d);}}
  if(news.length&&!quiet){S.flags.icNew=news.map(d=>d.id);}return news;}
function icReveal(){const ids=S.flags.icNew;if(!ids||!ids.length)return false;S.flags.icNew=null;save();const d=ICS.get(ids[0]);if(!d)return false;
  setChars([{w:d.id,ex:'smile'}]);rarReveal(d.rar,()=>say([{w:'narr',t:'✨ Karakter Penting baru terbuka: '+d.n+' ('+RAR_N[CR[d.rar]]+') — '+d.role+'. Temui di '+((LOCS.get(d.loc)||{}).n||d.loc)+' pada hari '+d.days.map(x=>DOW[x]).join('/')+'.'},{w:d.id,ex:'smirk',t:d.lines.meet}],()=>{if(ids.length>1)S.flags.icNew=ids.slice(1);lobby();}));return true;}
(function hookSync(){const lb=lobby;lobby=function(){if(S&&S.phase!=='kerja'){icSync();if((S.phase==='malam'||S.phase==='libur')&&S.flags.icNew&&$('#modal').classList.contains('hidden')&&!$('#panel').classList.contains('lock')){if(icReveal())return;}}lb();};})();
const _spCond35=spCondOK;spCondOK=function(sp){if(sp.unlock&&!unlockOK(sp.unlock))return false;return _spCond35(sp);};
const _spHint35=spHint;spHint=function(sp){if(sp.unlock&&!unlockOK(sp.unlock))return '🔒 '+(sp.uh||'Syarat khusus');return _spHint35(sp);};
const _appSp35=approachSpecial;approachSpecial=function(sp){if(sp&&sp.challenge&&sp.challenge.topics&&!sp.challenge.facts){const pool=shuffle(factPool({topics:sp.challenge.topics}));const ids=pool.slice(0,sp.challenge.n||2).map(f=>f.id);const c=sp.challenge;sp.challenge=Object.assign({},c,{facts:ids});try{return _appSp35(sp);}finally{sp.challenge=c;}}return _appSp35(sp);};
spJoinAll=function(){const e=entCur();if(e)return spJoinAll35(e.t);entList().forEach(x=>withEnt(x.id,()=>spJoinAll35(x.t)));};

/* ---------- 2. Rarity → pertumbuhan: XP lebih cepat, pelatihan lebih efektif, batas stat lebih tinggi ---------- */
icGain=function(id,xp){const x=icd(id);if(!x)return 0;const r=charRar(id);x.xp+=Math.round(xp*RAR_XP(r));let up=0;const cap=Math.round(SCAP[x.grade]*RAR_STAT(r));
  while(x.lv<5&&x.xp>=100*x.lv){x.xp-=100*x.lv;x.lv++;up++;for(const k in x.stats)x.stats[k]=Math.min(Math.max(cap,x.stats[k]),x.stats[k]+ri(1,3)+r);}return up;};
spGain=function(id,xp){const x=S.sp[id];if(!x)return 0;x.xp+=Math.round(xp*RAR_XP(charRar(id)));let up=0;while(x.lv<5&&x.xp>=100*x.lv){x.xp-=100*x.lv;x.lv++;up++;}return up;};
staffGain=function(st,x){const e=entCur();const r=st.sp?charRar(st.sp):0;
  x=Math.round(x*(spActive('jo')?1.5:1)*(1+(S?eff('KPM'):0)/120)*(e?(1+0.15*aLv(e,'trn'))*(1+0.1*ltEff(e,'xp')):1)*RAR_XP(r));st.xp+=x;let up=0;const cap=Math.round(SCAP[st.grade]*RAR_STAT(r));
  while(st.lv<5&&st.xp>=100*st.lv){st.xp-=100*st.lv;st.lv++;up++;for(const k in st.stats)st.stats[k]=Math.min(Math.max(cap,st.stats[k]),st.stats[k]+ri(1,3)+r);st.salary=Math.round(SSAL[st.grade]*(1+0.1*(st.lv-1)));}
  if(S)statGain('KPM',x/50,true);return up;};
const _efm35=entFeeMult;entFeeMult=function(e,t){let m=_efm35(e,t);let b=0;e.staff.forEach(s=>{if(s.sp)b+=0.01*(charRar(s.sp)+1);});e.partners.forEach(id=>{const x=S.icd[id];if(x)b+=0.004*(charRar(id)+1)+((x.stats.KAR||0)+(x.stats.NET||0))/20000;});return m*(1+Math.min(0.3,b));};
const _sch35b=staffChance;staffChance=function(st,t){let c=_sch35b(st,t);const e=entCur();if(e){let b=0;e.partners.forEach(id=>{const x=S.icd[id];if(x)b+=((x.stats.ANL||0)+(x.stats.TEL||0))/5000;});c+=Math.min(0.06,b);if(st.sp)c+=0.005*(charRar(st.sp)+1);}return clamp(c,0.25,0.98);};

/* ---------- 3. Bingkai mengikuti rarity (Common → Mythic) ---------- */
const _portrait35=portrait;portrait=function(p,expr,opts){if(CHIBI_CTX&&p&&p.sig&&p.rar!=null){const c=CR[p.rar]||'common';return '<div class="uqf rf-'+c+'" data-rl="'+RAR_N[c].toUpperCase()+'" style="--uc:'+RAR_C[c]+'">'+chibi(p,{ex:expr})+'</div>';}return _portrait35(p,expr,opts);};
(function css35(){const st=document.createElement('style');st.textContent=
 '.uqf[data-rl]::after{content:"★ " attr(data-rl)}.uqf.rf-mythic{animation:mythGlow 2.4s linear infinite;box-shadow:0 0 0 2px var(--uc) inset,0 0 16px #ff4d6d}.uqf.rf-mythic::after{background:linear-gradient(90deg,#ff4d6d,#ffb020,#4ade80,#4f9dff,#c084fc,#ff4d6d);background-size:200% 100%;animation:mythTag 2.4s linear infinite;color:#fff}'+
 '.uqf.rf-legendary{box-shadow:0 0 0 2px var(--uc) inset,0 0 14px var(--uc)}.uqf.rf-epic{box-shadow:0 0 0 1.5px var(--uc) inset,0 0 11px var(--uc)}'+
 '@keyframes mythGlow{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}@keyframes mythTag{to{background-position:200% 0}}'+
 '.rtag{display:inline-block;font-size:10px;font-weight:800;padding:0 6px;border-radius:7px;background:var(--rc);color:#10131d;vertical-align:middle}.lockc{display:flex;gap:10px;align-items:center;opacity:.8}.lockc .sil{width:52px;height:62px;border-radius:10px;background:#0b1430;display:flex;align-items:center;justify-content:center;font-size:26px;border:1.5px dashed #3c55a8}'+
 '.hopt{display:block;width:100%;text-align:left;margin:5px 0}.hopt[disabled]{opacity:.55}'+
 '.org{display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:6px}.orow{width:var(--w,60%);display:flex;justify-content:center}.onode{display:block;width:100%;text-align:center;background:#0b1430;border:1.5px solid #3c55a8;border-radius:10px;padding:4px 6px;font-size:12px}.onode.me{border-color:var(--gold);background:#2a2200}.onode.pt{border-color:#c084fc}.onode.pool{border-style:dashed}.onode small{color:#9aa6c8}'+
 '.msec{border-top:1px dashed #3c55a8;margin-top:8px;padding-top:6px}';document.head.appendChild(st);})();
const RAR_INFO='Bingkai menunjukkan rarity karakter, dari yang paling sederhana sampai paling mewah: Common (abu, polos), Uncommon (hijau, sudut berpaku), Rare (biru, bingkai ganda), Epic (ungu, permata di sudut), Unique (merah, ukiran filigri), Legendary (emas-oranye, mahkota & kilau), Mythic (pelangi prismatik, sayap & mahkota bercahaya). Rarity tinggi naik level lebih cepat (XP ×1,2 per tingkat), pelatihan lebih efektif, dan batas statnya lebih tinggi (Mythic ±48% di atas Common pada grade yang sama). Semua karakter bisa dinaikkan sampai grade SS. Karakter Epic ke atas tersembunyi sampai kamu menuntaskan chain quest atau meraih trofi tertentu.';
const _rel35=MENUS.rel;MENUS.rel=function(tab){_rel35(tab);const t=tab||S.flags.rtab||'ic';const p=$('#panel');const first=p.querySelector('.box');
  if(first&&!p.querySelector('#rarinfo'))first.insertAdjacentHTML('afterend','<details class="box" id="rarinfo"><summary>ℹ️ Arti warna bingkai & rarity</summary><div class="mut">'+RAR_INFO+'</div></details>');
  if(t==='ic'){p.querySelectorAll('.item b').forEach(b=>{const d=[...ICS.values()].find(x=>x.n===b.textContent);if(d&&!b.dataset.r){b.dataset.r=1;b.insertAdjacentHTML('afterend',' '+rarTag(d.rar||0));}});
    // AIS-C3: filter daftar terkunci rahasia di menu Relasi (mis. Arky sebelum Rival direkrut)
    let lk=[...ICS_LOCK.values()].sort((a,b)=>a.rar-b.rar);if(typeof window.__llFilterLockedIc==='function')lk=lk.filter(window.__llFilterLockedIc);
    const bk=p.querySelector('#bk');if(lk.length&&bk)bk.insertAdjacentHTML('beforebegin','<div class="box"><h3>🔒 Belum dikenal ('+lk.length+')</h3>'+lk.map(d=>'<div class="item lockc"><div class="sil">❔</div><div><b>??? </b>'+rarTag(d.rar)+'<div class="mut">'+esc(d.role)+'</div><div class="mut" style="font-size:11px">🔓 '+esc(d.uh||'Syarat khusus')+'</div></div></div>').join('')+'</div>');}
  if(t==='sp'){p.querySelectorAll('.spc').forEach(c=>{const b=c.querySelector('b');if(!b)return;const d=[...SPECIALS.values()].find(x=>x.n===b.textContent);if(d&&!c.dataset.r){c.dataset.r=1;c.style.borderColor=RAR_C[CR[d.rar||0]];b.insertAdjacentHTML('afterend',' '+rarTag(d.rar||0));}});
    p.querySelectorAll('.spc.lock').forEach((c,i)=>{const locked=[...SPECIALS.values()].filter(sp=>!S.sp[sp.id]);const d=locked[i];if(d){c.style.borderColor=RAR_C[CR[d.rar||0]];const bb=c.querySelector('b');if(bb&&d.rar>=0)bb.insertAdjacentHTML('afterend',' '+rarTag(d.rar||0));}});}};

/* ---------- 4. Interaksi: opsi obrolan terkunci oleh stat, sertifikat & gelar ---------- */
const PROF_CERT={kkp:['asosiasi','kuasa','ukpB'],kja:['izinab','ca'],kap:['izinap','cpaid'],kjpp:['usp','pnl'],ppjk:['ahlikpb']};
function hangOpts(ic){const x=icd(ic.id);const r=ic.rar||0;const b=(ic.biz||['kkp'])[0];const tp=TOPICS[ic.spec[0]]?TOPICS[ic.spec[0]].n:'pajak';const certs=PROF_CERT[b]||[];const hasC=certs.find(c=>S.certs[c]);
  const anlReq=20+8*gI(ic.grade),karReq=25+5*r,repReq=60+20*r;const cost=1e6*(r+1);const ent=entList().find(e=>(ic.biz||[]).includes(e.t));
  return [
   {id:'santai',ic:'💬',n:'Obrolan santai',d:'Kuis seperti biasa.',ok:true},
   {id:'teknis',ic:'📚',n:'Diskusi teknis: '+tp,d:'Afinitas +2, penguasaan topik naik, XP +5',ok:eff('ANL')>=anlReq||!!hasC,req:'ANL '+anlReq+' atau '+certs.map(c=>CERT_NAME[c]||c).join('/')},
   {id:'dinner',ic:'🍷',n:'Ajak makan malam ('+fmtRp(cost)+')',d:'Afinitas +'+(3+r),ok:eff('KAR')>=karReq&&S._p.money>=cost,req:'KAR '+karReq+' & saldo '+fmtRp(cost)},
   {id:'bisnis',ic:'🤝',n:'Bahas peluang kerja sama',d:'Afinitas +2, reputasi '+(ent?ent.ab||BIZ_T[ent.t].ab:'pribadi')+' naik',ok:!!ent||S._p.rep>=repReq,req:'Punya '+(ic.biz||[]).map(t=>BIZ_T[t]?BIZ_T[t].ab:t).join('/')+' atau reputasi pribadi '+repReq},
   {id:'profesi',ic:'🎓',n:'Bincang sesama profesi',d:'Afinitas +4, karakter +20 XP',ok:!!hasC,req:certs.map(c=>CERT_NAME[c]||c).join(' / ')},
   {id:'curhat',ic:'🫂',n:'Bicara dari hati ke hati',d:'Afinitas +5, INT +1',ok:eff('INT')>=30+3*r&&x.aff>=40,req:'INT '+(30+3*r)+' & afinitas 40'}];}
const _hang35=hangout;hangout=function(id,lid){const ic=ICS.get(id),x=icd(id);if(!ic||!x||x.hang===S.day||!x.met)return _hang35(id,lid);
  const ops=hangOpts(ic);const m=modal('<h3>💬 '+esc(ic.n.split(/[ ,]/)[0])+' '+rarTag(ic.rar||0)+'</h3><div class="mut">Mau membahas apa malam ini? Opsi terkunci dibuka oleh stat, sertifikat, gelar, atau badan usaha yang kamu miliki.</div>'+
    ops.map(o=>'<button class="opt hopt" data-ho="'+o.id+'" '+(o.ok?'':'disabled')+'><b>'+(o.ok?o.ic:'🔒')+'</b>'+esc(o.n)+'<br><span class="mut">'+esc(o.ok?o.d:'Butuh: '+o.req)+'</span></button>').join('')+'<button class="btn ghost" id="x" style="width:100%">Batal</button>');
  on('#x',closeModal,m);on('[data-ho]',el=>{const o=ops.find(z=>z.id===el.dataset.ho);if(!o||!o.ok)return;closeModal();
    if(o.id==='teknis'){addAff(id,2,true);addKM(ic.spec[0],0.6);addXP(5);toast('📚 Diskusi teknis: afinitas +2');}
    if(o.id==='dinner'){const c=1e6*((ic.rar||0)+1);S._p.money-=c;addAff(id,3+(ic.rar||0),true);toast('🍷 Makan malam: afinitas +'+(3+(ic.rar||0)));}
    if(o.id==='bisnis'){addAff(id,2,true);const e=entList().find(z=>(ic.biz||[]).includes(z.t));if(e){e.rep+=2;e.leads=(e.leads||0)+1;}else{S._p.rep+=1;S._p.leads=(S._p.leads||0)+1;}toast('🤝 Peluang kerja sama: +1 prospek klien');}
    if(o.id==='profesi'){addAff(id,4,true);icGain(id,20);toast('🎓 Sesama profesi: afinitas +4');}
    if(o.id==='curhat'){addAff(id,5,true);gains({INT:1},true);toast('🫂 Afinitas +5');}
    S.cnt.hopt=S.cnt.hopt||{};S.cnt.hopt[o.id]=(S.cnt.hopt[o.id]||0)+1;_hang35(id,lid);},m);};
