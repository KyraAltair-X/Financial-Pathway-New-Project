/* ===================== Ledger & Legacy v3.5 — Klien tidak datang sendiri: pengakuan pasar, prospek, dan upaya pemasaran ===================== */
/* Praktik pribadi dan badan usaha baru belum dikenal pasar. Klien organik baru mengalir setelah "pengakuan pasar" mendekati ambang;
   sebelum itu klien datang dari prospek (pipeline) hasil networking, pitching, konten edukatif yang etis, seminar, IHT, buku, pro bono, dan referensi relasi.
   Grade pekerjaan mengikuti grade pemain & partner, dibatasi reputasi: pemain grade S dengan reputasi tinggi menerima pekerjaan C–S. */
const REC_TH={me:80,ent:100};
function bdX(){return entCur()||S._p;}
function recog(X){X=X||bdX();const grp=0.3*((S.biz&&S.biz.grp)||0);
  if(X===S._p||!X.t)return Math.round((S._p.rep||0)+grp+Math.min(40,((S.side||{}).followers||0)/2500)+(S._p.bdBoost||0));
  return Math.round(X.rep+12*(X.office||0)+10*(X.partners||[]).length+grp+5*aLv(X,'mkt')+3*ltEff(X,'tasks')+(X.bdBoost||0));}
function recTh(X){return (X===S._p||!X||!X.t)?REC_TH.me:REC_TH.ent;}
function orgFrac(X){X=X||bdX();return Math.pow(clamp(recog(X)/recTh(X),0,1),1.5);}
function ctxLabel(X){return X===S._p||!X.t?'👤 Praktik pribadi':BIZ_T[X.t].ic+' '+X.name;}
/* ---------- 1. Grade pekerjaan: pemain + partner/pimpinan, dibatasi reputasi ---------- */
function gradeTop(){const e=entCur();let g=pGradeI();if(e){e.partners.forEach(id=>{const x=S.icd[id];if(x&&x.aff>=50)g=Math.max(g,gI(x.grade));});if(e.lead){const L=leadInfo(e.lead);if(L)g=Math.max(g,gI(L.grade));}}
  const r=S.rep;const repTop=r<25?1:r<70?2:r<160?3:4;return clamp(Math.min(g,repTop),0,4);}
taskGrades=(function(prev){return function(){if(S.track!=='own')return prev();const top=gradeTop();const out=[];for(let i=0;i<=top;i++){const w=i<top?i+1:Math.max(2,top);for(let k=0;k<w;k++)out.push(GRADES[i]);}return out;};})(_taskGrades35);
/* ---------- 2. Inbox pemilik: organik × pengakuan pasar + prospek ---------- */
const _gen35bd=genTasks;
genTasks=function(){if(S.track!=='own')return _gen35bd();const X=bdX();const e=entCur();const open=S.tasks.filter(t=>!t.done);
  let base=Math.min(2+Math.floor(S.rep/50)+Math.floor(eff('NET')/25)+(isSeason()?1:0),2+S.staff.length+Math.floor(S.staff.length/2))+jobBonus('resepsionis');
  if(e)base+=Math.floor(aLv(e,'mkt')/2)+(e.t==='ppjk'?Math.floor(aLv(e,'ceisa')/2):0)+(ltEff(e,'tasks')>=2?1:0);else base=Math.min(base,3);
  const exp=base*orgFrac(X);let org=Math.floor(exp)+(Math.random()<exp%1?1:0);
  const ld=Math.min(Math.floor(X.leads||0),Math.max(1,base));X.leads=Math.max(0,(X.leads||0)-ld);
  let n=Math.max(0,Math.min(org+ld,9-open.length));const made=[];const cnt=ty=>S.tasks.filter(t=>!t.done&&t.type===ty).length;
  for(let i=0;i<n;i++){const w=[['kepatuhan',45],['konsultasi',40]];if(canPend()&&cnt('pendampingan')<2)w.push(['pendampingan',13]);if(litKinds().length&&cnt('litigasi')<1)w.push(['litigasi',7]);
    let r=Math.random()*w.reduce((a,b)=>a+b[1],0),ty=w[0][0];for(const x of w){if(r<x[1]){ty=x[0];break;}r-=x[1];}const t=makeTask(ty);if(!t)continue;
    if(i>=org){t.src='lead';t.title='📣 '+t.title;}if(e&&Math.random()<0.15*aLv(e,'mkt')/5)t.grade=GRADES[Math.min(gradeTop(),gI(t.grade)+1)];S.tasks.push(t);made.push(t);}
  partnerTasks(made);X.lastIn={day:S.day,org,ld};return made;};
const _routine35=routineRev;routineRev=function(e,share){return Math.round(_routine35(e,share)*(0.15+0.85*orgFrac(e))/1e4)*1e4;};
const _office35bd=office;office=function(){_office35bd();if(S.track!=='own')return;const X=bdX();const box=document.querySelector('#panel .box');if(!box||document.getElementById('bdnote'))return;
  const rc=recog(X),th=recTh(X);const li=X.lastIn&&X.lastIn.day===S.day?X.lastIn:null;
  box.insertAdjacentHTML('afterbegin','<div class="mut" id="bdnote" style="margin-bottom:6px">📣 Pengakuan pasar <b>'+rc+'/'+th+'</b>'+(rc<th?' · klien organik baru '+Math.round(orgFrac(X)*100)+'% dari potensi':' · klien datang sendiri')+' · prospek tersisa '+Math.floor(X.leads||0)+(li?' · hari ini: '+li.org+' organik, '+li.ld+' dari prospek':'')+(rc<th?'<br><span style="color:var(--orange)">Cari klien lewat menu Proyek → 📣 Klien (networking, pitching, konten etis, pro bono) atau seminar/buku.</span>':'')+'</div>');};
/* ---------- 3. Upaya mendapatkan klien ---------- */
const ASSOC={kkp:'asosiasi Konsultan Pajak',kja:'asosiasi akuntan',kap:'asosiasi Akuntan Publik',kjpp:'asosiasi Penilai',ppjk:'asosiasi PPJK & forwarder',me:'komunitas praktisi'};
const ADS=[{t:'"Dijamin menang sengketa, uang kembali bila kalah!"',ok:false,why:'Menjanjikan hasil merupakan promosi yang menyesatkan dan dilarang kode etik profesi.'},
 {t:'"Kami punya kenalan orang dalam di kantor pajak."',ok:false,why:'Mengklaim pengaruh terhadap pejabat melanggar integritas & kode etik; berisiko pidana.'},
 {t:'"Pindah dari konsultan lamamu, mereka tidak kompeten!"',ok:false,why:'Merendahkan rekan seprofesi dilarang kode etik.'},
 {t:'"Kelas gratis: memahami SPT Tahunan dan bukti potong."',ok:true,why:'Edukasi publik yang informatif dan tidak menjanjikan hasil.'},
 {t:'"Profil layanan, kualifikasi tim, dan contoh studi kasus anonim."',ok:true,why:'Informasi faktual tentang jasa dan kompetensi diperbolehkan.'},
 {t:'"Panduan singkat perubahan aturan terbaru, ditulis tim kami."',ok:true,why:'Konten edukatif yang akurat membangun kepercayaan secara etis.'}];
function bdCtxList(){const L=[];if(S.track==='own')L.push({id:'me',X:S._p});entList().forEach(e=>L.push({id:e.id,X:e}));return L;}
function bdAct(id,act){const X=id==='me'?S._p:S.biz.ents[id];if(!X)return;const lunch=SLOTCTX==='lunch';
  const need=['net','pitch','bono'].includes(act);if(need&&!slotAvail())return toast('Butuh slot malam/akhir pekan atau istirahat siang');
  const pay=v=>{const W=X===S._p?S._p:X;if(W.money<v)return false;W.money-=v;return true;};
  if(act==='net'){const fee=1e6*(1+(X.office||0));if(!pay(fee))return toast('Biaya acara '+fmtRp(fee)+' kurang');takeSlot();const g=1+Math.floor(eff('NET')/30)+(Math.random()<0.5?1:0);X.leads=(X.leads||0)+g;X.rep=(X.rep||0)+1;gains({NET:1.5,KAR:0.5},true);save();
    return bdDone('🤝 Networking di '+ASSOC[X.t||'me'],'Kamu bertukar kartu nama dan berdiskusi aturan terbaru. +'+g+' prospek, reputasi +1.',id);}
  if(act==='pitch'){takeSlot();const ch=clamp(0.35+eff('KOM')/150+eff('KAR')/200,0.35,0.9);const win=Math.random()<ch;if(win){const g=1+(Math.random()<0.4?1:0);X.leads=(X.leads||0)+g;}gains({KOM:1,KAR:0.5},true);save();
    return bdDone('📞 Pitching ke calon klien',win?'Calon klien tertarik dan meminta penawaran. Prospek bertambah.':'Calon klien belum tertarik. Peluang berhasil '+Math.round(ch*100)+'% (KOM & KAR).',id);}
  if(act==='bono'){takeSlot();X.rep=(X.rep||0)+2;X.leads=(X.leads||0)+1;gains({INT:1,KOM:0.5},true);save();return bdDone('🤲 Klinik pajak pro bono','Kamu membantu warga mengisi SPT. Reputasi +2 dan satu rujukan klien.',id);}
  if(act==='ads'){const fee=5e6*(1+(X.office||0));const W=X===S._p?S._p:X;if(W.money<fee)return toast('Biaya konten '+fmtRp(fee)+' kurang');const opts=shuffle(ADS.slice()).slice(0,3);if(!opts.some(o=>o.ok))opts[0]=ADS[3];
    const m=modal('<h3>📰 Konten pemasaran ('+fmtRp(fee)+')</h3><div class="mut">Pilih pesan utama untuk '+esc(ctxLabel(X))+'. Promosi jasa profesional harus informatif, jujur, dan tidak menjanjikan hasil.</div>'+opts.map((o,i)=>'<button class="opt" data-ad="'+i+'"><b>'+'ABC'[i]+'.</b>'+esc(o.t)+'</button>').join('')+'<button class="btn ghost" id="x" style="width:100%">Batal</button>');
    on('#x',closeModal,m);on('[data-ad]',el=>{const o=opts[+el.dataset.ad];W.money-=fee;closeModal();if(o.ok){X.leads=(X.leads||0)+2;X.bdBoost=Math.min(30,(X.bdBoost||0)+3);S.side.followers=(S.side.followers||0)+300;save();bdDone('📰 Konten edukatif tayang','Pesan etis: '+o.why+' +2 prospek, pengakuan pasar +3.',id);}
      else{X.rep=Math.max(0,(X.rep||0)-5);S.stats.INT=Math.max(1,S.stats.INT-1);S.risk=(S.risk||0)+10;save();bdDone('⚠️ Teguran asosiasi profesi',o.why+' Reputasi −5, INT −1, risiko naik.',id);}},m);return;}}
function bdDone(t,msg,id){modal('<h3>'+t+'</h3><p class="mut">'+esc(msg)+'</p><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();MENUS.proj('bd',id);});}
function bdPanel(id){const L=bdCtxList();if(!L.length)return '<div class="box mut">Sebagai karyawan, klien diberikan kantor. Cari klien sendiri setelah membuka praktik atau mendirikan badan usaha. Untuk pindah ke perusahaan yang lebih baik, buka Karier → 🔎 Cari kerja.</div>';
  const cur=L.find(x=>x.id===id)||L[0];const X=cur.X;const rc=recog(X),th=recTh(X);const sl=slotAvail();
  return '<div class="box"><div class="row wrap">'+L.map(x=>'<span class="pill '+(x===cur?'on':'')+'" data-bc="'+x.id+'">'+esc(ctxLabel(x.X))+'</span>').join('')+'</div>'+
   '<h3 style="margin-top:8px"><span>📣 Pengakuan pasar</span><b>'+rc+'/'+th+'</b></h3><div class="bar"><i style="width:'+Math.min(100,rc/th*100)+'%;'+(rc>=th?'background:var(--green)':'')+'"></i></div>'+
   '<div class="mut" style="margin-top:4px">Klien organik: '+Math.round(orgFrac(X)*100)+'% dari potensi harian · prospek di pipeline: <b>'+Math.floor(X.leads||0)+'</b> (diubah menjadi pekerjaan saat kamu bekerja di sini) · grade pekerjaan saat ini sampai <b>'+GRADES[withEnt(cur.id,()=>gradeTop())]+'</b> (grade pemain/partner, dibatasi reputasi).</div></div>'+
   '<div class="box"><h3>Upaya mendapatkan klien</h3>'+
   [['net','🤝','Networking '+ASSOC[X.t||'me'],'1 slot · '+fmtRp(1e6*(1+(X.office||0)))+' · +1–3 prospek (NET), reputasi +1',sl],
    ['pitch','📞','Pitching ke calon klien','1 slot · peluang '+Math.round(clamp(0.35+eff('KOM')/150+eff('KAR')/200,0.35,0.9)*100)+'% (KOM, KAR) · +1–2 prospek',sl],
    ['ads','📰','Konten pemasaran yang etis',fmtRp(5e6*(1+(X.office||0)))+' · pilih pesan; pesan yang melanggar kode etik berbalik merugikan',true],
    ['bono','🤲','Klinik pajak pro bono','1 slot · reputasi +2 · +1 rujukan',sl]].map(a=>'<button class="opt" data-ba="'+a[0]+'" '+(a[4]?'':'disabled')+'><b>'+a[1]+'</b>'+esc(a[2])+'<br><span class="mut">'+esc(a[3])+(a[4]?'':' · butuh slot malam/akhir pekan')+'</span></button>').join('')+
   '<div class="mut" style="margin-top:6px">Cara lain: seminar, in-house training, webinar, artikel, dan buku di tab Jangka pendek (pilih "atas nama" praktik/badan usaha) · proyek jangka panjang badan usaha · opsi "Bahas peluang kerja sama" saat bertemu Karakter Penting · partner membawa klien sendiri.</div></div>';}
/* ---------- 4. Integrasi: tab Proyek, Holding, proyek "atas nama", referensi relasi ---------- */
const _proj35bd=MENUS.proj;MENUS.proj=function(tab,eid){tab=tab||S.flags.ptab||'st';if(tab!=='bd'){_proj35bd(tab,eid);addBdTab();if(tab==='st')addOnBehalf();return;}
  ENT_UI='menu';ENT_VIEW=null;S.flags.ptab='bd';sceneClass('Klien & Pemasaran');setChars([]);_proj35bd('inv');const p=$('#panel');const boxes=[...p.querySelectorAll('.box')];boxes.slice(1).forEach(b=>b.remove());
  addBdTab();p.querySelectorAll('[data-pt]').forEach(x=>x.classList.toggle('on',x.dataset.pt==='bd'));p.querySelector('.box').insertAdjacentHTML('afterend',bdPanel(eid||S.flags.bdctx));
  on('[data-bc]',el=>{S.flags.bdctx=el.dataset.bc;MENUS.proj('bd',el.dataset.bc);});on('[data-ba]',el=>{const id=(document.querySelector('#panel [data-bc].on')||{}).dataset;bdAct(id?id.bc:'me',el.dataset.ba);});
  on('[data-pt]',el=>MENUS.proj(el.dataset.pt));};
function addBdTab(){const r=document.querySelector('#panel .box .row.wrap');if(!r||r.querySelector('[data-pt="bd"]'))return;r.insertAdjacentHTML('beforeend','<span class="pill '+(S.flags.ptab==='bd'?'on':'')+'" data-pt="bd">📣 Klien</span>');on('[data-pt="bd"]',()=>MENUS.proj('bd'));}
function addOnBehalf(){const L=bdCtxList();if(L.length<2)return;const boxes=[...document.querySelectorAll('#panel .box')];const nb=boxes.find(b=>/Mulai proyek baru/.test((b.querySelector('h3')||{}).textContent||''));if(!nb)return;
  const cur=S.flags.pjTo||'me';nb.querySelector('h3').insertAdjacentHTML('afterend','<div class="mut">Atas nama (penerima prospek & reputasi): '+L.map(x=>'<span class="pill '+(cur===x.id?'on':'')+'" data-pto="'+x.id+'">'+esc(ctxLabel(x.X))+'</span>').join(' ')+'</div>');
  on('[data-pto]',el=>{S.flags.pjTo=el.dataset.pto;MENUS.proj('st');});}
const _pjFin35bd=pjFinish;pjFinish=function(p){const to=p.to||S.flags.pjTo||'me';const X=to==='me'?S._p:(S.biz.ents[to]||S._p);const before=S.proj.items.length+S.proj.hist.length;_pjFin35bd(p);
  const it=S.proj.items[S.proj.items.length-1];const h=S.proj.hist[0];const r=(it&&it.day===S.day?it.r:h&&h.day===S.day?h.r:0)||0;const P=PJ_S[p.k];const g=(P.kind==='jasa'?2:1)+Math.floor(r/2)+p.g;X.leads=(X.leads||0)+g;if(X!==S._p)X.rep+=1+r;
  setTimeout(()=>toast('📣 +'+g+' prospek klien untuk '+ctxLabel(X)),3200);};
(function wrapLT(){const ld=ltDaily;ltDaily=function(){const out=ld();out.forEach(o=>{if(o.L!=null){o.e.leads=(o.e.leads||0)+2+o.L;}});return out;};})();
const HTABS_BD=['bd','📣 Klien'];if(!HTABS.some(x=>x[0]==='bd'))HTABS.splice(1,0,HTABS_BD);
const _hold35bd=MENUS.holding;MENUS.holding=function(id,tab){if(id&&(tab||S.flags.htab)==='bd'){S.flags.htab='bd';return MENUS.proj('bd',id);}return _hold35bd(id,tab);};
const _doFound35bd=doFound;doFound=function(t,nm,cap){const wasEmp=S.track==='emp';_doFound35bd(t,nm,cap);const e=S.biz.ents[t];if(e&&e.leads==null)e.leads=2;if(wasEmp&&S._p.leads==null)S._p.leads=2;};
(function bdFields(){const f=v34Fields;v34Fields=function(o){f(o);if(o._p&&o._p.leads==null)o._p.leads=o.track==='own'?3:0;if(o.biz)for(const id in o.biz.ents){const e=o.biz.ents[id];if(e.leads==null)e.leads=3;}return o;};})();
const _hangOpts35=hangOpts;hangOpts=function(ic){const ops=_hangOpts35(ic);const b=ops.find(o=>o.id==='bisnis');if(b)b.d='Afinitas +2, +1 prospek klien (referensi) untuk badan usaha yang cocok';return ops;};
