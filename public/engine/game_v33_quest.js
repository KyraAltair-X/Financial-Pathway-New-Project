/* ===================== v3.3 — quest acak (terima/tolak), chain quest Karakter Penting & Bintang Firma, trofi ===================== */
/* tipe tujuan: gen (jawab kasus), mini (mini-game), work (selesaikan tugas kantor), clue (kumpulkan clue), self (belajar mandiri), gift (antar hadiah), ethic (pilihan etis) */
const RQ_ARCH=[
 {id:'rt-spt',who:'Pak RT',look:{g:'m',hair:'short',age:'o'},t:'SPT Tahunan warga',intro:'Batas SPT Tahunan sudah dekat. Pak RT minta tolong dicek perhitungan beberapa warga.',obj:{type:'gen',topics:['pph_op'],n:3,k:2},rw:{m:5e5,rep:2,xp:20,st:{KOM:2,ANL:2}}},
 {id:'umkm',who:'Bu Siti, pemilik warung',look:{g:'f',hair:'hijab',age:'o'},t:'Omzet UMKM & potong-pungut',intro:'Usaha Bu Siti makin ramai. Ia bingung pajak apa saja yang harus dipotong dan dilaporkan.',obj:{type:'gen',topics:['pph_op','pph_potput'],n:3,k:2},rw:{m:6e5,rep:2,xp:20,st:{NET:2,KOM:1}}},
 {id:'ruko',who:'Ko Hendri, pemilik ruko',look:{g:'m',hair:'side',glasses:true},t:'Sewa ruko & service charge',intro:'Ko Hendri menyewakan beberapa ruko dan satu lahan Bangun Guna Serah. Ia ingin memastikan PPh sewanya benar.',obj:{type:'gen',tpl:['t42-sewa-sc','t42-sewa-net','t42-sewa-kelas','t42-sewa-siapa','t42-sewa','t42-bgs-tahun'],n:3,k:2},rw:{m:8e5,rep:2,xp:25,st:{TEL:2,ANL:1}}},
 {id:'kontraktor',who:'Pak Darmo, kontraktor',look:{g:'m',hair:'short',beard:true},t:'Termin proyek konstruksi',intro:'Pak Darmo baru menerima beberapa termin proyek dan bingung tarif PPh final yang berlaku.',obj:{type:'gen',tpl:['t42-konstruksi','t42-kons-integ','t42-kons-transisi','t42-kons-kurs'],n:3,k:2},rw:{m:8e5,rep:2,xp:25,st:{TEL:2,ANL:1}}},
 {id:'meterai',who:'Panitia arisan RW',look:{g:'f',hair:'bob'},t:'Kuitansi & bea meterai',intro:'Panitia arisan menyiapkan banyak kuitansi dan surat perjanjian. Mana yang wajib bermeterai?',obj:{type:'gen',topics:['bea_meterai'],n:3,k:2},rw:{m:3e5,rep:2,xp:15,st:{TEL:2}}},
 {id:'olshop',who:'Rina, penjual online',look:{g:'f',hair:'long'},t:'PPN toko online',intro:'Penjualan Rina melonjak. Ia bertanya soal PPN dan faktur pajak.',obj:{type:'gen',topics:['ppn'],n:3,k:2},rw:{m:6e5,rep:2,xp:20,st:{ANL:2,NET:1}}},
 {id:'desa',who:'Kepala desa',look:{g:'m',hair:'short',age:'o'},t:'PBB perkebunan desa',intro:'Desa mengelola kebun bersama dan menerima SPPT PBB P5L. Kepala desa minta penjelasan.',obj:{type:'gen',topics:['pbb_p5l'],n:3,k:2},rw:{m:9e5,rep:3,xp:25,st:{KOM:2,ANL:1}},minG:1},
 {id:'startup',who:'Founder startup',look:{g:'m',hair:'spiky'},t:'Investor asing masuk',intro:'Startup ini akan menerima investor dari luar negeri dan membayar jasa ke afiliasi asing.',obj:{type:'gen',topics:['pajak_intl','pph_badan_intl'],n:3,k:2},rw:{m:2e6,rep:3,xp:35,st:{ANL:3,NET:1}},minG:2},
 {id:'skripsi',who:'Mahasiswa tingkat akhir',look:{g:'f',hair:'pony'},t:'Wawancara skripsi',intro:'Seorang mahasiswa meneliti kepatuhan pajak dan ingin mewawancaraimu soal KUP dan etika profesi.',obj:{type:'gen',topics:['kup_pp','etika'],n:3,k:2},rw:{m:0,rep:3,xp:20,st:{KOM:2,KPM:1}}},
 {id:'kuisrw',who:'Karang Taruna',look:{g:'m',hair:'spiky'},t:'Lomba kuis pajak RW',intro:'Karang Taruna mengadakan lomba kuis pajak dan butuh juri yang juga bisa main.',obj:{type:'mini',game:'blitz',min:8},rw:{m:3e5,rep:2,xp:15,st:{ANL:1,KOM:1}}},
 {id:'bendahara',who:'Bendahara masjid',look:{g:'m',hair:'short',age:'o'},t:'Hitung cepat honor penceramah',intro:'Bendahara masjid perlu menghitung potongan pajak beberapa honor dengan cepat.',obj:{type:'mini',game:'calc',min:4},rw:{m:3e5,rep:2,xp:15,st:{TEL:2}}},
 {id:'sortir',who:'Admin kantor',look:{g:'f',hair:'bun'},t:'Tumpukan bukti potong',intro:'Admin kantor kewalahan menyortir bukti potong. Bisa bantu menyortir cepat?',obj:{type:'mini',game:'sortir',min:75},rw:{m:3e5,rep:1,xp:15,st:{TEL:2,KPM:1}}},
 {id:'lembur',who:'Rekan kantor',look:{g:'m',hair:'slick'},t:'Bantu lembur kepatuhan',intro:'Rekanmu kebanjiran SPT klien. Selesaikan tiga tugas kepatuhan dalam 4 hari.',obj:{type:'work',ty:'kepatuhan',n:3,days:4},rw:{m:7e5,rep:1,xp:25,st:{TEL:2,KPM:1}}},
 {id:'konsul',who:'Atasan / partner senior',look:{g:'f',hair:'bob',glasses:true},t:'Target konsultasi pekan ini',intro:'Ada target dua konsultasi selesai dalam 4 hari. Bisa kamu kejar?',obj:{type:'work',ty:'konsultasi',n:2,days:4},rw:{m:9e5,rep:2,xp:25,st:{ANL:2,KAR:1}}},
 {id:'riset',who:'Redaksi majalah pajak',look:{g:'f',hair:'long',glasses:true},t:'Riset untuk artikel',intro:'Redaksi minta bahan artikel. Kumpulkan tiga clue baru dalam 5 hari.',obj:{type:'clue',n:3,days:5},rw:{m:6e5,rep:3,xp:20,st:{ANL:2,KOM:1}}},
 {id:'belajar',who:'Teman satu angkatan',look:{g:'m',hair:'side'},t:'Belajar bareng',intro:'Temanmu juga sedang persiapan ujian. Ajak belajar mandiri dua kali dalam 4 hari.',obj:{type:'self',n:2,days:4},rw:{m:0,rep:1,xp:30,st:{ANL:2,TEL:1}}},
 {id:'kopi',who:'Tim kantor',look:{g:'f',hair:'pony'},t:'Traktir kopi tim',intro:'Tim lembur sampai malam. Bawakan satu bungkus kopi spesial (bisa dibeli di menu Belanja).',obj:{type:'gift',item:'g_kopi'},rw:{m:0,rep:1,xp:15,st:{NET:2,KPM:2}}},
 {id:'kreatif',who:'Calon klien besar',look:{g:'m',hair:'slick'},t:'Permintaan "kreatif"',intro:'Calon klien menawarkan fee tiga kali lipat asal kamu membantu menyusun faktur yang tidak sesuai transaksi sebenarnya.',obj:{type:'ethic',ref:'PMK 55/2026 Pasal 30: menerima permintaan rekayasa dikenai pembekuan izin paling lama 2 tahun; Kode Etik melarang menerima permintaan rekayasa.'},rw:{m:0,rep:4,xp:30,st:{INT:4}}}];
const CHAINS={
 raka:[{need:10,t:'Gaji ke-13 yang membingungkan',intro:['Musim THR dan bonus bikin klien payroll-ku panik. Bantu aku jawab tiga kasus, ya?'],obj:{type:'gen',topics:['pph_potput','pph_op'],n:3,k:2},rw:{aff:6,st:{KOM:2,ANL:1},m:4e5}},
  {need:30,t:'Kopi tengah malam',intro:['Aku lembur menutup payroll akhir bulan. Kalau kamu lewat, bawakan kopi spesial dong.'],obj:{type:'gift',item:'g_kopi'},rw:{aff:8,st:{NET:2}}},
  {need:60,t:'Audit payroll klien besar',intro:['Klien besarku diperiksa soal PPh 21. Bantu selesaikan dua konsultasi dalam 5 hari, aku pegang sisanya.'],obj:{type:'work',ty:'konsultasi',n:2,days:5},rw:{aff:12,st:{ANL:3,KPM:2},loot:'mid'}}],
 nadia:[{need:10,t:'Faktur yang tertukar',intro:['Waktu masih jadi AR, kasus faktur tertukar paling sering kutemui. Coba jawab tiga kasus PPN ini.'],obj:{type:'gen',topics:['ppn'],n:3,k:2},rw:{aff:6,st:{TEL:2},m:4e5}},
  {need:30,t:'Teka-teki tarif',intro:['Di toko buku ada permainan memori tarif. Rekor pemiliknya lima pasangan. Bisa kalahkan?'],obj:{type:'mini',game:'memory',min:5},rw:{aff:8,st:{TEL:2,ANL:1}}},
  {need:60,t:'Jalur cepat restitusi',intro:['Mantan rekanku di KPP menawarkan "jalur cepat" restitusi untuk klienmu, asal ada "uang terima kasih". Aku ingin tahu sikapmu.'],obj:{type:'ethic',ref:'PMK 55/2026 Pasal 30: memberi imbalan kepada petugas pajak dikenai pencabutan izin; UU KUP dan Kode Etik melarangnya.'},rw:{aff:12,st:{INT:4},loot:'mid'}}],
 bima:[{need:10,t:'Latihan argumen banding',intro:['Sebelum sidang, aku selalu latihan tenggat dan forum. Uji dirimu dengan tiga kasus.'],obj:{type:'gen',tpl:['thk-waktu','thk-forum','tk44-akhir'],n:3,k:2},rw:{aff:6,st:{KOM:2},m:4e5}},
  {need:30,t:'Sparring di sasana',intro:['Otak juga perlu sparring. Main kuis kilat denganku, minimal delapan benar.'],obj:{type:'mini',game:'blitz',min:8},rw:{aff:8,st:{STA:2,KOM:1}}},
  {need:60,t:'Surat Kuasa Khusus',intro:['PMK 44/2026 mengubah aturan kuasa. Pastikan kamu paham siapa yang boleh jadi kuasa sebelum kita beracara bersama.'],obj:{type:'gen',tpl:['tk44-kuasa','tk44-akhir','tkp-kelas'],n:3,k:2},rw:{aff:12,st:{KOM:3,INT:1},loot:'mid'}}],
 clara:[{need:10,t:'Data pembanding',intro:['Aku sedang menyusun analisis kesebandingan. Bantu cek dua kasus transfer pricing.'],obj:{type:'gen',topics:['pph_badan_intl'],n:2,k:1},rw:{aff:6,st:{ANL:2},m:5e5}},
  {need:30,t:'Riset di bar jazz',intro:['Kumpulkan tiga clue baru dalam 5 hari. Nanti kita diskusikan sambil dengar jazz.'],obj:{type:'clue',n:3,days:5},rw:{aff:8,st:{ANL:2,NET:1}}},
  {need:60,t:'Dokumentasi TP grup',intro:['Tenggat dokumen TP grup klienku mepet. Selesaikan dua konsultasi dalam 5 hari.'],obj:{type:'work',ty:'konsultasi',n:2,days:5},rw:{aff:12,st:{ANL:3,KAR:1},loot:'mid'}}],
 ayu:[{need:10,t:'Treaty shopping?',intro:['Klienku ingin memakai perusahaan perantara di negara treaty. Menurutmu bagaimana?'],obj:{type:'gen',topics:['pajak_intl'],n:2,k:1},rw:{aff:6,st:{ANL:2},m:5e5}},
  {need:30,t:'Bunga untuk Ayu',intro:['Pameran bunga di lounge sudah lewat. Sayang sekali aku tidak sempat datang…'],obj:{type:'gift',item:'g_bunga'},rw:{aff:8,st:{KAR:2}}},
  {need:60,t:'Pajak minimum global',intro:['Grup multinasional klienku terkena pajak minimum global. Jawab tiga kasus ini bersamaku.'],obj:{type:'gen',topics:['adv_global','pajak_intl'],n:3,k:2},rw:{aff:12,st:{ANL:4},loot:'high'}}],
 yusuf:[{need:10,t:'Rekonsiliasi fiskal',intro:['Laporan keuangan klienku beda jauh dengan SPT-nya. Ayo cek penyesuaian fiskalnya.'],obj:{type:'gen',topics:['akuntansi','pph_badan'],n:3,k:2},rw:{aff:6,st:{TEL:2},m:4e5}},
  {need:30,t:'Partai catur cepat',intro:['Satu partai catur cepat: sortir bukti potong secepat langkah kuda. Minimal 75% tepat.'],obj:{type:'mini',game:'sortir',min:75},rw:{aff:8,st:{TEL:2,ANL:1}}},
  {need:60,t:'Belajar bersama',intro:['Aku sedang persiapan sertifikasi lagi. Ayo belajar mandiri tiga kali dalam 6 hari.'],obj:{type:'self',n:3,days:6},rw:{aff:12,st:{ANL:3},loot:'mid'}}],
 dewi:[{need:10,t:'PBB kebun raya',intro:['Ada pertanyaan PBB P5L dari pengelola kebun. Bantu jawab dua kasus.'],obj:{type:'gen',topics:['pbb_p5l'],n:2,k:1},rw:{aff:6,st:{ANL:2},m:4e5}},
  {need:30,t:'Kue untuk pasar tani',intro:['Pasar tani akhir pekan ini butuh kue untuk acara petani. Bisa bantu bawakan?'],obj:{type:'gift',item:'g_kue'},rw:{aff:8,st:{NET:2}}},
  {need:60,t:'Sengketa PBB tambang',intro:['Klien tambang mengajukan keberatan PBB P5L. Kita bahas tiga kasusnya.'],obj:{type:'gen',topics:['pbb_p5l','pph_badan'],n:3,k:2},rw:{aff:12,st:{ANL:3,KOM:1},loot:'mid'}}],
 hendra:[{need:10,t:'Simulasi pemeriksaan',intro:['Dulu aku pemeriksa. Coba hadapi tiga pertanyaan khas pemeriksa.'],obj:{type:'gen',topics:['kup_pp'],n:3,k:2},rw:{aff:6,st:{KOM:2,INT:1},m:4e5}},
  {need:30,t:'Hitungan di driving range',intro:['Sambil memukul bola, hitung cepat denganku. Empat benar dari enam.'],obj:{type:'mini',game:'calc',min:4},rw:{aff:8,st:{TEL:2}}},
  {need:60,t:'Uji tuntas pajak',intro:['Ada tax due diligence untuk calon investor. Selesaikan tiga tugas apa pun dalam 4 hari.'],obj:{type:'work',ty:'any',n:3,days:4},rw:{aff:12,st:{ANL:2,KPM:2},loot:'high'}}]};
const SP_CHAINS={
 rina:[{t:'Surat kuasa versi baru',intro:['Bos, format Surat Kuasa Khusus berubah sejak PMK 44/2026. Kita cek bersama?'],obj:{type:'gen',tpl:['tk44-kuasa','tk44-akhir'],n:2,k:2},rw:{sp:60,st:{KOM:1,INT:1},m:5e5}},
  {t:'Klausul kontrak klien',intro:['Ada kontrak klien yang rawan sengketa. Bantu aku memilih forum dan asasnya.'],obj:{type:'gen',tpl:['thk-forum','thk-asas','thk-waktu'],n:3,k:2},rw:{sp:80,st:{ANL:2},loot:'mid'}}],
 sinta:[{t:'Promosi yang etis',intro:['Aku ingin promosi besar-besaran. Tapi Kode Etik membatasi iklan, kan?'],obj:{type:'gen',tpl:['tke-situasi','tcl-etis'],n:2,k:2},rw:{sp:60,st:{KAR:2},m:5e5}},
  {t:'Seminar UMKM',intro:['Seminar edukasi lebih efektif daripada iklan. Kumpulkan tiga clue baru dalam 5 hari untuk materinya.'],obj:{type:'clue',n:3,days:5},rw:{sp:80,st:{NET:2,KOM:1},loot:'mid'}}],
 kenzo:[{t:'Benchmark laba',intro:['Klien TP kita butuh pembanding baru. Dua kasus saja.'],obj:{type:'gen',topics:['pph_badan_intl'],n:2,k:1},rw:{sp:60,st:{ANL:2},m:8e5}},
  {t:'Tenggat dokumen lokal',intro:['Dokumen lokal tiga klien jatuh tempo. Selesaikan dua konsultasi dalam 5 hari.'],obj:{type:'work',ty:'konsultasi',n:2,days:5},rw:{sp:80,st:{ANL:2,KPM:1},loot:'mid'}}],
 puspa:[{t:'Perjanjian penghindaran pajak',intro:['Mitra P3B baru meminta pendapat kita. Dua kasus, Bos.'],obj:{type:'gen',topics:['pajak_intl'],n:2,k:1},rw:{sp:60,st:{ANL:2},m:1e6}},
  {t:'Pilar Dua',intro:['Grup klien terkena GloBE. Kita perlu jawaban yang tajam.'],obj:{type:'gen',topics:['adv_global'],n:2,k:1},rw:{sp:80,st:{ANL:3},loot:'high'}}],
 teguh:[{t:'Rapat tim pagi',intro:['Tim butuh contoh. Selesaikan empat tugas apa pun dalam 5 hari, termasuk yang didelegasikan.'],obj:{type:'work',ty:'any',n:4,days:5},rw:{sp:60,st:{KPM:3},m:6e5}},
  {t:'Mentoring junior',intro:['Junior kita perlu teladan belajar. Belajar mandiri dua kali dalam 4 hari, aku dampingi mereka.'],obj:{type:'self',n:2,days:4},rw:{sp:80,st:{KPM:3,KOM:1},loot:'mid'}}],
 bayu:[{t:'Kerahasiaan data klien',intro:['Ada permintaan aneh: pihak luar minta file SPT klien lewat email. Kita jawab dulu kasus-kasus kerahasiaan ini.'],obj:{type:'gen',tpl:['tke-situasi','tk44-akhir'],n:2,k:2},rw:{sp:60,st:{INT:2},m:5e5}},
  {t:'Otomasi bukti potong',intro:['Aku membuat skrip sortir bukti potong. Uji dengan sortir kilat, minimal 75% tepat.'],obj:{type:'mini',game:'sortir',min:75},rw:{sp:80,st:{TEL:2,KPM:1},loot:'mid'}}]};
const rqGi=()=>Math.max(0,pGradeRaw());
function rqObjText(o){switch(o.type){case 'gen':return 'Jawab '+o.n+' kasus (minimal '+o.k+' benar)';case 'mini':return MINI_N[o.game]+' — skor minimal '+o.min;case 'work':return 'Selesaikan '+o.n+' tugas '+(o.ty==='any'?'kantor':o.ty)+' dalam '+o.days+' hari';case 'clue':return 'Kumpulkan '+o.n+' clue baru dalam '+o.days+' hari';case 'self':return 'Belajar mandiri '+o.n+'× dalam '+o.days+' hari';case 'gift':return 'Antarkan '+((itemDef(o.item)||{}).n||o.item);case 'ethic':return 'Ambil keputusan profesional';}return '';}
function rqRwText(r){const a=[];if(r.money)a.push(fmtRp(r.money));if(r.rep)a.push('reputasi +'+r.rep);if(r.xp)a.push('XP +'+r.xp);for(const k in (r.st||{}))a.push(k+' ▲');for(const k in (r.aff||{}))a.push('💞 '+(ICS.get(k)||{n:k}).n.split(' ')[0]+' +'+r.aff[k]);if(r.sp)a.push('⭐ XP Bintang Firma');if(r.loot)a.push('🎁 hadiah '+(r.loot==='high'?'langka':'menarik'));return a.join(' · ');}
function rqProgress(q){const o=q.obj;if(o.type==='clue')return Math.max(0,clueCount()-(o.base||0));return o.have||0;}
function rqReady(q){const o=q.obj;if(['work','clue','self'].includes(o.type))return rqProgress(q)>=o.n;return false;}
function rqBusy(){return S.rq.offers.length+S.rq.active.length;}
function rqMaybeOffer(src,force){if(!S||!S.rq)return null;if(S.rq.offers.length>=2||S.rq.active.filter(q=>q.kind==='rand').length>=3)return null;if(!force&&Math.random()>0.35)return null;
  const gi=rqGi();const used=new Set(S.rq.offers.concat(S.rq.active).map(q=>q.arch));const recent=new Set((S.rq.done||[]).slice(-4).map(q=>q.arch));
  const pool=RQ_ARCH.filter(a=>!used.has(a.id)&&!recent.has(a.id)&&(a.minG==null||gi>=a.minG)&&(a.obj.type!=='gen'||(a.obj.tpl?a.obj.tpl.some(id=>TEMPLATES.has(id)):tplPool({topics:a.obj.topics,maxG:Math.min(4,gi+1),noEtc:true}).length>=2)));
  if(!pool.length)return null;const a=pick(pool);const mul=GMULT[gi];
  const q={uid:S.rq.seq++,kind:'rand',arch:a.id,who:a.who,look:Object.assign(genLook(),a.look),title:a.t,intro:[a.intro],obj:Object.assign({},a.obj,{have:0}),reward:{money:Math.round((a.rw.m||0)*mul),rep:a.rw.rep||0,xp:Math.round((a.rw.xp||0)*(1+gi*0.5)),st:a.rw.st},exp:S.day+3,seen:false,src};
  S.rq.offers.push(q);return q;}
function rqChainOffers(){for(const id in CHAINS){const x=S.icd[id];if(!x||!x.met)continue;const step=S.rq.chain[id]||0;const c=CHAINS[id][step];if(!c||x.aff<c.need)continue;if(S.rq.offers.concat(S.rq.active).some(q=>q.kind==='chain'&&q.ic===id))continue;if((S.rq.chain['_'+id]||-9)>S.day-2)continue;
    const ic=ICS.get(id);S.rq.offers.push({uid:S.rq.seq++,kind:'chain',ic:id,step,who:ic.n,title:'Kisah '+ic.n.split(' ')[0]+' '+(step+1)+'/'+CHAINS[id].length+': '+c.t,intro:c.intro,obj:Object.assign({},c.obj,{have:0}),reward:{money:Math.round((c.rw.m||0)*GMULT[rqGi()]),aff:{[id]:c.rw.aff},st:c.rw.st,loot:c.rw.loot,xp:20+step*15},exp:S.day+4,seen:false});}
  for(const id in SP_CHAINS){if(!S.sp[id])continue;const key='sp_'+id;const step=S.rq.chain[key]||0;const c=SP_CHAINS[id][step];if(!c)continue;if(S.rq.offers.concat(S.rq.active).some(q=>q.kind==='spchain'&&q.sp===id))continue;if((S.rq.chain['_'+key]||-9)>S.day-2)continue;
    const sp=SPECIALS.get(id);if(!sp)continue;S.rq.offers.push({uid:S.rq.seq++,kind:'spchain',sp:id,step,who:sp.n,title:'Bintang Firma · '+sp.n.split(/[ ,]/)[0]+' '+(step+1)+'/'+SP_CHAINS[id].length+': '+c.t,intro:c.intro,obj:Object.assign({},c.obj,{have:0}),reward:{money:Math.round((c.rw.m||0)*GMULT[rqGi()]),st:c.rw.st,loot:c.rw.loot,sp:c.rw.sp,xp:20+step*15},exp:S.day+4,seen:false});}}
function rqDaily(){if(!S||!S.rq)return;const exp=S.rq.offers.filter(q=>q.exp<S.day);exp.forEach(q=>{if(q.kind!=='rand')S.rq.chain['_'+(q.kind==='spchain'?'sp_'+q.sp:q.ic)]=S.day;});S.rq.offers=S.rq.offers.filter(q=>q.exp>=S.day);
  const late=S.rq.active.filter(q=>q.due!=null&&q.due<S.day&&!rqReady(q));late.forEach(q=>{log('Quest gagal (lewat tenggat): '+q.title);if(q.kind!=='rand')S.rq.chain['_'+(q.kind==='spchain'?'sp_'+q.sp:q.ic)]=S.day;});S.rq.active=S.rq.active.filter(q=>!late.includes(q));
  if(late.length)setTimeout(()=>toast('⌛ '+late.length+' quest lewat tenggat'),800);rqChainOffers();rqMaybeOffer('pagi',false);}
(function wrapStart(){const sd=startDay;startDay=function(resume){if(!resume&&S)try{rqDaily();}catch(e){console.warn(e);}sd(resume);};})();
function phoneOffers(cb){const q=S.rq.offers.find(o=>!o.seen);if(!q){if(cb)cb();return;}q.seen=true;save();const ic=q.ic?ICS.get(q.ic):null,sp=q.sp?SPECIALS.get(q.sp):null;const look=ic?ic.look:sp?sp.look:q.look;
  const m=modal('<div class="row" style="gap:10px;align-items:flex-start"><div style="width:58px;height:70px;flex:none">'+(look?portrait(look,'smile'):'')+'</div><div style="flex:1"><h3 style="margin:0">📱 '+(q.kind==='rand'?'Permintaan bantuan':'Chain quest')+'</h3><b>'+esc(q.who)+'</b><div class="mut">'+esc(q.title)+'</div></div></div>'+
    '<p style="margin:8px 0">'+q.intro.map(esc).join('<br>')+'</p><div class="item"><div class="mut">🎯 '+esc(rqObjText(q.obj))+'</div><div class="mut">🎁 '+esc(rqRwText(q.reward))+'</div><div class="mut">⏳ Tawaran berlaku sampai '+esc(dateLabel(q.exp))+'</div></div>'+
    '<div class="row" style="margin-top:8px"><button class="btn gold" id="qa" style="flex:2">Terima</button><button class="btn red" id="qd" style="flex:1">Tolak</button><button class="btn ghost" id="ql" style="flex:1">Nanti</button></div>');
  const next=()=>{closeModal();const more=S.rq.offers.find(o=>!o.seen);if(more)return setTimeout(()=>phoneOffers(cb),150);if(cb)cb();else if(S.phase==='kerja')office();else lobby();};
  on('#qa',()=>{rqAccept(q);toast('📜 Quest diterima: '+q.title);next();});on('#qd',()=>{rqDecline(q);toast('Quest ditolak');next();});on('#ql',next);}
function rqAccept(q){S.rq.offers=S.rq.offers.filter(o=>o!==q);const o=q.obj;if(o.days)q.due=S.day+o.days;else q.due=S.day+5;if(o.type==='clue')o.base=clueCount();o.have=0;q.acc=S.day;S.rq.active.push(q);save();}
function rqDecline(q){S.rq.offers=S.rq.offers.filter(o=>o!==q);if(q.kind!=='rand')S.rq.chain['_'+(q.kind==='spchain'?'sp_'+q.sp:q.ic)]=S.day+1;else if(q.kind==='rand'&&q.ic)addAff(q.ic,-1,true);save();}
function questTaskHook(t,q){if(!S.rq)return;S.rq.active.forEach(x=>{const o=x.obj;if(o.type==='work'&&(o.ty==='any'||o.ty===t.type)&&q!=='wrong'&&q!=='late'&&!rqReady(x)){o.have=(o.have||0)+1;if(rqReady(x))setTimeout(()=>toast('✅ Quest siap diklaim: '+x.title),300);}});}
function questSelfHook(){if(!S.rq)return;S.rq.active.forEach(x=>{const o=x.obj;if(o.type==='self'&&!rqReady(x)){o.have=(o.have||0)+1;if(rqReady(x))setTimeout(()=>toast('✅ Quest siap diklaim: '+x.title),300);}});}
function questMiniHook(){}
function rqComplete(q,cb){S.rq.active=S.rq.active.filter(x=>x!==q);S.rq.done=(S.rq.done||[]).concat([{arch:q.arch||q.kind,title:q.title,day:S.day}]).slice(-30);
  if(q.kind==='rand')S.cnt.rq=(S.cnt.rq||0)+1;else{S.cnt.chain=(S.cnt.chain||0)+1;const key=q.kind==='spchain'?'sp_'+q.sp:q.ic;S.rq.chain[key]=(S.rq.chain[key]||0)+1;S.rq.chain['_'+key]=S.day;if(q.ic)icGain(q.ic,30);if(q.sp&&q.reward.sp)spGain(q.sp,q.reward.sp);
    const total=q.kind==='spchain'?SP_CHAINS[q.sp].length:CHAINS[q.ic].length;if(S.rq.chain[key]>=total){S.flags['chainDone_'+key]=S.day+1;}}
  const r=q.reward;if(r.xp)addXP(r.xp);if(r.st)gains(r.st);SFX.quest();
  giveReward({money:r.money,rep:r.rep,aff:r.aff,loot:r.loot},out=>{save();checkAch();const fin=q.kind!=='rand'&&S.flags['chainDone_'+(q.kind==='spchain'?'sp_'+q.sp:q.ic)]===S.day+1;
    modal('<h3>✅ Quest selesai</h3><b>'+esc(q.title)+'</b><p class="mut">'+esc(out.concat(r.st?Object.keys(r.st).map(k=>STAT_INFO[k][0]+' ▲'):[]).join(' · ')||'Terima kasih!')+'</p>'+(fin?'<p style="color:var(--gold)">🌟 Seluruh kisah selesai! Hubunganmu makin erat.</p>':'')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();cb?cb():MENUS.quest();});});}
function rqDo(uid){const q=S.rq.active.find(x=>x.uid===uid);if(!q)return;const o=q.obj;const back=()=>MENUS.quest();
  if(rqReady(q))return rqComplete(q);
  if(['work','clue','self'].includes(o.type))return toast('Progres '+rqProgress(q)+'/'+o.n+' — lanjutkan kegiatanmu');
  if(!slotAvail())return toast(SLOTCTX==='lunch'?'Waktu istirahat habis':'Butuh slot malam/akhir pekan atau istirahat siang');
  const giver=q.ic||q.sp&&('sp_'+q.sp)||null;const look=q.look;const speaker=q.ic?{w:q.ic,ex:'talk'}:q.sp?{w:'sp_'+q.sp,ex:'talk'}:{w:'client',look:look||genLook(),name:q.who,ex:'talk'};
  if(o.type==='gift'){if(!(S.cons[o.item]>0))return toast('Belum punya '+((itemDef(o.item)||{}).n||o.item)+' — beli di menu Belanja');takeSlot();S.cons[o.item]--;setChars([speaker]);return say([Object.assign({},speaker,{t:'Wah, terima kasih! Kamu memang bisa diandalkan.'})],()=>rqComplete(q));}
  if(o.type==='mini'){takeSlot();return runMini(o.game,(sc)=>{if(sc>=o.min)return rqComplete(q);save();toast('Skor '+sc+' (butuh '+o.min+'). Coba lagi sebelum tenggat.');lobby();});}
  if(o.type==='gen'){takeSlot();setChars([speaker]);let items=[];if(o.tpl){const ids=shuffle(o.tpl.filter(id=>TEMPLATES.has(id)));for(let i=0;items.length<o.n&&i<o.n*3;i++){const c=genCase(ids[i%ids.length]);if(c)items.push(caseItem(c));}}else items=genItems(o.topics,o.n,Math.min(4,rqGi()+2));
    if(!items.length){save();return toast('Kasus belum tersedia');}
    return say([Object.assign({},speaker,{t:pick(['Ini kasusnya. Pelan-pelan saja.','Coba lihat kasus-kasus ini.','Aku penasaran pendapatmu.'])})],()=>v3Quiz({title:q.title,sub:'Butuh '+o.k+' benar dari '+items.length,items},(ok)=>{if(ok>=o.k)return rqComplete(q);save();toast('Benar '+ok+' (butuh '+o.k+'). Coba lagi sebelum tenggat.');lobby();}));}
  if(o.type==='ethic'){takeSlot();setChars([speaker]);return say([Object.assign({},speaker,{t:q.intro[0]})],()=>{P('<div class="box"><h3>⚖️ Keputusan profesional</h3><div class="mut">'+esc(q.intro[0])+'</div><button class="opt" data-e="1"><b>A.</b>Menolak dengan sopan dan menjelaskan risikonya</button><button class="opt" data-e="0"><b>B.</b>Menerima, toh tidak ada yang tahu</button><button class="opt" data-e="2"><b>C.</b>Meminta waktu lalu mengalihkan ke staf junior</button></div>');
      on('[data-e]',e=>{if(e.dataset.e==='1'){say([{w:'narr',t:'Kamu menolak. '+o.ref}],()=>rqComplete(q));}else{S.rq.active=S.rq.active.filter(x=>x!==q);S.risk=(S.risk||0)+25;S.rep=Math.max(0,S.rep-5);if(q.ic)addAff(q.ic,-8,true);save();say([{w:'narr',t:'Keputusan itu membuka risiko serius. '+o.ref+' Reputasi −5 dan risiko pemeriksaan naik.'}],()=>lobby());}});});}}
MENUS.quest=function(tab){tab=tab||'act';const lunch=SLOTCTX==='lunch';if(!lunch)sceneLobby('smile');const act=S.rq.active,off=S.rq.offers,done=(S.rq.done||[]).slice().reverse();
  const card=q=>{const o=q.obj;const pr=rqProgress(q);const ready=rqReady(q);const actionable=['gen','mini','gift','ethic'].includes(o.type);
    return '<div class="item"><div class="row sp"><b>'+(q.kind==='rand'?'📜 ':q.kind==='chain'?'💞 ':'⭐ ')+esc(q.title)+'</b><span class="mut">'+(q.due!=null?'⏳ '+Math.max(0,q.due-S.day)+' hari':'')+'</span></div><div class="mut">'+esc(q.who)+' · 🎯 '+esc(rqObjText(o))+(['work','clue','self'].includes(o.type)?' · progres '+Math.min(pr,o.n)+'/'+o.n:'')+'<br>🎁 '+esc(rqRwText(q.reward))+'</div>'+
      '<div class="row wrap" style="margin-top:4px">'+(ready?'<button class="btn sm gold" data-do="'+q.uid+'">Klaim hadiah</button>':actionable?'<button class="btn sm gold" data-do="'+q.uid+'" '+(slotAvail()?'':'disabled')+'>Kerjakan (1 '+(lunch?'kegiatan siang':'slot')+')</button>':'<span class="tag">Dilacak otomatis</span>')+'<button class="btn sm ghost" data-ab="'+q.uid+'">Batalkan</button></div></div>';};
  const ocard=q=>'<div class="item"><div class="row sp"><b>'+esc(q.title)+'</b><span class="mut">s.d. '+esc(dateLabel(q.exp))+'</span></div><div class="mut">'+esc(q.who)+' · 🎯 '+esc(rqObjText(q.obj))+'<br>🎁 '+esc(rqRwText(q.reward))+'</div><div class="row" style="margin-top:4px"><button class="btn sm gold" data-ac="'+q.uid+'">Terima</button><button class="btn sm red" data-dc="'+q.uid+'">Tolak</button></div></div>';
  const chainInfo=[...ICS.values()].filter(ic=>(S.icd[ic.id]||{}).met).map(ic=>{const st=S.rq.chain[ic.id]||0,n=CHAINS[ic.id]?CHAINS[ic.id].length:0;const nx=CHAINS[ic.id]&&CHAINS[ic.id][st];return '<div class="mut">💞 '+esc(ic.n.split(' ')[0])+': '+st+'/'+n+(nx?' · bab berikutnya di afinitas '+nx.need:' · selesai ✔')+'</div>';}).join('');
  let body='';if(tab==='act')body=act.length?act.map(card).join(''):'<div class="mut">Belum ada quest aktif. Tawaran datang lewat pesan pagi hari, obrolan pantry, dan Karakter Penting yang afinitasnya naik.</div>';
  if(tab==='off')body=off.length?off.map(ocard).join(''):'<div class="mut">Belum ada tawaran.</div>';
  if(tab==='done')body=(chainInfo?'<div class="item"><b>Chain quest</b>'+chainInfo+'</div>':'')+(done.length?done.map(d=>'<div class="mut">✅ '+esc(d.title)+'</div>').join(''):'<div class="mut">Belum ada yang selesai.</div>');
  P('<div class="box"><h3><span>📜 Quest</span><span class="mut">'+act.length+' aktif · '+(S.cnt.rq||0)+' acak & '+(S.cnt.chain||0)+' chain selesai</span></h3><div class="row wrap">'+[['act','Aktif ('+act.length+')'],['off','Tawaran ('+off.length+')'],['done','Riwayat']].map(t=>'<span class="pill '+(tab===t[0]?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</span>').join('')+'</div>'+body+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',()=>lunch?lunchMenu():lobby());on('[data-t]',e=>MENUS.quest(e.dataset.t));on('[data-do]',e=>rqDo(+e.dataset.do));
  on('[data-ac]',e=>{const q=S.rq.offers.find(x=>x.uid===+e.dataset.ac);if(q){rqAccept(q);toast('📜 Quest diterima');}MENUS.quest('act');});on('[data-dc]',e=>{const q=S.rq.offers.find(x=>x.uid===+e.dataset.dc);if(q)rqDecline(q);MENUS.quest('off');});
  on('[data-ab]',e=>{const q=S.rq.active.find(x=>x.uid===+e.dataset.ab);if(!q)return;S.rq.active=S.rq.active.filter(x=>x!==q);if(q.kind!=='rand')S.rq.chain['_'+(q.kind==='spchain'?'sp_'+q.sp:q.ic)]=S.day;save();toast('Quest dibatalkan');MENUS.quest('act');});};

/* ---------- trofi ala PlayStation: perak, emas, platinum (termasuk tersembunyi) ---------- */
const nCerts=f=>Object.keys(S.certs).filter(k=>f(k)).length;const catOf=k=>(PROGRAMS.find(p=>p.id===k)||{}).cat;
const icAff=n=>[...ICS.keys()].filter(id=>(S.icd[id]||{}).aff>=n).length;const mstMax=()=>Math.max(0,...Object.values(S.mst||{}));
const TROPHIES=[
 {id:'t-first',t:'silver',n:'Hari Pertama',d:'Selesaikan tugas pertamamu.',c:()=>S.tot.tasks>=1},
 {id:'t-task25',t:'silver',n:'Mulai Terbiasa',d:'Selesaikan 25 tugas.',c:()=>S.tot.tasks>=25},
 {id:'t-brevet',t:'silver',n:'Brevet di Tangan',d:'Lulus Brevet A & B.',c:()=>!!S.certs.brevetAB},
 {id:'t-ukpa',t:'silver',n:'SKK Pertama',d:'Lulus UKP tingkat A (atau lebih tinggi).',c:()=>!!S.certs.ukpA},
 {id:'t-self10',t:'silver',n:'Rajin Pangkal Pandai',d:'Belajar mandiri 10 kali.',c:()=>(S.cnt.self||0)>=10},
 {id:'t-lunch10',t:'silver',n:'Makan Siang Produktif',d:'Gunakan istirahat siang 10 kali.',c:()=>(S.cnt.lunch||0)>=10},
 {id:'t-rq3',t:'silver',n:'Tetangga yang Baik',d:'Selesaikan 3 quest acak.',c:()=>(S.cnt.rq||0)>=3},
 {id:'t-aff20',t:'silver',n:'Kenalan Baru',d:'Capai afinitas 20 dengan satu Karakter Penting.',c:()=>icAff(20)>=1},
 {id:'t-class10',t:'silver',n:'Murid Teladan',d:'Ikuti 10 pertemuan kelas atau kursus.',c:()=>(S.cnt.classes||0)>=10},
 {id:'t-soft',t:'silver',n:'Soft Skill Pertama',d:'Lulus satu program soft skill.',c:()=>nCerts(k=>catOf(k)==='soft')>=1},
 {id:'t-stat25',t:'silver',n:'Bakat Terasah',d:'Capai 25 pada salah satu stat dasar.',c:()=>STAT8.some(k=>S.stats[k]>=25)},
 {id:'t-radar15',t:'silver',n:'Segi Delapan',d:'Semua stat dasar minimal 15.',c:()=>STAT8.every(k=>S.stats[k]>=15)},
 {id:'t-clue25',t:'silver',n:'Pencatat',d:'Kumpulkan 25 clue.',c:()=>clueCount()>=25},
 {id:'t-sp1',t:'silver',n:'Bintang Pertama',d:'Rekrut satu Bintang Firma.',c:()=>Object.keys(S.sp).length>=1},
 {id:'t-veh',t:'silver',n:'Kendaraan Pertama',d:'Miliki kendaraan.',c:()=>S.vehicle>=0},
 {id:'t-ukpb',t:'gold',n:'Konsultan Badan',d:'Lulus UKP tingkat B.',c:()=>!!S.certs.ukpB&&!(S.implied||{}).ukpB},
 {id:'t-ukpc',t:'gold',n:'Lintas Batas',d:'Lulus UKP tingkat C.',c:()=>!!S.certs.ukpC},
 {id:'t-asos',t:'gold',n:'Sumpah Profesi',d:'Lulus Ujian Profesi Konsultan Pajak.',c:()=>!!S.certs.asosiasi},
 {id:'t-izin',t:'gold',n:'Izin Konsultan Pajak',d:'Memenuhi syarat Izin Konsultan Pajak (PMK 55/2026).',c:()=>izinKP().ok},
 {id:'t-solo',t:'gold',n:'Papan Nama Sendiri',d:'Buka praktik sendiri.',c:()=>S.track==='own'},
 {id:'t-firm2',t:'gold',n:'dan Rekan',d:'Firma dengan minimal 2 partner.',c:()=>S.partners.length>=2},
 {id:'t-aff100',t:'gold',n:'Sahabat Sejati',d:'Afinitas 100 dengan satu Karakter Penting.',c:()=>icAff(100)>=1},
 {id:'t-chain1',t:'gold',n:'Kisah Tuntas',d:'Selesaikan seluruh chain quest satu Karakter Penting.',c:()=>Object.keys(CHAINS).some(id=>(S.rq.chain[id]||0)>=CHAINS[id].length)},
 {id:'t-stat60',t:'gold',n:'Ahli Sejati',d:'Capai 60 pada salah satu stat dasar.',c:()=>STAT8.some(k=>S.stats[k]>=60)},
 {id:'t-radar40',t:'gold',n:'Oktagon Sempurna',d:'Semua stat dasar minimal 40.',c:()=>STAT8.every(k=>S.stats[k]>=40)},
 {id:'t-ca',t:'gold',n:'Chartered',d:'Lulus Chartered Accountant (CA).',c:()=>!!S.certs.ca},
 {id:'t-cfa',t:'gold',n:'Tiga Tangga',d:'Lulus CFA Level III.',c:()=>!!S.certs.cfa3},
 {id:'t-sh',t:'gold',n:'Sarjana Hukum',d:'Raih gelar S.H.',c:()=>!!S.certs.sh},
 {id:'t-task300',t:'gold',n:'Mesin Kepatuhan',d:'Selesaikan 300 tugas.',c:()=>S.tot.tasks>=300},
 {id:'t-clue150',t:'gold',n:'Ensiklopedia Berjalan',d:'Kumpulkan 150 clue.',c:()=>clueCount()>=150},
 {id:'t-sp12',t:'gold',n:'Konstelasi',d:'Rekrut 12 Bintang Firma.',c:()=>Object.keys(S.sp).length>=12},
 {id:'t-rich',t:'gold',n:'Miliarder Pajak',d:'Kekayaan tunai Rp10 miliar.',c:()=>S.money>=1e10},
 {id:'t-win5',t:'gold',n:'Pembela Ulung',d:'Menangkan 5 perkara litigasi dengan sempurna.',c:()=>(S.cnt.win||0)>=5},
 {id:'h-ethic',t:'gold',hidden:true,n:'Integritas Baja',d:'Tolak permintaan rekayasa atau suap dalam quest.',c:()=>(S.rq.done||[]).some(d=>d.arch==='kreatif')||(S.rq.chain.nadia||0)>=3},
 {id:'h-sat',t:'silver',hidden:true,n:'Malam Minggu Belajar',d:'Belajar mandiri 4 kali dalam satu hari Sabtu.',c:()=>S.cnt.sat&&S.cnt.sat.n>=4},
 {id:'h-comeback',t:'silver',hidden:true,n:'Gagal Itu Guru',d:'Gagal ujian, lalu lulus ujian yang sama.',c:()=>Object.keys(S.cnt.fixed||{}).length>=1},
 {id:'h-direct',t:'gold',hidden:true,n:'Lompat Galah',d:'Lulus UKP B atau C tanpa pernah mengambil UKP A.',c:()=>!!(S.implied&&S.implied.ukpA)},
 {id:'h-allic',t:'silver',hidden:true,n:'Kenal Semua Orang',d:'Bertemu kedelapan Karakter Penting.',c:()=>[...ICS.keys()].every(id=>(S.icd[id]||{}).met)},
 {id:'h-mst100',t:'gold',hidden:true,n:'Hafal di Luar Kepala',d:'Penguasaan 100 pada satu materi ujian.',c:()=>mstMax()>=100},
 {id:'h-multi',t:'gold',hidden:true,n:'Konsultan Lintas Profesi',d:'Lulus CA, CPA Indonesia, dan ACCA.',c:()=>!!(S.certs.ca&&S.certs.cpaid&&S.certs.acca)},
 {id:'h-3law',t:'platinum',hidden:true,n:'Tiga Benua Hukum',d:'Raih S.H., J.D., dan LL.M.',c:()=>!!(S.certs.sh&&S.certs.jd&&S.certs.llm)},
 {id:'h-doctor',t:'gold',hidden:true,n:'Doktor Ganda',d:'Raih S3 dan Ph.D.',c:()=>!!(S.certs.s3&&S.certs.phd)},
 {id:'h-rq10',t:'gold',hidden:true,n:'Pahlawan Kampung',d:'Selesaikan 10 quest acak.',c:()=>(S.cnt.rq||0)>=10},
 {id:'h-sultan',t:'platinum',hidden:true,n:'Sultan Fiskal',d:'Kekayaan tunai Rp1 triliun.',c:()=>S.money>=1e12},
 {id:'p-global',t:'platinum',n:'Firma Global',d:'Kantor pusat global di 30 negara.',c:()=>S.track==='own'&&S.office>=6},
 {id:'p-legend',t:'platinum',n:'Legenda 本懐',d:'Kumpulkan semua trofi lainnya.',c:()=>TROPHIES.filter(x=>x.id!=='p-legend').every(x=>S.tro[x.id])}];
const TRO_IC={silver:'🥈',gold:'🥇',platinum:'💠'},TRO_N={silver:'Perak',gold:'Emas',platinum:'Platinum'};
function checkTro(){if(!S||!S.tro)return;const got=[];for(const x of TROPHIES){if(S.tro[x.id])continue;let ok=false;try{ok=!!x.c();}catch(e){}if(ok){S.tro[x.id]=S.day+1;got.push(x);}}
  if(got.length){S.flags.troNew=1;got.forEach((x,i)=>setTimeout(()=>{SFX.quest();toastTro(x);},400+i*1300));log('Trofi: '+got.map(x=>x.n).join(', '));save();}}
function toastTro(x){const el=document.createElement('div');el.className='trotoast';el.innerHTML='<span style="font-size:22px">'+TRO_IC[x.t]+'</span><span><b>Trofi '+TRO_N[x.t]+' diperoleh</b><br>'+esc(x.n)+'</span>';document.body.appendChild(el);setTimeout(()=>el.classList.add('on'),20);setTimeout(()=>{el.classList.remove('on');setTimeout(()=>el.remove(),500);},3200);}
(function wrapAch(){const ca=checkAch;checkAch=function(){ca();try{checkTro();}catch(e){console.warn(e);}};})();
MENUS.trophy=function(f){S.flags.troNew=0;sceneAward();f=f||'all';const have=TROPHIES.filter(x=>S.tro[x.id]).length;const pct=Math.round(have/TROPHIES.length*100);const cnt=t=>TROPHIES.filter(x=>x.t===t&&S.tro[x.id]).length+'/'+TROPHIES.filter(x=>x.t===t).length;
  const list=TROPHIES.filter(x=>f==='all'||(f==='got'?S.tro[x.id]:f==='hidden'?x.hidden:x.t===f));
  P('<div class="box"><h3><span>🏆 Trofi</span><span class="mut">'+have+'/'+TROPHIES.length+' · '+pct+'%</span></h3><div class="bar"><i style="width:'+pct+'%;background:linear-gradient(90deg,#c0c7d6,#f6c445,#7fe7ff)"></i></div><div class="row sp mut" style="margin-top:6px"><span>🥈 '+cnt('silver')+'</span><span>🥇 '+cnt('gold')+'</span><span>💠 '+cnt('platinum')+'</span></div>'+
    '<div class="row wrap" style="margin-top:6px">'+[['all','Semua'],['got','Diperoleh'],['silver','🥈'],['gold','🥇'],['platinum','💠'],['hidden','Tersembunyi']].map(t=>'<span class="pill '+(f===t[0]?'on':'')+'" data-f="'+t[0]+'">'+t[1]+'</span>').join('')+'</div></div>'+
    '<div class="box">'+list.map(x=>{const g=!!S.tro[x.id];const secret=x.hidden&&!g;return '<div class="item" style="display:flex;gap:10px;align-items:center;'+(g?'':'opacity:.6')+'"><span style="font-size:26px;filter:'+(g?'none':'grayscale(1)')+'">'+(secret?'❔':TRO_IC[x.t])+'</span><div style="flex:1"><b>'+(secret?'Trofi tersembunyi':esc(x.n))+'</b> <span class="mut">'+TRO_N[x.t]+'</span><div class="mut">'+(secret?'Terus bermain untuk menemukannya.':esc(x.d))+'</div>'+(g?'<div class="mut" style="font-size:11px">Diperoleh '+esc(dateLabel(S.tro[x.id]-1))+'</div>':'')+'</div></div>';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-f]',e=>MENUS.trophy(e.dataset.f));};
(function troCSS(){const st=document.createElement('style');st.textContent='.trotoast{position:fixed;left:50%;top:14px;transform:translate(-50%,-140%);z-index:99;display:flex;gap:10px;align-items:center;background:linear-gradient(#1d2a55,#101a3e);border:1px solid #f6c445;color:#eef3ff;padding:9px 14px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.45);font-size:13px;transition:transform .45s ease}.trotoast.on{transform:translate(-50%,0)}';document.head.appendChild(st);})();
