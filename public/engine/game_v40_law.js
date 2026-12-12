/* ===================== Ledger & Legacy v4.0 — Tax Lawyer, Customs Lawyer & sengketa kepabeanan ===================== */
/* ---------- 1. izin kuasa hukum kepabeanan & cukai + kursus persiapan ---------- */
(function law40(){
  const kx=EXAMS.find(e=>e.id==='kuasa');if(kx){kx.n='Izin Kuasa Hukum Pengadilan Pajak · Bidang Perpajakan';}CERT_NAME.kuasa='Izin Kuasa Hukum Pengadilan Pajak (Perpajakan)';
  if(!PROGRAMS.some(p=>p.id==='kkuasabc')){const i=PROGRAMS.findIndex(p=>p.id==='kkpb');PROGRAMS.splice(i<0?PROGRAMS.length:i+1,0,{id:'kkuasabc',n:'Kursus Persiapan Izin Kuasa Hukum Kepabeanan & Cukai',g:'A',cost:7e6,eff:{INT:2,KOM:2},perk:'Keberatan & banding kepabeanan, nilai pabean & klasifikasi, hukum acara Pengadilan Pajak',req:s=>!!s.certs.ahlikpb,reqT:'Sertifikat Ahli Kepabeanan',lect:'dosen_m',cat:'prep',prep:'kuasabc'});}
  if(!EXAMS.some(e=>e.id==='kuasabc'))EXAMS.push({id:'kuasabc',n:'Izin Kuasa Hukum Pengadilan Pajak · Bidang Kepabeanan & Cukai',g:'A',fee:10e6,req:s=>!!s.certs.ahlikpb,reqT:'Sertifikat keahlian kepabeanan & cukai (Ahli Kepabeanan)'});
  CERT_GRADE.kuasabc='A';CERT_NAME.kuasabc='Izin Kuasa Hukum Pengadilan Pajak (Kepabeanan & Cukai)';CERT_GRADE.kkuasabc='A';CERT_NAME.kkuasabc='Kursus Persiapan Izin Kuasa Hukum Kepabeanan';
  PREP_OF.kuasabc='kkuasabc';
  SYLLABUS.kkuasabc=[{k:'kbrbc',n:'Keberatan kepabeanan & cukai (PMK 51/PMK.04/2017)',s:'pabean',t:['kepabeanan']},{k:'nilai',n:'Nilai pabean, klasifikasi BTKI & asal barang',s:'pabean',t:['kepabeanan']},{k:'audit',n:'Audit kepabeanan (PMK 114/2024) & penetapan',s:'pabean',t:['kepabeanan']},{k:'acara',n:'Hukum acara banding & PK di Pengadilan Pajak',s:'acara',t:['kup_pp']}];
  PROG_TOPICS.kkuasabc=['kepabeanan','kup_pp'];})();
const _trackOf40=trackOf;trackOf=function(id){if(id==='kuasabc'){const ex=EXAMS.find(e=>e.id==='kuasabc');return{id,n:ex.n,g:'A',cat:'izin',subj:SYLLABUS.kkuasabc,passed:!!S.certs.kuasabc};}return _trackOf40(id);};
const _ssm40=selfStudyMenu;selfStudyMenu=function(o){_ssm40(o);const tab=(o&&o.tab)||S.flags.sstab||'izin';if(tab!=='izin')return;const box=document.querySelector('#panel .box');if(!box||!S.certs.ahlikpb)return;
  const tk=trackOf('kuasabc'),st=mstStatus('kuasabc');box.insertAdjacentHTML('beforeend',tk.passed?'<div class="item" style="opacity:.75"><b>🔒 '+esc(tk.n)+'</b> '+gBadge('A')+'<div class="mut">Sudah lulus.</div></div>':
    '<button class="opt" data-tk40="kuasabc"><b>'+(st.ok?'✅':'📘')+'</b>'+esc(tk.n)+' '+gBadge('A')+'<br><span class="mut">'+st.ready+'/'+st.rows.length+' materi siap · terendah '+Math.round(st.min)+' / syarat '+st.req+'</span></button>');on('[data-tk40]',el=>selfStudySubj(el.dataset.tk40));};

/* ---------- 2. Tax Lawyer & Customs Lawyer ---------- */
function isTaxLawyer(){return !!(S.certs.sh&&S.certs.advokat&&S.certs.kuasa);}
function isCustomsLawyer(){return !!S.certs.kuasabc;}
function lawEnt(e){return e&&e.law?e:null;}
function lawCheck(){if(!S||!S.biz||!S.biz.ents)return;const k=S.biz.ents.kkp,p=S.biz.ents.ppjk;let msg=null;
  if(k&&!k.law&&isTaxLawyer()){k.law=1;msg=['⚖️ TAX LAWYER!',k.name+' kini juga kantor Tax Lawyer: banding, gugatan, dan Peninjauan Kembali bisa ditangani langsung oleh advokat ber-izin kuasa hukum.'];}
  if(p&&!p.law&&isCustomsLawyer()){p.law=1;msg=['⚓ CUSTOMS LAWYER!',p.name+' kini juga kantor Customs Lawyer: klien PPJK bisa meminta banding dan PK kepabeanan.'];}
  if(msg){log(msg[1]);S.flags.lawNew=msg;}}
function lawAnnounce(){const m=S.flags.lawNew;if(!m)return;setTimeout(()=>{if(!$('#modal').classList.contains('hidden')||!document.querySelector('#panel .grid3')||$('#panel').classList.contains('lock')||S.flags.lawNew!==m)return;S.flags.lawNew=null;save();cutin(m[0],'#ffd765',()=>{if(typeof confetti==='function')confetti();modal('<h3>'+esc(m[0])+'</h3><p>'+esc(m[1])+'</p><p class="mut">Litigasi di kantor ini: fee ×1,3 dan success fee ×1,5; klien membawa perkara banding/PK langsung.</p><button class="btn gold" id="ok" style="width:100%">Mantap!</button>');on('#ok',closeModal);});},400);}
function lawCtx(){const e=typeof entCur==='function'?entCur():null;return lawEnt(e);}
const _payout40=payout;payout=function(t,q,vs){const e=lawCtx();if(e&&t&&t.type==="litigasi"&&!vs){const r=_payout40(t,q,vs);const extra=Math.round((r.money||0)*0.3);if(extra>0){S.money+=extra;S.incomeM+=extra;S.yrIncome+=extra;r.money+=extra;}return r;}return _payout40(t,q,vs);};
const _sf40=successFee;successFee=function(saved){const v=_sf40(saved);return lawCtx()?Math.round(v*1.5/1000)*1000:v;};

/* ---------- 3. Sengketa kepabeanan: tahap, NPC, generator ---------- */
Object.assign(NPC,{
  pfpd:{n:'Pak Hendro Wibisono',role:'Pejabat Pemeriksa Dokumen (DJBC)',look:{g:'m',hair:'slick',hc:HAIRC[0],skin:SKINS[2],eye:EYEC[0],suit:'#1d3557',tie:'#e9c46a',glasses:true,badge:true}},
  auditbc:{n:'Bu Dyah Kusumawardani',role:'Auditor Kepabeanan (DJBC)',look:{g:'f',hair:'bun',hc:HAIRC[0],skin:SKINS[1],eye:EYEC[0],suit:'#264653',tie:'#e9c46a',badge:true}},
  telaahbc:{n:'Pak Arief Nugraha',role:'Tim Penelaahan Audit (DJBC)',look:{g:'m',hair:'side',hc:HAIRC[1],skin:SKINS[3],eye:EYEC[0],suit:'#2a4d69',tie:'#c9a227',age:'o'}},
  penelaahbc:{n:'Bu Citra Anggraini',role:'Penelaah Keberatan (DJBC)',look:{g:'f',hair:'hijab',hij:'#3d5a80',skin:SKINS[1],eye:EYEC[0],suit:'#293241',tie:'#ee6c4d',pin:true}},
  terbandingbc:{n:'Pak Yudha Prasetya',role:'Terbanding (DJBC)',look:{g:'m',hair:'short',hc:HAIRC[0],skin:SKINS[2],eye:EYEC[0],suit:'#1b263b',tie:'#e0a458',badge:true}}});
const BC_STG={cinp:{n:'Penelitian dokumen · NPD/INP & DNP',chain:'bcnilai',boss:'pfpd',turns:5,pow:1,hrs:3,written:1},
  cdts:{n:'Audit kepabeanan · Tanggapan DTS',chain:'bcaudit',boss:'auditbc',turns:5,pow:1.15,hrs:3,written:1},
  cpa:{n:'Audit kepabeanan · Pembahasan Akhir',chain:'bcaudit',boss:'auditbc',aide:'telaahbc',turns:6,pow:1.35,hrs:3},
  ckbr:{n:'Keberatan kepabeanan · Surat & penelitian',chain:'bckbr',boss:'penelaahbc',turns:6,pow:1.3,hrs:3,written:1}};
Object.assign(STG,BC_STG);Object.assign(CHAIN,{bcnilai:['cinp'],bcaudit:['cdts','cpa'],bckbr:['ckbr']});Object.assign(CHAIN_N,{bcnilai:'Penelitian Nilai/Tarif',bcaudit:'Audit Kepabeanan',bckbr:'Keberatan Kepabeanan'});
WEAK_N.pab='Kepabeanan (klasifikasi, nilai pabean, asal barang)';
Object.assign(ALLY_W,{joko:'pab',putri:'pab',lia:'pab',rudi:'pab',hamid:'pab',dirga:'pab'});
const BC_INTRO={cinp:['Selamat siang. Saya '+NPC.pfpd.n+', Pejabat Pemeriksa Dokumen.','Nilai pabean dan/atau tarif dalam PIB klien kami ragukan. Informasi Nilai Pabean sudah terbit; serahkan Deklarasi Nilai Pabean beserta dokumen pendukung dalam 3 hari kerja.'],
  cdts:['Saya '+NPC.auditbc.n+', ketua tim audit kepabeanan.','Daftar Temuan Sementara sudah kami sampaikan. Tanggapi secara tertulis; temuan yang tidak disetujui akan dibahas dalam Pembahasan Akhir.'],
  cpa:['Ini Pembahasan Akhir atas DTS yang belum disepakati. Hadir pula '+NPC.telaahbc.n+' dari Tim Penelaahan.','Perbedaan penafsiran peraturan bisa kita bahas di sini sebelum Laporan Hasil Audit disusun.'],
  ckbr:['Saya '+NPC.penelaahbc.n+', penelaah keberatan Direktorat Jenderal Bea dan Cukai.','Berkas keberatan beserta jaminan sudah kami terima. Direktur Jenderal wajib memutus dalam 60 hari sejak tanda terima berkas.']};
let CUR_DOM=null,_NPC_TB=null;
function bcDomOn(on){if(on&&CUR_DOM!=='bc'){CUR_DOM='bc';_NPC_TB=NPC.terbanding;NPC.terbanding=NPC.terbandingbc;}else if(!on&&CUR_DOM==='bc'){CUR_DOM=null;if(_NPC_TB)NPC.terbanding=_NPC_TB;_NPC_TB=null;}}
function bcCtx(){const e=typeof entCur==='function'?entCur():null;if(e)return e.t==='ppjk';return S.track==='emp'&&!!S.emp&&S.emp.sec==='ppjk'&&S.rank>=6;}
function bcPool(st,maxG){return [...DISPUTES.values()].filter(a=>a.dom==='bc'&&(!a.st||a.st.includes(st))&&gI(a.g)<=maxG);}
function bcClient(){const k=pick(['badan','badan','pma']);return{name:k==='pma'?'PT '+pick(FOR)+' '+pick(CO2)+' Indonesia':coName(),kind:pick(['Importir umum','Importir produsen','Perusahaan kawasan berikat','Penerima fasilitas KITE','Importir AEO']),kk:k,g:null,sector:pick(SECT)};}
function bcEvidence(D){const need=[...new Set(D.F.map(f=>f.ev).filter(Boolean))];const pool=[...EVID.keys()].filter(k=>/^e_bc_/.test(k)&&!need.includes(k));return shuffle(need.concat(shuffle(pool).slice(0,Math.max(3,6-need.length))));}
function newBCDispute(kind,o){o=o||{};const g=o.grade||pick(taskGrades());const maxG=Math.max(gI(g),1);
  const st={inp:'inpbc',audit:'auditbc',kbr:'kbrbc',banding:'banding',pk:'banding'}[kind];let pool=bcPool(st,maxG);if(pool.length<2)pool=bcPool(st,4);if(!pool.length)return null;
  const cl=bcClient();const nF=kind==='inp'?1+(Math.random()<.35?1:0):Math.min(pool.length,({0:1,1:2,2:2,3:3,4:3})[gI(g)]+(Math.random()<.3?1:0));
  const ctx={V:coName(),F:pick(FOR),P:pick(NAMES_M),CITY:pick(CITY),Y:String(2024+ri(0,2)),kk:cl.kk};
  const F=shuffle(pool).slice(0,nF).map(a=>{const f=makeFinding(a,ctx,g);f.tax=a.tax;f.topic='kepabeanan';return f;});if(F.length&&F.every(f=>f.valid))F[0].valid=false;
  const stage0={inp:'cinp',audit:'cdts',kbr:'ckbr',banding:'sb',pk:'mpk'}[kind];const id='d'+(S.nid++);
  const D={id,kind:'bc_'+kind,dom:'bc',client:cl,grade:g,F,stage:stage0,look:genLook(),legacy:null,evx:{},given:{},log:[],saved:0,paid:0,start:S.day};
  if(kind==='pk')D.F.forEach(f=>{f.lost=1;f.acc=30+ri(0,15);});
  D.evs=bcEvidence(D);S.dsp[id]=D;return dTask(D);}
/* PK baru untuk Tax Lawyer (klien kalah banding bersama kuasa lain) */
function newTaxPK(){const t=newDispute('banding');if(!t)return null;const D=S.dsp[t.data.dsp];D.kind='pk';D.stage='mpk';D.F.forEach(f=>{f.lost=1;f.acc=28+ri(0,15);});return dTask(D);}
const _dArch40=dArchPool;dArchPool=function(stage,kk,maxG){return _dArch40(stage,kk,maxG).filter(a=>a.dom!=='bc');};
/* jalannya tahap */
const _dRun40=dRun;dRun=function(t){const D=t&&t.data&&S.dsp[t.data.dsp];bcDomOn(!!(D&&D.dom==='bc'));if(D&&D.dom==='bc'&&typeof actFX==='function')actFX('meet');return _dRun40(t);};
const _sceneKPP40=sceneKPP;sceneKPP=function(){if(CUR_DOM==='bc'){setMusic('tense');setVeh(false);setBg(room({wall:'#e7ece4',floor:'#8f9a8a',win:'small',desk:'table',deskX:80,deskY:244,props:['plant','frames','shelf'],sign:'KANTOR PABEAN',brandCol:'#1d4e5f',signX:210,signW:175,signFs:12}));return;}_sceneKPP40();};
const _battle40=battle;battle=function(t,D){if(D.stage==='ckbr'&&!D.kbrF)return bcKbrFormal(t,D,()=>battle(t,D));return _battle40(t,D);};
const _say40=say;say=function(lines,done){if(CUR_DOM==='bc'&&window.__B&&BC_INTRO[(window.__B.D||{}).stage]){const st=window.__B.D.stage;const boss=STG[st].boss;
    lines=(lines||[]).flatMap(L=>L&&L.t==='Mari kita mulai.'?BC_INTRO[st].map((x,i)=>({w:boss,ex:i?'talk':'neutral',t:x})):[L]);}return _say40(lines,done);};
function bcKbrFormal(t,D,cb){sceneKPP();setChars([{w:'penelaahbc',pos:'right',ex:'neutral'},{w:'me',pos:'left',ex:'think'}]);
  const items=[{q:'Paling lama kapan keberatan atas penetapan '+D.client.name+' harus diajukan?',o:['60 hari sejak tanggal penetapan','3 bulan sejak SPTNP dikirim','30 hari sejak barang keluar','14 hari kerja sejak pemeriksaan fisik'],a:0,ex:'PMK 51/PMK.04/2017 s.t.d.d. PMK 136/PMK.04/2022 (keberatan cukai: 30 hari sejak surat tagihan diterima).'},
    {q:'Centang syarat pengajuan keberatan kepabeanan:',o:['Diajukan tertulis kepada Direktur Jenderal Bea dan Cukai','Menyerahkan jaminan sebesar tagihan (kecuali tagihan sudah dilunasi)','Mengemukakan alasan disertai dokumen pendukung','Diajukan langsung ke Pengadilan Pajak','Tidak perlu jaminan karena tagihan otomatis tertangguh'],a:[0,1,2],ex:'Jaminan bermasa 60 hari sejak tanda terima berkas; jaminan tidak wajib bila tagihan sudah dilunasi.'},
    {q:'Bila Direktur Jenderal tidak memutus dalam 60 hari sejak tanda terima berkas, keberatan…',o:['Dianggap dikabulkan','Dianggap ditolak','Otomatis menjadi banding','Diperpanjang 60 hari lagi'],a:0,ex:'PMK 51/PMK.04/2017 s.t.d.d. PMK 136/PMK.04/2022.'}];
  quizSteps({title:'Keberatan kepabeanan · syarat formal',head:()=>dHead(D),items},(sc)=>{D.kbrF=1;D.kbrBonus=Math.round((sc-0.5)*12);save();cb();});}
/* hasil per tahap */
const _dNext40=dNext;dNext=function(D,F,B){if(D.dom!=='bc'||!BC_STG[D.stage])return _dNext40(D,F,B);const op=dOpen(D);const cl=D.client.name;
  const reopen=()=>D.F.forEach(f=>{if(f.st==='open')f.hp=Math.min(100,f.valid?100:f.hp+15);});
  if(D.stage==='cinp'){if(!op.length){D.done='nilai-ok';return '✅ DNP dan dokumen pendukung diterima. Nilai pabean dan tarif sesuai PIB — tidak terbit SPTNP.';}
    reopen();D.stage='ckbr';D.kbrF=0;S.tasks.push(dTask(D,ri(4,6)));return '📄 Pejabat menerbitkan <b>SPTNP</b> (kekurangan bea masuk & PDRI ±'+fmtRp(op.reduce((a,f)=>a+f.amt,0))+'; sanksi administrasi dapat menyertai). '+cl+' meminta kamu menyusun <b>keberatan</b> (60 hari sejak penetapan, dengan jaminan). Tugas masuk inbox.';}
  if(D.stage==='cdts'){D.stage='cpa';S.tasks.push(dTask(D,ri(3,4)));return op.length?'📨 '+op.length+' temuan belum disetujui dan berlanjut ke <b>Pembahasan Akhir</b> bersama Tim Penelaahan. Tahap berikutnya masuk inbox.':'✅ Semua temuan DTS terjawab. Pembahasan Akhir tinggal formalitas.';}
  if(D.stage==='cpa'){if(!op.length){D.done='lha';return '📄 BAHA ditandatangani dan LHA terbit tanpa tagihan tersisa (temuan yang diakui dilunasi). Audit selesai.';}
    reopen();D.stage='ckbr';D.kbrF=0;S.tasks.push(dTask(D,ri(4,6)));return '📄 LHA terbit dan Direktur Jenderal menerbitkan <b>SPKTNP</b> atas '+op.length+' temuan (±'+fmtRp(op.reduce((a,f)=>a+f.amt,0))+'). '+cl+' mengajukan <b>keberatan</b> lewat kantormu. Tugas masuk inbox.';}
  if(D.stage==='ckbr'){if(!op.length){D.done='kbr-ok';return '✅ Keputusan Direktur Jenderal: <b>mengabulkan seluruhnya</b>. Jaminan dikembalikan. Total tagihan batal: '+fmtRp(D.saved)+'.';}
    if(isCustomsLawyer()){D.stage='sb';D.F.forEach(f=>{if(f.st==='open')f.acc=28+Math.round((100-f.hp)/3);});S.tasks.push(dTask(D,ri(4,6)));return '⚖️ Keputusan keberatan: <b>'+(op.length<D.F.length?'mengabulkan sebagian':'menolak')+'</b>. '+cl+' menunjukmu sebagai kuasa hukum <b>banding ke Pengadilan Pajak</b> (60 hari sejak keputusan diterima; pungutan dilunasi). Tugas Surat Banding masuk inbox.';}
    D.done='kbr';return '⚖️ Keputusan keberatan: sebagian tagihan tetap. Banding butuh <b>Izin Kuasa Hukum Pengadilan Pajak bidang Kepabeanan & Cukai</b> — klien menunjuk kuasa hukum lain.';}
  return '';};
/* Surat Banding kepabeanan: syarat formal Pasal 95 UU Kepabeanan & UU 14/2002 */
const _letter40=stageLetter;stageLetter=function(t,D){if(D.dom!=='bc')return _letter40(t,D);
  const OKs=['Diajukan paling lama 60 hari sejak keputusan keberatan diterima','Pungutan yang terutang telah dilunasi','Ditulis dalam bahasa Indonesia','Satu Surat Banding untuk satu keputusan, dengan alasan jelas dan salinan keputusan'];
  const BADs=['Diajukan ke Kantor Pabean yang menerbitkan SPTNP','Ditandatangani di hadapan notaris','Menggabungkan beberapa keputusan keberatan dalam satu surat'];
  const _qs=quizSteps;quizSteps=function(o,cb){quizSteps=_qs;if(o&&o.items&&o.items[0]&&/syarat formal/.test(o.items[0].q||'')){const opts=OKs.concat(BADs);o.items[0]=Object.assign({},o.items[0],{o:opts,a:OKs.map((x,i)=>i),ex:'Pasal 95 UU Kepabeanan dan Pasal 35–37 UU 14/2002 tentang Pengadilan Pajak.'});o.title='Surat Banding kepabeanan · syarat formal';}return _qs(o,cb);};
  try{return _letter40(t,D);}finally{quizSteps=_qs;}};
/* penggantian istilah pajak → kepabeanan selama sengketa bea cukai tampil */
const BC_REPL=[[/Direktorat Jenderal Pajak/g,'Direktorat Jenderal Bea dan Cukai'],[/Direktur Jenderal Pajak/g,'Direktur Jenderal Bea dan Cukai'],[/\bDJP\b/g,'DJBC'],[/Pasal 26A ayat \(4\) KUP/g,'ketentuan pembuktian UU 14/2002'],[/Pasal 27 ayat \(5a\) KUP/g,'Pasal 95 UU Kepabeanan'],[/Pasal 27 KUP/g,'Pasal 95 UU Kepabeanan'],
  [/3 bulan sejak (Surat )?Keputusan Keberatan diterima/gi,'60 hari sejak keputusan keberatan diterima'],[/\bSKP\b/g,'SPTNP/SPKTNP'],[/\bKPP\b/g,'Kantor Pabean'],[/Wajib Pajak/g,'importir'],[/pajak terutang/gi,'pungutan negara terutang'],[/Pajak yang/g,'Pungutan yang']];
function bcTextFix(root){if(CUR_DOM!=='bc'||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{let v=n.nodeValue,o=v;BC_REPL.forEach(([a,b])=>{v=v.replace(a,b);});if(v!==o)n.nodeValue=v;});}
(function bcObserve(){const go=()=>{['#panel','#mbody','#dlg'].forEach(sel=>{const el=document.querySelector(sel);if(!el||el.__bcObs)return;el.__bcObs=1;new MutationObserver(ms=>{if(CUR_DOM!=='bc')return;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)bcTextFix(n);else if(n.nodeType===3&&n.parentNode)bcTextFix(n.parentNode);}));}).observe(el,{childList:true,subtree:true});});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
const _office40=office;office=function(){bcDomOn(false);return _office40.apply(this,arguments);};
const _lobby40=lobby;lobby=function(){bcDomOn(false);lawCheck();const r=_lobby40.apply(this,arguments);lawAnnounce();return r;};

/* ---------- 4. tugas dari klien PPJK & Tax Lawyer ---------- */
const _genTasks40=genTasks;genTasks=function(){const made=_genTasks40.apply(this,arguments)||[];try{
    const openD=dom=>S.tasks.filter(t=>!t.done&&t.data&&t.data.dsp&&((S.dsp[t.data.dsp]||{}).dom||'tax')===dom).length;
    if(bcCtx()&&openD('bc')<2&&Math.random()<0.5){const lit=isCustomsLawyer()&&Math.random()<0.35;const kind=lit?pick(['banding','banding','pk']):pick(['inp','inp','audit','kbr']);const t=newBCDispute(kind);if(t){S.tasks.push(t);made.push(t);}}
    const e=lawCtx();if(e&&e.t==='kkp'&&S.tasks.filter(t=>!t.done&&t.type==='litigasi').length<2&&Math.random()<0.3){const t=Math.random()<0.4?newTaxPK():makeTask('litigasi');if(t){S.tasks.push(t);made.push(t);}}
  }catch(err){console.warn(err);}return made;};
const _startDay40=startDay;startDay=function(resume){_startDay40(resume);try{lawCheck();}catch(e){}};

/* ---------- 5. info di Karier & Holding ---------- */
const _car40=MENUS.car;MENUS.car=function(){_car40.apply(this,arguments);const bk=$('#panel #bk');if(!bk)return;const ck=(ok,t)=>'<div>'+(ok?'✅':'⬜')+' '+t+'</div>';
  bk.insertAdjacentHTML('beforebegin','<div class="box"><h3>⚖️ Tax Lawyer & ⚓ Customs Lawyer</h3><div class="mut"><b>Tax Lawyer</b> (KKP sekaligus kantor hukum pajak):'+ck(S.certs.sh,'S.H.')+ck(S.certs.advokat,'Advokat (PKPA → UPA → sumpah)')+ck(S.certs.kuasa,'Izin Kuasa Hukum Pengadilan Pajak · Perpajakan')+ck(S.biz&&S.biz.ents&&S.biz.ents.kkp,'Memiliki KKP')+
    '<div style="margin-top:6px"><b>Customs Lawyer</b> (PPJK sekaligus kantor hukum kepabeanan):</div>'+ck(S.certs.ahlikpb,'Ahli Kepabeanan')+ck(S.certs.kuasabc,'Izin Kuasa Hukum Pengadilan Pajak · Kepabeanan & Cukai')+ck(S.biz&&S.biz.ents&&S.biz.ents.ppjk,'Memiliki PPJK')+
    '<div style="margin-top:6px">Klien PPJK membawa penelitian dokumen (INP/DNP), audit kepabeanan, dan keberatan; banding & PK kepabeanan butuh izin kuasa hukum bidang kepabeanan.</div></div></div>');};
const _hold40=MENUS.holding;MENUS.holding=function(id,tab){const r=_hold40.apply(this,arguments);try{const p=$('#panel');const ents=S.biz&&S.biz.ents?Object.values(S.biz.ents).filter(e=>e&&e.law):[];if(!ents.length||!p)return r;
    const first=p.querySelector('.box');if(first&&!p.querySelector('.law40'))first.insertAdjacentHTML('afterend','<div class="box law40"><div class="mut">'+ents.map(e=>(e.t==='kkp'?'⚖️ <b>Tax Lawyer</b> · ':'⚓ <b>Customs Lawyer</b> · ')+esc(e.name)+' — litigasi fee ×1,3, success fee ×1,5').join('<br>')+'</div></div>');}catch(e){}return r;};
