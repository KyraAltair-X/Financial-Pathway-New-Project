/* ===================== v5.0 — Penyelenggara sertifikasi, pilihan kampus (A–SS) + tes LoA, soft skill sampai SS, trofi pendidikan ===================== */
/* ---------- 1. Penyelenggara/penerbit setiap program & ujian (diverifikasi November 2026) ---------- */
const ORG50={
 brevetAB:'IAI (Pelatihan Pajak Terapan Brevet A & B Terpadu); juga lembaga kursus berizin seperti IKPI dan perguruan tinggi',
 brevetC:'IAI dan lembaga kursus perpajakan berizin (IKPI, tax center perguruan tinggi)',
 cafb:'IAI — Certificate in Accounting, Finance & Business (tingkat dasar sertifikasi CA; sebutan BFA)',
 cpma:'IAMI — Institut Akuntan Manajemen Indonesia',
 ca:'Perguruan tinggi penyelenggara PPAk (gelar Ak.); sertifikasi CA oleh IAI',
 cpaid:'IAPI — Institut Akuntan Publik Indonesia',
 acca:'ACCA — Association of Chartered Certified Accountants (Inggris)',
 cgma:'AICPA & CIMA (Association of International Certified Professional Accountants)',
 cfa1:'CFA Institute (Amerika Serikat)',cfa2:'CFA Institute (Amerika Serikat)',cfa3:'CFA Institute (Amerika Serikat)',cfa:'CFA Institute (Amerika Serikat)',
 adit:'CIOT — Chartered Institute of Taxation (Inggris)',
 pkpa:'Organisasi Advokat (UU 18/2003), umumnya bekerja sama dengan fakultas hukum',
 ukpA:'Unit Pengelola Uji Kompetensi Kementerian Keuangan → Surat Keterangan Kompetensi (PMK 55/2026 Pasal 7–10)',ukpB:'Unit Pengelola Uji Kompetensi Kementerian Keuangan → SKK (PMK 55/2026 Pasal 7–10)',ukpC:'Unit Pengelola Uji Kompetensi Kementerian Keuangan → SKK (PMK 55/2026 Pasal 7–10)',
 asosiasi:'Asosiasi Konsultan Pajak yang ditetapkan Menteri Keuangan (PMK 55/2026 Pasal 5 ayat (2) huruf c)',
 kuasa:'Ketua Pengadilan Pajak menerbitkan izin kuasa hukum (PMK 184/PMK.01/2017; PER-1/PP/2024)',kuasabc:'Ketua Pengadilan Pajak menerbitkan izin kuasa hukum (PMK 184/PMK.01/2017; PER-1/PP/2024)',
 upa:'Organisasi Advokat (UU 18/2003 Pasal 3)',
 usp:'MAPPI — Komite Ujian Sertifikasi Penilai (KUSP-MAPPI)',
 ahlikpb:'BPPK Kementerian Keuangan c.q. Pusdiklat Bea dan Cukai (PER-5/PP/2021 s.t.d.d. PER-4/PP/2025)',
 izinab:'Izin: Menteri Keuangan c.q. PPPK (PMK 216/PMK.01/2017); pembekalan pre-application oleh IAI',
 izinap:'Izin: Menteri Keuangan c.q. PPPK (UU 5/2011); syarat sertifikat CPA dari IAPI',
 kab5:'IAI — pre-application training calon Akuntan Berpraktik',
 sh:'Fakultas hukum — pilih kampus',pnl:'Sekolah Vokasi UGM — pilih kampus',s2:'Pascasarjana dalam negeri — pilih kampus',s3:'Program doktor ilmu hukum dalam negeri — pilih kampus',
 llm:'Perguruan Tinggi Utama Dunia (PTUD) — pilih kampus',jd:'Sekolah hukum Amerika Serikat dalam daftar PTUD — pilih kampus',phd:'Perguruan Tinggi Utama Dunia (PTUD) — pilih kampus'};
(function fix50(){const setP=(id,o)=>{const p=PROGRAMS.find(x=>x.id===id);if(p){Object.assign(p,o);CERT_NAME[id]=p.n;}};const setE=(id,o)=>{const e=EXAMS.find(x=>x.id===id);if(e){Object.assign(e,o);CERT_NAME[id]=e.n;}};
  setP('cpma',{n:'CPMA (IAMI)'});setP('cafb',{n:'CAFB — Certificate in Accounting, Finance & Business (IAI)'});
  setP('pnl',{n:'Sarjana Terapan (D-IV) Manajemen & Penilaian Properti',perk:'Gelar sarjana terapan penilaian: syarat Ujian Sertifikasi Penilai MAPPI; topik Penilaian & PBB ×1,2'});
  setP('kusp',{reqT:'Sarjana Terapan Penilaian Properti'});setE('usp',{n:'Ujian Sertifikasi Penilai (USP) — MAPPI',reqT:'Sarjana Terapan Penilaian Properti'});
  setE('ahlikpb',{fee:1e6});setE('izinab',{n:'Izin Akuntan Berpraktik (PPPK Kemenkeu)',cn:'Akuntan Berpraktik (izin KJA)'});setE('izinap',{n:'Izin Akuntan Publik (PPPK Kemenkeu) — verifikasi pengalaman & uji',cn:'Akuntan Publik (izin KAP)'});
  setP('kab5',{n:'Pre-Application Training Akuntan Berpraktik (IAI)'});setP('kap5',{n:'Kursus Persiapan Izin Akuntan Publik'});
  setP('s2',{n:'S2 Magister bidang Perpajakan / Fiskal'});setP('s3',{n:'S3 Doktor Ilmu Hukum (disertasi hukum pajak)'});
  setP('llm',{n:'Master Perpajakan Internasional (LL.M./MSc) — luar negeri'});setP('jd',{n:'Juris Doctor (J.D.) — Amerika Serikat'});setP('phd',{n:'Doktor Hukum Pajak (Ph.D./DPhil/S.J.D.) — luar negeri'});})();
/* ---------- 2. Kampus: dalam negeri 5 kampus unggulan (A–S); luar negeri hanya PTUD (S–SS) ---------- */
const TIER50={2:{cost:1,n:1,thr:60,q:1,loaN:5,loaOk:3,loaFee:0.5e6,kom:0,rep:2},3:{cost:1.6,n:1.15,thr:70,q:1.25,loaN:6,loaOk:5,loaFee:2e6,kom:35,rep:6},4:{cost:2.6,n:1.3,thr:80,q:1.5,loaN:8,loaOk:7,loaFee:5e6,kom:50,rep:15}};
const C5=(id,n,prog,t,ov,fl)=>({id,n,prog,t,ov:!!ov,fl:fl||'🇮🇩'});
const CAMPUS={
 sh:[C5('ui','Universitas Indonesia','Fakultas Hukum — S1 Ilmu Hukum',3),C5('ugm','Universitas Gadjah Mada','Fakultas Hukum — S1 Ilmu Hukum',3),C5('unpad','Universitas Padjadjaran','Fakultas Hukum — S1 Ilmu Hukum',2),C5('unair','Universitas Airlangga','Fakultas Hukum — S1 Ilmu Hukum',2),C5('undip','Universitas Diponegoro','Fakultas Hukum — S1 Ilmu Hukum',2)],
 pnl:[C5('ugm','Universitas Gadjah Mada','Sekolah Vokasi — Sarjana Terapan Manajemen & Penilaian Properti',3)],
 s2:[C5('ui','Universitas Indonesia','FIA — Magister Ilmu Administrasi, konsentrasi kebijakan fiskal & perpajakan',3),C5('ugm','Universitas Gadjah Mada','FEB — Magister Akuntansi (mata kuliah perpajakan)',3),C5('unair','Universitas Airlangga','FEB — Magister Akuntansi (mata kuliah perpajakan)',2),C5('undip','Universitas Diponegoro','FEB — Magister Akuntansi (mata kuliah perpajakan)',2),C5('ub','Universitas Brawijaya','FIA — Magister Ilmu Administrasi',2)],
 s3:[C5('ui','Universitas Indonesia','Program Doktor Ilmu Hukum',3),C5('ugm','Universitas Gadjah Mada','Program Doktor Ilmu Hukum',3),C5('unpad','Universitas Padjadjaran','Program Doktor Ilmu Hukum',2),C5('unair','Universitas Airlangga','Program Doktor Ilmu Hukum',2),C5('undip','Universitas Diponegoro','Program Doktor Ilmu Hukum',2)],
 llm:[C5('oxford','University of Oxford','MSc in Taxation',4,1,'🇬🇧'),C5('cambridge','University of Cambridge','LL.M. (mata kuliah hukum pajak)',4,1,'🇬🇧'),C5('harvard','Harvard University','Harvard Law School — LL.M.',4,1,'🇺🇸'),C5('lund','Lund University','Master in European and International Tax Law',3,1,'🇸🇪'),C5('nus','National University of Singapore','NUS Law — LL.M.',3,1,'🇸🇬')],
 jd:[C5('harvard','Harvard University','Harvard Law School — J.D.',4,1,'🇺🇸'),C5('yale','Yale University','Yale Law School — J.D.',4,1,'🇺🇸'),C5('stanford','Stanford University','Stanford Law School — J.D.',4,1,'🇺🇸'),C5('penn','University of Pennsylvania','Penn Carey Law — J.D.',3,1,'🇺🇸'),C5('cornell','Cornell University','Cornell Law School — J.D.',3,1,'🇺🇸')],
 phd:[C5('oxford','University of Oxford','DPhil in Law (hukum pajak)',4,1,'🇬🇧'),C5('cambridge','University of Cambridge','PhD in Law (hukum pajak)',4,1,'🇬🇧'),C5('harvard','Harvard University','Harvard Law School — S.J.D.',4,1,'🇺🇸'),C5('lund','Lund University','Doktor (PhD) hukum pajak',3,1,'🇸🇪'),C5('lmu','Ludwig-Maximilians-Universität München','Promotion — Dr. iur. (hukum pajak)',3,1,'🇩🇪')]};
const CAMPUS_PROGS=Object.keys(CAMPUS);
const campusOf=(pid,cid)=>(CAMPUS[pid]||[]).find(c=>c.id===cid);
const E50=()=>{S.edu50=S.edu50||{};const o=S.edu50;o.loa=o.loa||{};o.campus=o.campus||{};o.cool=o.cool||{};o.grads=o.grads||[];return o;};
const loaKey=(p,c)=>p+':'+c;
function loaValid(p,c){const d=E50().loa[loaKey(p,c)];return d!=null&&S.day-d<=DPY;}
function campusCost(p,C){return Math.round(p.cost*TIER50[C.t].cost/1e5)*1e5;}
function komNeed(C){return TIER50[C.t].kom+(C.ov?10:0);}
function campusModal(pid){const p=PROGRAMS.find(x=>x.id===pid);if(!p)return;const L=CAMPUS[pid]||[];const ov=L.some(c=>c.ov);const slot=(S.phase==='malam'||S.phase==='libur')&&S.eve>0;const busy=!!S.study;const lock=p.req&&!p.req(S);
  const row=C=>{const T=TIER50[C.t];const k=loaKey(pid,C.id);const has=loaValid(pid,C.id);const cd=(E50().cool[k]||0)>S.day;const km=komNeed(C);const komOK=eff('KOM')>=km;const cost=campusCost(p,C);
    return '<div class="item" style="border-left:4px solid '+(C.t>=4?'#ff7ad9':C.t>=3?'#ffd65a':'#7fd1ff')+'"><div class="row sp"><b>'+C.fl+' '+esc(C.n)+'</b>'+gBadge(GRADES[C.t])+'</div><div class="mut">'+esc(C.prog)+'<br>Biaya '+fmtRp(cost)+' · '+Math.round(((typeof progN40==='function'?progN40:progN)(pid))*T.n)+' pertemuan · lulus ujian akhir ≥ '+T.thr+' · kualitas materi ×'+String(T.q).replace('.',',')+' (stat kelulusan)'+(km?' · KOM ≥ '+km+(C.ov?' (setara skor bahasa Inggris akademik)':''):'')+'</div>'+
      '<div class="row wrap" style="margin-top:4px">'+(has?'<span class="tag" style="color:var(--green)">✉️ LoA diterima</span><button class="btn sm gold" data-en5="'+C.id+'" '+(busy||lock||S.money<cost?'disabled':'')+'>🎓 Daftar '+fmtRp(cost)+'</button>':
        '<button class="btn sm" data-lo5="'+C.id+'" '+(lock||cd||!komOK||!slot||S.money<T.loaFee?'disabled':'')+'>✉️ Tes LoA · '+T.loaN+' soal · '+fmtRp(T.loaFee)+'</button><span class="mut" style="font-size:11px">'+(lock?'🔒 '+esc(p.reqT):cd?'coba lagi '+(E50().cool[k]-S.day)+' hari':!komOK?'KOM-mu '+Math.floor(eff('KOM'))+'/'+km:!slot?'tes diadakan malam/akhir pekan':'lulus bila benar ≥ '+T.loaOk)+'</span>')+'</div></div>';};
  const m=modal('<h3>🏫 Pilih kampus · '+esc(p.n)+'</h3><div class="mut">'+(ov?'Luar negeri: hanya kampus dalam daftar Perguruan Tinggi Utama Dunia (PTUD) LPDP 2026.':'Dalam negeri: lima kampus unggulan untuk bidang ini.')+' Tier lebih tinggi = LoA lebih sulit, biaya lebih mahal, materi lebih berkualitas, dan standar kelulusan lebih tinggi. LoA berlaku 1 tahun.</div>'+L.map(row).join('')+'<button class="btn ghost" id="cx5" style="width:100%;margin-top:6px">Tutup</button>');
  on('#cx5',closeModal,m);on('[data-lo5]',el=>loaTest(pid,el.dataset.lo5),m);on('[data-en5]',el=>campusEnroll(pid,el.dataset.en5),m);}
function loaItems(p,C){const T=TIER50[C.t];const cap=Math.min(4,gI(p.g)+(C.t>=4?1:0));let pool=progFacts(p.id).filter(f=>gI(f.g)<=cap);
  if(pool.length<T.loaN)pool=pool.concat(factPool({topics:PROG_TOPICS[p.id]||['kup_pp','etika','bisnis'],cap}).filter(f=>!pool.includes(f)));
  if(pool.length<T.loaN)pool=pool.concat(factPool({cap}).filter(f=>!pool.includes(f)));return shuffle(pool.slice()).slice(0,T.loaN);}
function loaTest(pid,cid){const p=PROGRAMS.find(x=>x.id===pid),C=campusOf(pid,cid);if(!p||!C)return;const T=TIER50[C.t];if(S.money<T.loaFee)return toast('Biaya tes kurang');closeModal();S.money-=T.loaFee;useSlot();save();hud();
  sceneClass('SELEKSI '+C.n.toUpperCase());setChars([{w:p.lect||'dosen_m',ex:'neutral'}]);const items=loaItems(p,C);
  say([{w:p.lect||'dosen_m',ex:'neutral',t:'Selamat datang di seleksi '+C.prog+', '+C.n+'. Tes akademik '+items.length+' soal; Letter of Acceptance diberikan bila benar minimal '+T.loaOk+'.'}],()=>{
    v3Quiz({title:'Tes LoA · '+C.n,sub:C.prog,items,penalty:false},(ok,n)=>{const need=Math.min(T.loaOk,n);const pass=ok>=need;const k=loaKey(pid,cid);
      if(pass){E50().loa[k]=S.day;S.cnt.loa=(S.cnt.loa||0)+1;SFX.quest();cutin('LoA DITERIMA!','#7cf0c0');log('LoA '+C.n+' — '+C.prog);}else E50().cool[k]=S.day+DPM;save();checkTro&&checkTro();
      modal('<h3>'+(pass?'✉️ Letter of Acceptance':'Belum diterima')+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+ok+'/'+n+'</div><p class="mut">'+(pass?esc(C.n)+' menerima kamu di '+esc(C.prog)+'. LoA berlaku 1 tahun — daftar dari menu Pendidikan › Pendidikan akademis.':'Panitia seleksi belum menerima. Coba lagi 1 bulan lagi, atau pilih kampus dengan tier lebih rendah.')+'</p><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');
      on('#ok',()=>{closeModal();if(pass)campusModal(pid);else lobby();});});});}
function campusEnroll(pid,cid){const p=PROGRAMS.find(x=>x.id===pid),C=campusOf(pid,cid);if(!p||!C||S.study||!loaValid(pid,cid))return;const cost=campusCost(p,C);if(S.money<cost)return toast('Biaya kuliah kurang');
  S.money-=cost;const T=TIER50[C.t];S.study={id:p.id,i:0,exam:false,n:Math.round(((typeof progN40==='function'?progN40:progN)(p.id))*T.n),n40:1,course:false,cday:-1,cn:0,campus:cid,tier:C.t};delete E50().loa[loaKey(pid,cid)];
  log('Kuliah '+C.prog+' di '+C.n);toast('🎓 Kuliah di '+C.n+' dimulai malam ini');save();hud();closeModal();MENUS.edu('acad');}
/* standar kelulusan & bonus kualitas kampus pada ujian akhir */
const _fe50=finalExam;finalExam=function(cb){const st=S.study;const pr=st&&PROGRAMS.find(p=>p.id===st.id);const C=st&&pr&&st.campus?campusOf(pr.id,st.campus):null;if(!C||st.course||pr.prep)return _fe50.apply(this,arguments);
  const T=TIER50[C.t];const had=!!S.certs[pr.id];const rq=runQuiz;
  runQuiz=function(o,cbq){if(!o||!/Ujian akhir/.test(o.title||''))return rq.apply(this,arguments);runQuiz=rq;
    return rq.call(this,o,(score,order,ans)=>{const adj=score>=T.thr?Math.max(60,score):Math.min(59,score);cbq(adj,order,ans);
      try{const v=document.querySelector('#mbody .verdict');if(v)v.textContent=score+' · standar kelulusan kampus '+T.thr;
        if(!had&&S.certs[pr.id]){const add={};for(const k in pr.eff){const x=Math.round(pr.eff[k]*(T.q-1));if(x>0){S.stats[k]+=x;add[k]=x;}}if(C.ov){S.stats.NET+=2;add.NET=(add.NET||0)+2;}S._p.rep=(S._p.rep||0)+T.rep;
          E50().campus[pr.id]=C.id;E50().grads.push({p:pr.id,c:C.id,t:C.t,ov:C.ov,day:S.day});save();checkTro&&checkTro();
          const ok=document.querySelector('#mbody #ok');if(ok)ok.insertAdjacentHTML('beforebegin','<div class="stmt">🏫 Lulusan '+C.fl+' <b>'+esc(C.n)+'</b> '+gBadge(GRADES[C.t])+' · bonus kualitas: '+(Object.keys(add).length?Object.entries(add).map(x=>x[0]+' +'+x[1]).join(' · '):'—')+' · reputasi +'+T.rep+'</div>');}}catch(e){console.warn(e);}});};
  return _fe50.apply(this,arguments);};
/* ---------- 3. Soft skill praktisi & konsultan sampai grade SS ---------- */
const SOFT50=[
 {id:'nego2',n:'Advanced Negotiation & Dispute Resolution',g:'A',cost:15e6,eff:{KAR:4,KOM:3,INT:1},perk:'Negosiasi sengketa & mediasi: KAR, KOM, INT naik',req:s=>!!(s.certs.nego||s.certs.client),reqT:'Negotiation Skill atau Client Relationship',lect:'dosen_f',after:'lead',syl:[['Kepentingan & opsi','Kepentingan, opsi & kriteria objektif'],['Mediasi & sengketa','Mediasi, sengketa & menutup kesepakatan']]},
 {id:'pm',n:'Project Management for Advisory Engagements',g:'A',cost:14e6,eff:{TEL:3,KPM:3,STA:2},perk:'Mengelola engagement: lingkup, jadwal, biaya, dan risiko',req:s=>!!(s.certs.critical||s.certs.lead),reqT:'Critical Thinking atau Leadership',lect:'dosen_m',after:'nego2',syl:[['Lingkup & jadwal','Lingkup, WBS & jadwal'],['Biaya, risiko & mutu','Biaya, risiko & kendali mutu']]},
 {id:'present',n:'Executive Presentation & Data Storytelling',g:'A',cost:13e6,eff:{KOM:4,TEL:2,KAR:2},perk:'Presentasi untuk direksi: kesimpulan dulu, data mendukung',req:s=>!!(s.certs.speak||s.certs.write),reqT:'Public Speaking atau Business & Legal Writing',lect:'dosen_f',after:'pm',syl:[['Struktur eksekutif','Struktur pesan eksekutif'],['Visual data','Visualisasi & narasi data']]},
 {id:'execlead',n:'Executive Leadership Program',g:'S',cost:45e6,eff:{KPM:6,KOM:3,INT:2},perk:'Memimpin para pemimpin: delegasi, budaya, dan rasa aman psikologis tim',req:s=>!!(s.certs.lead&&(s.certs.nego2||s.certs.pm||s.certs.present)),reqT:'Leadership + satu soft skill grade A',lect:'dosen_m',after:'present',syl:[['Gaya kepemimpinan','Gaya kepemimpinan situasional'],['Budaya tim','Budaya, umpan balik & rasa aman psikologis'],['Perubahan','Memimpin perubahan']]},
 {id:'crisis',n:'Crisis Communication & Media Handling',g:'S',cost:40e6,eff:{KOM:5,INT:3,STA:2},perk:'Tenang menghadapi krisis reputasi klien dan pertanyaan media',req:s=>!!(s.certs.nego2||s.certs.pm||s.certs.present),reqT:'Satu soft skill grade A',lect:'dosen_f',after:'execlead',syl:[['Respons krisis','Respons awal & pemangku kepentingan'],['Media','Wawancara media & pesan kunci']]},
 {id:'trusted',n:'Trusted Advisor & Strategic Account Management',g:'S',cost:42e6,eff:{KAR:5,NET:4},perk:'Membangun klien kunci jangka panjang yang etis',req:s=>!!(s.certs.nego2||s.certs.pm||s.certs.present),reqT:'Satu soft skill grade A',lect:'dosen_m',after:'crisis',syl:[['Kepercayaan','Persamaan kepercayaan & kredibilitas'],['Akun strategis','Rencana akun strategis']]},
 {id:'board',n:'Board-Level Advisory & Corporate Governance',g:'SS',cost:120e6,eff:{KPM:6,INT:5,KAR:4},perk:'Penasihat dewan: tata kelola, pengendalian, dan risiko pajak',req:s=>!!(s.certs.execlead||s.certs.crisis||s.certs.trusted),reqT:'Satu soft skill grade S',lect:'dosen_m',after:'trusted',syl:[['Tata kelola','Peran direksi & komisaris'],['Risiko & pengendalian','Tiga lini & pengendalian risiko'],['Komunikasi dewan','Rekomendasi untuk dewan']]},
 {id:'global',n:'Global Leadership & Cross-Cultural Negotiation',g:'SS',cost:110e6,eff:{NET:6,KOM:5,KAR:4},perk:'Memimpin tim dan bernegosiasi lintas negara',req:s=>!!(s.certs.execlead||s.certs.crisis||s.certs.trusted),reqT:'Satu soft skill grade S',lect:'dosen_f',after:'board',syl:[['Budaya','Dimensi budaya & konteks komunikasi'],['Tim global','Memimpin tim virtual lintas negara']]},
 {id:'thought',n:'Thought Leadership & Public Policy Advocacy',g:'SS',cost:100e6,eff:{KOM:6,ANL:4,NET:4},perk:'Menjadi rujukan publik dan menyusun masukan kebijakan berbasis bukti',req:s=>!!(s.certs.execlead||s.certs.crisis||s.certs.trusted),reqT:'Satu soft skill grade S',lect:'dosen_m',after:'global',syl:[['Gagasan','Merumuskan gagasan & bukti'],['Advokasi kebijakan','Siklus kebijakan & konsultasi publik']]}];
(function soft50(){SOFT50.forEach(o=>{if(!PROGRAMS.some(x=>x.id===o.id)){const i=PROGRAMS.findIndex(x=>x.id===o.after);const p={id:o.id,n:o.n,g:o.g,cost:o.cost,eff:o.eff,perk:o.perk,req:o.req,reqT:o.reqT,lect:o.lect,cat:'soft'};PROGRAMS.splice(i<0?PROGRAMS.length:i+1,0,p);}
    CERT_GRADE[o.id]=o.g;CERT_NAME[o.id]=o.n;ORG50[o.id]='Program eksekutif lembaga pelatihan profesional (dalam permainan)';
    const syl=o.syl.map(x=>({k:slug(x[0]),n:x[1],s:'soft',m:o.g==='SS'?4:3}));SYL40[o.id]=syl.map(x=>({o:x.k,n:x.n,s:'soft',m:x.m}));SYLLABUS[o.id]=syl;
    if(typeof PROG_TOPICS==='object')PROG_TOPICS[o.id]=null;});
  ['speak','nego','write','critical','eq','client','lead'].forEach(id=>{if(!ORG50[id])ORG50[id]='Program pelatihan profesional (dalam permainan)';});})();
/* ---------- 4. Tampilan menu Pendidikan: penyelenggara, kampus ---------- */
const _edu50=MENUS.edu;MENUS.edu=function(tab){_edu50.apply(this,arguments);try{const p=$('#panel');if(!p)return;const tb=tab||S.flags.etab;const byName={};PROGRAMS.concat(EXAMS).forEach(x=>byName[x.n]=x.id);
    p.querySelectorAll('.item').forEach(it=>{const b=it.querySelector('.row.sp b');if(!b||it.querySelector('.org5'))return;const id=byName[b.textContent.trim()];if(!id||!ORG50[id])return;const r=it.querySelector('.row.sp');r.insertAdjacentHTML('afterend','<div class="mut org5" style="font-size:11px">🏛️ Penyelenggara: '+esc(ORG50[id])+'</div>');
      if(tb==='acad'&&CAMPUS[id]){const e5=E50();const btn=it.querySelector('[data-p="'+id+'"]');const g=e5.campus[id]?campusOf(id,e5.campus[id]):null;const cur=S.study&&S.study.id===id&&S.study.campus?campusOf(id,S.study.campus):null;
        const nl=(CAMPUS[id]||[]).filter(c=>loaValid(id,c.id)).length;
        if(btn){btn.outerHTML='<button class="btn sm gold" data-cp5="'+id+'">🏫 Pilih kampus & tes LoA'+(nl?' · ✉️ '+nl+' LoA':'')+'</button>';}
        if(g)it.insertAdjacentHTML('beforeend','<div class="mut">🏫 Lulusan '+g.fl+' '+esc(g.n)+' '+gBadge(GRADES[g.t])+'</div>');else if(S.certs[id])it.insertAdjacentHTML('beforeend','<div class="mut">🏫 Lulusan (sebelum v5.0)</div>');
        if(cur)it.insertAdjacentHTML('beforeend','<div class="mut">🏫 '+cur.fl+' '+esc(cur.n)+' '+gBadge(GRADES[cur.t])+' · standar lulus '+TIER50[cur.t].thr+'</div>');}});
    on('[data-cp5]',el=>campusModal(el.dataset.cp5));
    if(tb==='acad'){const h=[...p.querySelectorAll('.box')].find(b=>/Pendidikan akademis/.test((b.querySelector('h3')||{}).textContent||''));const m=h&&h.querySelector('.mut');if(m&&!h.querySelector('#acn50'))m.insertAdjacentHTML('afterend','<div class="mut" id="acn50" style="margin-top:4px">🏫 Dalam negeri: lima kampus unggulan (tier A–S). Luar negeri: hanya Perguruan Tinggi Utama Dunia (PTUD) LPDP 2026 (tier S–SS). Setiap kampus mensyaratkan tes Letter of Acceptance sebelum mendaftar.</div>');}
    if(tb==='soft'){const h=[...p.querySelectorAll('.box')].find(b=>/Soft skill/.test((b.querySelector('h3')||{}).textContent||''));if(h&&!h.querySelector('#sfn50'))h.querySelector('h3').insertAdjacentHTML('afterend','<div class="mut" id="sfn50">Jenjang C → B → A → S → SS. Grade A butuh soft skill dasar yang relevan; S butuh satu grade A; SS butuh satu grade S.</div>');}}catch(e){console.warn('edu50',e);}};
/* ---------- 5. Trofi pendidikan ---------- */
(function tro50e(){if(typeof TROPHIES==='undefined')return;const G=()=>(S.edu50&&S.edu50.grads)||[];[
  {id:'e5-loa',t:'silver',n:'Surat Sakti',d:'Peroleh Letter of Acceptance pertama.',c:()=>(S.cnt.loa||0)>=1},
  {id:'e5-loa3',t:'gold',n:'Rebutan Kampus',d:'Kumpulkan 3 Letter of Acceptance.',c:()=>(S.cnt.loa||0)>=3},
  {id:'e5-top',t:'silver',n:'Almamater Unggulan',d:'Lulus dari kampus dalam negeri tier S.',c:()=>G().some(x=>!x.ov&&x.t>=3)},
  {id:'e5-ptud',t:'gold',n:'Lulusan Kampus Dunia',d:'Lulus dari Perguruan Tinggi Utama Dunia.',c:()=>G().some(x=>x.ov)},
  {id:'e5-ss',t:'platinum',n:'Puncak Akademik',d:'Lulus dari kampus tier SS.',c:()=>G().some(x=>x.t>=4)},
  {id:'e5-soft',t:'gold',n:'Pemimpin Paripurna',d:'Selesaikan soft skill grade SS.',c:()=>['board','global','thought'].some(k=>S.certs[k])}].forEach(x=>{if(!TROPHIES.some(y=>y.id===x.id))TROPHIES.push(x);});})();
