/* ===================== TaxPro Story v3.5 — Profesi baru: Penilai Publik, Ahli Kepabeanan, Akuntan Publik, Akuntan Berpraktik ===================== */
/* ---------- 1. Topik & template kerja baru ---------- */
Object.assign(TOPICS,{kepabeanan:{n:'Kepabeanan & PDRI',lvl:'PPJK',c:'#35c4b4'},penilaian:{n:'Penilaian Properti & Bisnis',lvl:'PNL',c:'#7fbf5a'}});
['kepabeanan','penilaian'].forEach(k=>{if(!TOPIC_KEYS.includes(k))TOPIC_KEYS.push(k);});
Object.assign(TPL,{
 susut:{n:'Daftar Penyusutan & Amortisasi Fiskal (PMK 72/2023)',g:'B',topic:'pph_badan',cats:[{id:'k1',n:'Kelompok 1 · 4 tahun'},{id:'k2',n:'Kelompok 2 · 8 tahun'},{id:'k3',n:'Kelompok 3 · 16 tahun'},{id:'k4',n:'Kelompok 4 · 20 tahun'},{id:'bp',n:'Bangunan permanen · 20 tahun*'},{id:'bt',n:'Bangunan tidak permanen · 10 tahun'},{id:'no',n:'Tidak disusutkan / langsung biaya'}]},
 jurnal:{n:'Pembukuan Klien — Akun yang Terdampak',g:'C',topic:'akuntansi',biz:1,cats:[{id:'aset',n:'Aset'},{id:'liab',n:'Liabilitas'},{id:'ekui',n:'Ekuitas / prive'},{id:'pend',n:'Pendapatan'},{id:'beban',n:'Beban'}]},
 audit:{n:'Program Audit — Asersi yang Diuji',g:'B',topic:'bisnis',biz:1,cats:[{id:'ada',n:'Keterjadian/keberadaan'},{id:'leng',n:'Kelengkapan'},{id:'nilai',n:'Akurasi, penilaian & alokasi'},{id:'hak',n:'Hak & kewajiban'},{id:'pisah',n:'Pisah batas'}]},
 opini:{n:'Penentuan Opini Auditor',g:'A',topic:'bisnis',biz:1,cats:[{id:'wtp',n:'Wajar tanpa modifikasian'},{id:'wtpp',n:'WTP + paragraf penekanan suatu hal'},{id:'wdp',n:'Wajar dengan pengecualian'},{id:'tw',n:'Tidak wajar'},{id:'tmp',n:'Tidak menyatakan pendapat'}]},
 nilai:{n:'Penilaian untuk Tujuan Perpajakan (PMK 79/2023)',g:'B',topic:'penilaian',biz:1,cats:[{id:'pasar',n:'Pendekatan pasar'},{id:'biaya',n:'Pendekatan biaya'},{id:'pend',n:'Pendekatan pendapatan'},{id:'aset',n:'Pendekatan aset (khusus nilai bisnis)'}]},
 pabean:{n:'PIB — PPh Pasal 22 Impor',g:'B',topic:'kepabeanan',biz:1,cats:[{id:'api',n:'2,5% · ber-API',r:.025},{id:'napi',n:'7,5% · tanpa API / tidak dikuasai',r:.075},{id:'bt',n:'10% · barang konsumsi tertentu',r:.10},{id:'bt2',n:'7,5% · barang tertentu lainnya',r:.075},{id:'kdl',n:'0,5% · kedelai, gandum, terigu (API)',r:.005},{id:'no',n:'Dikecualikan / tidak dipungut',r:0}]},
 kpbpb:{n:'Lalu Lintas Barang KPBPB (PP 41/2021)',g:'B',topic:'kepabeanan',biz:1,cats:[{id:'bebas',n:'Dibebaskan PPN (PPh 22 impor tidak dipungut)'},{id:'tdk',n:'Tidak dipungut PPN (wajib endorsement)'},{id:'ppn',n:'Dipungut PPN seperti biasa'},{id:'lunas',n:'Wajib dilunasi PPN & PPh 22 (keluar ke TLDDP)'}]}});

/* ---------- 2. Program & ujian ---------- */
(function prog35(){const P=PROGRAMS;const add=(o,after)=>{if(P.some(x=>x.id===o.id))return;const i=P.findIndex(x=>x.id===after);P.splice(i<0?P.length:i+1,0,o);CERT_GRADE[o.id]=o.g;CERT_NAME[o.id]=o.n;};
  add({id:'pnl',n:'Sarjana Terapan Penilai (S.Tr.Pnl.) — Penilaian Properti & Bisnis',g:'B',cost:48e6,eff:{ANL:3,TEL:2,NET:1},perk:'Gelar akademis penilai: syarat Ujian Sertifikasi Penilai; topik Penilaian & PBB ×1,2',lect:'dosen_f',cat:'acad'},'sh');
  add({id:'kusp',n:'Kursus Persiapan Ujian Sertifikasi Penilai',g:'B',cost:6e6,eff:{ANL:1,TEL:1},perk:'Standar Penilaian Indonesia, KEPI, metode, perizinan',req:s=>!!s.certs.pnl,reqT:'Gelar Penilai (S.Tr.Pnl.)',lect:'dosen_m',cat:'prep',prep:'usp'},'pkpa');
  add({id:'kkpb',n:'Kursus Ahli Kepabeanan',g:'C',cost:4.5e6,eff:{TEL:2},perk:'UU Kepabeanan, PDRI & PPh 22 impor, KPBPB, kewajiban PPJK',lect:'dosen_f',cat:'prep',prep:'ahlikpb'},'kusp');
  add({id:'kab5',n:'Kursus Persiapan Ujian Akuntan Berpraktik',g:'B',cost:5e6,eff:{TEL:1,INT:1},perk:'PMK 216/PMK.01/2017, kompilasi, etika, jasa perpajakan',req:s=>!!s.certs.ca,reqT:'Ak. (PPAK)',lect:'dosen_m',cat:'prep',prep:'izinab'},'kkpb');
  add({id:'kap5',n:'Kursus Persiapan Ujian Akuntan Publik',g:'A',cost:9e6,eff:{ANL:1,INT:1},perk:'Standar Audit, kode etik AP, UU 5/2011',req:s=>!!s.certs.cpaid,reqT:'CPA Indonesia',lect:'dosen_f',cat:'prep',prep:'izinap'},'kab5');
  const X=(o)=>{if(!EXAMS.some(e=>e.id===o.id))EXAMS.push(o);CERT_GRADE[o.id]=o.g;CERT_NAME[o.id]=o.cn||o.n;};
  X({id:'usp',n:'Ujian Sertifikasi Penilai (USP) — asosiasi Penilai',cn:'Sertifikat Penilai (lulus USP)',g:'A',fee:4e6,req:s=>!!s.certs.pnl,reqT:'Gelar Penilai (S.Tr.Pnl.)'});
  X({id:'ahlikpb',n:'Ujian Sertifikasi Ahli Kepabeanan',cn:'Ahli Kepabeanan (bersertifikat)',g:'B',fee:2.5e6});
  X({id:'izinab',n:'Ujian Akuntan Berpraktik (izin KJA)',cn:'Akuntan Berpraktik (izin KJA)',g:'A',fee:5e6,req:s=>!!s.certs.ca,reqT:'Ak. (PPAK)'});
  X({id:'izinap',n:'Ujian Akuntan Publik (izin AP)',cn:'Akuntan Publik (izin KAP)',g:'S',fee:7.5e6,req:s=>!!s.certs.cpaid&&s.day>=DPY,reqT:'CPA Indonesia + pengalaman 1 tahun'});
  CERT_GRADE.izinpp='S';CERT_NAME.izinpp='Penilai Publik (izin KJPP)';
  Object.assign(PREP_OF,{usp:'kusp',ahlikpb:'kkpb',izinab:'kab5',izinap:'kap5'});
  Object.assign(SUBJ,{penilaian:'Penilaian Properti & Bisnis',pnlpajak:'Penilaian untuk Tujuan Perpajakan',kepi:'SPI & Kode Etik Penilai',izinpnl:'Perizinan Penilai Publik',pabean:'Kepabeanan & PDRI',kpbpb:'Kawasan Perdagangan Bebas',izinppjk:'PPJK & Ahli Kepabeanan',kodeetikap:'Kode Etik Akuntan',izinap:'Perizinan Akuntan Publik',izinab:'Jasa Akuntansi & KJA'});
  Object.assign(SYLLABUS,{
   pnl:[{k:'dasar',n:'Dasar-dasar penilaian & ekonomi properti',s:'penilaian',t:['penilaian']},{k:'properti',n:'Penilaian properti: pasar, biaya, pendapatan',s:'penilaian',t:['penilaian']},{k:'bisnis',n:'Penilaian bisnis & aset tak berwujud',s:['penilaian','akkeu'],t:['penilaian','bisnis']},{k:'pajak',n:'Penilaian untuk tujuan perpajakan & PBB',s:'pnlpajak',t:['pbb_p5l','penilaian']}],
   kusp:[{k:'spi',n:'Standar Penilaian Indonesia & Kode Etik Penilai',s:'kepi'},{k:'metode',n:'Pendekatan & metode penilaian',s:'penilaian',t:['penilaian']},{k:'pajak',n:'Penilaian untuk tujuan perpajakan',s:'pnlpajak',t:['pbb_p5l']},{k:'izin',n:'Perizinan Penilai Publik & KJPP',s:'izinpnl'}],
   kkpb:[{k:'uupab',n:'Prosedur impor, ekspor & pemberitahuan pabean',s:'pabean'},{k:'pdri',n:'PDRI & PPh Pasal 22 impor',s:'pabean',t:['kepabeanan']},{k:'kpbpb',n:'Kawasan Perdagangan Bebas & Pelabuhan Bebas',s:'kpbpb'},{k:'ppjk',n:'PPJK, Ahli Kepabeanan & tanggung jawab kuasa',s:'izinppjk'}],
   kab5:[{k:'jasa',n:'Jasa akuntansi & KJA (PMK 216/PMK.01/2017)',s:'izinab'},{k:'kompil',n:'Pembukuan & kompilasi laporan keuangan',s:'akkeu',t:['akuntansi']},{k:'etik',n:'Kode etik akuntan',s:'kodeetikap'},{k:'pajak',n:'Jasa perpajakan oleh akuntan',s:'pajak',t:['pph_badan','akuntansi']}],
   kap5:[{k:'sa',n:'Standar Audit & opini auditor',s:'audit'},{k:'etik',n:'Kode Etik Profesi Akuntan Publik',s:'kodeetikap'},{k:'izin',n:'UU 5/2011 & perizinan Akuntan Publik',s:'izinap'},{k:'akt',n:'Akuntansi keuangan lanjutan',s:'akkeu',t:['akuntansi']}]});
  for(const id of ['pnl','kusp','kkpb','kab5','kap5']){const seen=new Set();(SYLLABUS[id]||[]).forEach(sb=>{if(!sb.k)sb.k=slug(sb.n);seen.add(sb.k);});}
  Object.assign(PROG_TOPICS,{pnl:['penilaian','pbb_p5l'],kusp:['penilaian'],kkpb:['kepabeanan'],kab5:['akuntansi'],kap5:['akuntansi','bisnis']});
  const lm=learnMult;learnMult=function(t){let m=lm(t);if(S.certs.pnl&&(t==='penilaian'||t==='pbb_p5l'))m*=1.2;if(S.certs.ahlikpb&&t==='kepabeanan')m*=1.2;return m;};})();
const PROF_EX={usp:'kusp',ahlikpb:'kkpb',izinab:'kab5',izinap:'kap5'};
const _trackOf35=trackOf;trackOf=function(id){if(PROF_EX[id]){const ex=EXAMS.find(e=>e.id===id);return{id,n:ex.n,g:ex.g,cat:'izin',subj:SYLLABUS[PROF_EX[id]],passed:!!S.certs[id]};}return _trackOf35(id);};
function izinCheck35(){if(!S)return;S.flags=S.flags||{};
  if(S.certs.usp&&!S.flags.uspDay)S.flags.uspDay=S.day;
  if(S.certs.usp&&!S.certs.izinpp&&S.day-S.flags.uspDay>=DPM*6){S.certs.izinpp=true;log('Izin Penilai Publik terbit');toast('🏢 Izin Penilai Publik terbit! Kamu bisa mendirikan KJPP di menu Holding.');checkAch();}}
(function wrapStart35(){const sd=startDay;startDay=function(resume){if(!resume&&S)try{izinCheck35();}catch(e){console.warn(e);}sd(resume);};})();

/* ---------- 3. Menu Pendidikan: kotak profesi & izin badan usaha ---------- */
const _edu35=MENUS.edu;MENUS.edu=function(tab){_edu35(tab);if((tab||S.flags.etab)!=='izin')return;const boxes=document.querySelectorAll('#panel .box');const anchor=[...boxes].find(b=>/Uji kompetensi/.test((b.querySelector('h3')||{}).textContent||''));if(!anchor)return;
  const ck=b=>b?'<b style="color:var(--green)">✔</b>':'⬜';const yrs=S.day/DPY;const uspLeft=S.certs.usp&&!S.certs.izinpp?Math.max(0,DPM*6-(S.day-(S.flags.uspDay||S.day))):0;
  const rows=[['🏛️ KKP — Konsultan Pajak','PMK 55/2026 & PMK 44/2026',[[izinKP().ok,'UKP (SKK) + Ujian Profesi Konsultan Pajak']]],
   ['📒 KJA — Akuntan Berpraktik','PMK 216/PMK.01/2017',[[S.certs.ca,'Ak. (PPAK)'],[S.certs.izinab,'Lulus Ujian Akuntan Berpraktik']]],
   ['🔎 KAP — Akuntan Publik','UU 5/2011 & PMK 186/PMK.01/2021',[[S.certs.cpaid,'CPA Indonesia'],[yrs>=1,'Pengalaman ≥1 tahun ('+yrs.toFixed(1)+')'],[S.certs.izinap,'Lulus Ujian Akuntan Publik']]],
   ['🏢 KJPP — Penilai Publik','PMK 101/PMK.01/2014 s.t.d.d. PMK 228/PMK.01/2019',[[S.certs.pnl,'Pendidikan Penilai (tab Pendidikan akademis)'],[S.certs.usp,'Lulus Ujian Sertifikasi Penilai'],[S.certs.izinpp,'Pengalaman 6 bulan setelah USP'+(uspLeft?' (sisa '+uspLeft+' hari)':'')+' → izin Penilai Publik']]],
   ['🚢 PPJK — Ahli Kepabeanan','PMK 219/PMK.04/2019',[[S.certs.ahlikpb,'Lulus Ujian Sertifikasi Ahli Kepabeanan']]]];
  anchor.insertAdjacentHTML('beforebegin','<div class="box"><h3>🏛️ Profesi & izin badan usaha</h3><div class="mut">Setiap izin membuka satu jenis badan usaha di menu <b>Holding</b>.</div>'+rows.map(r=>'<div class="item"><b>'+r[0]+'</b> <span class="mut">'+esc(r[1])+'</span><div class="mut">'+r[2].map(x=>ck(x[0])+' '+esc(x[1])).join('<br>')+'</div></div>').join('')+'</div>');};
const _ssm35=selfStudyMenu;selfStudyMenu=function(o){_ssm35(o);const tab=(o&&o.tab)||S.flags.sstab||'izin';if(tab!=='izin')return;const box=document.querySelector('#panel .box');if(!box)return;
  const ids=['upa','usp','ahlikpb','izinab','izinap'].filter(id=>{const ex=EXAMS.find(e=>e.id===id);return ex&&(!ex.req||ex.req(S)||S.certs[id]);});
  box.insertAdjacentHTML('beforeend',ids.map(id=>{const tk=trackOf(id);if(!tk)return'';const st=mstStatus(id);if(tk.passed)return '<div class="item" style="opacity:.75"><b>🔒 '+esc(tk.n)+'</b> '+gBadge(tk.g)+'<div class="mut">Sudah lulus.</div></div>';
    return '<button class="opt" data-tk5="'+id+'"><b>'+(st.ok?'✅':'📘')+'</b>'+esc(tk.n)+' '+gBadge(tk.g)+'<br><span class="mut">'+st.ready+'/'+st.rows.length+' materi siap · terendah '+Math.round(st.min)+' / syarat '+st.req+'</span><div class="bar" style="margin-top:4px"><i style="width:'+Math.min(100,st.min/st.req*100)+'%"></i></div></button>';}).join(''));
  on('[data-tk5]',el=>selfStudySubj(el.dataset.tk5));};
