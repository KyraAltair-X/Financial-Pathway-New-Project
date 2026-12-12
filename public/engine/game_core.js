'use strict';
/* ===================== TaxPro Story v2 — CORE ===================== */
const ENGINE_VERSION='6.0.3',SAVE_KEY='taxpro_story_v2';
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function fmtRp(n){const neg=n<0;n=Math.abs(n);let s;if(n>=1e12)s=(n/1e12).toFixed(n>=1e13?0:1)+' T';else if(n>=1e9)s=(n/1e9).toFixed(n>=1e10?0:1)+' M';else if(n>=1e6)s=(n/1e6).toFixed(n>=1e7?0:1)+' jt';else if(n>=1e3)s=Math.round(n/1e3)+' rb';else s=String(Math.round(n));return(neg?'-':'')+'Rp'+s.replace('.',',');}
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}

/* ---------- grades ---------- */
const GRADES=['C','B','A','S','SS'],GMULT=[1,2.5,6,15,40];
const gI=g=>Math.max(0,GRADES.indexOf(g));
const gBadge=(g,st)=>'<span class="gbadge g-'+g+'">'+g+(st?'★'+st:'')+'</span>';
const tierGrade=t=>['C','C','B','A','A','S','S','SS'][t]||'C';
const GRADE_TIERS={C:[0,1],B:[2],A:[3,4],S:[5,6],SS:[7]};

/* ---------- topics ---------- */
const TOPICS={pph_op:{n:'PPh OP',lvl:'A',c:'#e07a5f'},kup_pp:{n:'KUP, PPSP & PP',lvl:'A',c:'#5b8def'},pph_potput:{n:'PPh Pot/Put',lvl:'A',c:'#4fbf9f'},ppn:{n:'PPN',lvl:'A',c:'#e0b13a'},bea_meterai:{n:'Bea Meterai',lvl:'A',c:'#a98bd6'},
  pph_badan:{n:'PPh Badan',lvl:'B',c:'#ef7a4d'},akuntansi:{n:'Akuntansi Pajak',lvl:'B',c:'#4fa9e0'},pbb_p5l:{n:'PBB-P5L',lvl:'B',c:'#7fbf5a'},pph_badan_intl:{n:'PPh Badan Intl',lvl:'C',c:'#d48a5a'},
  pajak_intl:{n:'Pajak Internasional',lvl:'C',c:'#35c4b4'},etika:{n:'Etika',lvl:'ETIKA',c:'#e07aa0'},adv_global:{n:'Global Lanjutan',lvl:'X',c:'#9b7be0'},bisnis:{n:'Akuntansi, Bisnis & Keuangan',lvl:'PRO',c:'#c9a227'}};
const TOPIC_KEYS=Object.keys(TOPICS);
const LVL_TOPICS={A:['pph_op','kup_pp','pph_potput','ppn','bea_meterai']};LVL_TOPICS.B=[...LVL_TOPICS.A,'pph_badan','akuntansi','pbb_p5l'];LVL_TOPICS.C=[...LVL_TOPICS.B,'pph_badan_intl','pajak_intl'];

/* ---------- calendar ---------- */
const MONTHS=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],DOW=['Sen','Sel','Rab','Kam','Jum','Sab'];
const DPW=6,WPM=2,DPM=DPW*WPM,DPY=DPM*12;
const dp=d=>({dow:d%DPW,week:Math.floor(d/DPW)%WPM,month:Math.floor(d/DPM)%12,year:Math.floor(d/DPY)+1});
const isSat=()=>dp(S.day).dow===5;
const isSeason=()=>{const m=dp(S.day).month;return m===2||m===3;};
const dateLabel=d=>{const p=dp(d==null?S.day:d);return 'Thn '+p.year+' · '+MONTHS[p.month]+' Mg'+(p.week+1)+' · '+DOW[p.dow];};

/* ---------- career ---------- */
const anyCert=(s,g)=>Object.keys(s.certs).some(k=>CERT_GRADE[k]===g);
const RANKS=[
 {n:'Magang',sal:3e6,kpi:0,band:0,team:[],grades:['C']},
 {n:'Junior Associate',sal:6e6,kpi:120,band:0,team:[],grades:['C'],req:s=>[[!!s.certs.brevetAB,'Lulus Brevet A & B']]},
 {n:'Associate',sal:9e6,kpi:300,band:1,team:[],grades:['C','B']},
 {n:'Senior Associate',sal:14e6,kpi:550,band:1,team:[],grades:['B','C'],req:s=>[[!!s.certs.ukpA,'Lulus UKP Tingkat A']]},
 {n:'Supervisor',sal:20e6,kpi:850,band:2,team:['C','C'],grades:['B','A']},
 {n:'Assistant Manager',sal:30e6,kpi:1250,band:2,team:['C','B','B'],grades:['A','B'],req:s=>[[!!s.certs.ukpB,'Lulus UKP Tingkat B']]},
 {n:'Manager',sal:45e6,kpi:1750,band:3,team:['B','B','A','C'],grades:['A','S']},
 {n:'Senior Manager',sal:70e6,kpi:2400,band:3,team:['B','A','A','B','C'],grades:['S','A'],req:s=>[[!!s.certs.ukpC,'Lulus UKP Tingkat C']]},
 {n:'Associate Director',sal:110e6,kpi:3200,band:4,team:['A','A','S','B','B','A'],grades:['S','SS'],req:s=>[[anyCert(s,'S')||anyCert(s,'SS'),'Punya sertifikasi grade S/SS']]},
 {n:'Director',sal:180e6,kpi:4200,band:5,team:['S','A','A','S','A','B','A','A'],grades:['SS','S'],req:s=>[[anyCert(s,'SS'),'Punya sertifikasi grade SS'],[s.rep>=300,'Reputasi 300']]}];
const EMP_ROOMS=[
 ()=>room({wall:'#ece5d6',floor:'#b9a88f',win:'small',desk:'long',deskX:90,props:['plant']}),
 ()=>room({wall:'#d9dee6',floor:'#8d99a8',desk:'cubicle',deskX:110,props:['plant'],floorTile:1}),
 ()=>room({wall:'#cfe0ea',floor:'#7f6a5a',win:'big',desk:'L',deskX:90,props:['shelf','plant','frames']}),
 ()=>room({wall:'#e9e2d3',floor:'#6d5844',win:'big',desk:'exec',deskX:80,props:['shelf','plant','frames','art']}),
 ()=>room({wall:'#2f3b52',floor:'#5a4a3a',win:'pano',night:dp(S.day).dow%2===1,desk:'exec',deskX:80,props:['plant','sofa']}),
 ()=>room({wall:'#1e2230',floor:'#3a2e28',win:'pano',desk:'glass',deskX:75,props:['art','plant','sofa','trophy'],sign:'DIRECTOR',brandCol:'#7a5c12',signX:20,signW:140,signFs:13})];
const OWN_OFF=[
 {n:'Rumah (home office)',cap:1,move:0,rent:0,pr:0},{n:'Ruko 2 lantai',cap:5,move:30e6,rent:15e6,pr:10},{n:'Kantor sewa',cap:15,move:200e6,rent:80e6,pr:25},
 {n:'Satu lantai tower CBD',cap:40,move:2e9,rent:400e6,pr:50},{n:'Tower sendiri',cap:150,move:250e9,rent:2e9,pr:100},
 {n:'Kantor regional (SG · HK · DXB · LON)',cap:600,move:500e9,rent:5e9,pr:200},{n:'Global HQ + 30 negara',cap:5000,move:5e12,rent:50e9,pr:400}];
function ownRoom(i){const b=esc(S.brand||'BRAND');switch(i){
 case 0:return room({wall:'#efe4d0',floor:'#a98a66',win:'small',desk:'home',deskX:70,props:['bed','plant']});
 case 1:return room({wall:'#f3ead6',floor:'#c2a684',win:'small',desk:'L',deskX:100,props:['plant','frames'],sign:b,brandCol:'#1e3a5f',signX:180});
 case 2:return room({wall:'#d6e3ee',floor:'#7f6a5a',win:'big',desk:'L',deskX:80,props:['shelf','plant'],sign:b,brandCol:'#14365e'});
 case 3:return room({wall:'#2c3a55',floor:'#6b5a4a',win:'pano',desk:'exec',deskX:80,props:['plant','sofa'],sign:b,brandCol:'#0b3d91',signX:130,signW:140});
 case 4:return room({wall:'#f1ece2',floor:'#d8d0c1',win:'pano',desk:'glass',deskX:75,props:['art','plant','trophy'],sign:b,brandCol:'#0b3d91'});
 case 5:return room({wall:'#1d2433',floor:'#2b2838',props:['clocks','plant','sofa'],desk:'glass',deskX:75,sign:b,brandCol:'#8a6d12',signX:250,signW:130,signFs:12});
 default:return room({wall:'#141826',floor:'#26222f',props:['globe','clocks','plant'],desk:'glass',deskX:120,sign:b+' GLOBAL',brandCol:'#b8860b',signX:200,signW:185,signFs:13});}}
function firmStage(){const n=S.staff.length;return n===0?'Praktik Perorangan':n<5?'Butik':n<20?'Firma Nasional':n<100?'Firma Top 10 Nasional':n<500?'Firma Regional':'Jaringan Global (setara Big Four)';}

/* ---------- lifestyle ---------- */
const HOMES=[{n:'Kamar kos',p:0,rent:1e6,sta:0,pr:0},{n:'Kontrakan',p:5e6,rent:2.5e6,sta:1,pr:2},{n:'Apartemen studio',p:600e6,sta:1,pr:6},{n:'Rumah cluster',p:2e9,sta:2,pr:12},
 {n:'Rumah mewah',p:15e9,sta:3,pr:30},{n:'Penthouse',p:60e9,sta:3,pr:60},{n:'Villa tepi pantai',p:150e9,sta:4,pr:100},{n:'Pulau pribadi',p:1e12,sta:5,pr:250}];
const VEH=[{n:'Sepeda',p:1.5e6,pr:1,b:{}},{n:'Motor bebek',p:18e6,pr:3,b:{STA:1}},{n:'Skuter matik premium',p:45e6,pr:5,b:{STA:1}},{n:'Mobil LCGC',p:150e6,pr:10,b:{STA:2}},{n:'MPV keluarga',p:350e6,pr:16,b:{STA:2}},
 {n:'Sedan eksekutif',p:900e6,pr:28,b:{KAR:3}},{n:'SUV premium',p:2.5e9,pr:45,b:{KAR:5}},{n:'Supercar',p:12e9,pr:80,b:{KAR:8}},{n:'Helikopter',p:45e9,pr:140,b:{STA:3}},{n:'Jet pribadi',p:400e9,pr:300,b:{NET:10}},{n:'Superyacht',p:750e9,pr:450,b:{NET:15}}];

/* ---------- education & certs ---------- */
const PROGRAMS=[
 {id:'brevetAB',n:'Brevet A & B',g:'C',cost:4.5e6,eff:{ANL:3,TEL:3},perk:'Penguasaan topik A ×1,2',lect:'dosen_f'},
 {id:'speak',n:'Public Speaking for Tax Pros',g:'C',cost:3e6,eff:{KOM:5},perk:'Kesabaran pemeriksa & kredibilitas sidang naik lewat KOM',lect:'dosen_f'},
 {id:'excel',n:'Excel & Data Analytics',g:'C',cost:3e6,eff:{TEL:5},perk:'Lebih banyak "cek ulang" di kepatuhan',lect:'dosen_m'},
 {id:'nego',n:'Negosiasi & Persuasi',g:'C',cost:5e6,eff:{KAR:5},perk:'Fee dan peluang rekrut naik lewat KAR',lect:'dosen_f'},
 {id:'cafb',n:'CA Foundation (CAFB) IAI',g:'B',cost:9e6,eff:{TEL:3,ANL:3},perk:'Fondasi akuntansi & bisnis bagi non-akuntansi; ujian CA mendapat clue tambahan',lect:'dosen_f'},
 {id:'brevetC',n:'Brevet C',g:'B',cost:6e6,eff:{ANL:3},perk:'Penguasaan topik C ×1,2; buka mengajar Brevet',req:s=>s.certs.brevetAB,reqT:'Brevet A & B',lect:'dosen_m'},
 {id:'cpma',n:'CPMA (IAI)',g:'A',cost:20e6,eff:{ANL:4,KAR:3},perk:'Biaya operasional firma −5%',lect:'dosen_m'},
 {id:'ca',n:'Chartered Accountant (CA) IAI',g:'A',cost:25e6,eff:{TEL:6},perk:'Penguasaan Akuntansi Pajak ×1,3',lect:'dosen_f'},
 {id:'cpaid',n:'CPA Indonesia (IAPI)',g:'A',cost:30e6,eff:{TEL:5,INT:3},perk:'Peluang konsekuensi tertunda −20%',lect:'dosen_m'},
 {id:'acca',n:'ACCA',g:'S',cost:120e6,eff:{TEL:6,ANL:5},perk:'Akuntansi & internasional ×1,2',lect:'dosen_f'},
 {id:'cgma',n:'CGMA (CIMA/AICPA)',g:'S',cost:110e6,eff:{ANL:5,KAR:5},perk:'Pendapatan firma +5%',lect:'dosen_m'},
 {id:'cfa',n:'CFA',g:'S',cost:90e6,eff:{ANL:6},perk:'Pandangan analis & biaya transaksi investasi −50%',lect:'dosen_m'},
 {id:'s2',n:'S2 Magister Perpajakan',g:'S',cost:150e6,eff:{ANL:8,KOM:4},perk:'Semua topik ×1,1; buka Dosen tamu',lect:'dosen_m'},
 {id:'adit',n:'ADIT (CIOT)',g:'SS',cost:250e6,eff:{ANL:10,NET:6},perk:'Internasional ×1,5; memimpin APA/MAP',req:s=>s.certs.brevetC,reqT:'Brevet C',lect:'dosen_f'},
 {id:'llm',n:'LL.M International Tax',g:'SS',cost:600e6,eff:{ANL:10,KOM:6,NET:8},perk:'Buka arbitrase internasional; APA/MAP',req:s=>s.certs.adit||s.certs.s2,reqT:'ADIT atau S2',lect:'dosen_m'},
 {id:'s3',n:'S3 Doktor Ilmu Hukum Pajak',g:'SS',cost:1e9,eff:{ANL:12,KAR:8},perk:'Gelar Dr.; fee saksi ahli ×2',req:s=>s.certs.s2,reqT:'S2',lect:'dosen_m'}];
const EXAMS=[
 {id:'ukpA',n:'UKP Tingkat A',g:'B',fee:1e6,lvl:'A',elig:40},{id:'ukpB',n:'UKP Tingkat B',g:'A',fee:1e6,lvl:'B',elig:50},{id:'ukpC',n:'UKP Tingkat C',g:'S',fee:1e6,lvl:'C',elig:55},
 {id:'asosiasi',n:'Ujian Profesi Asosiasi (kode etik)',g:'B',fee:2e6,req:s=>s.certs.ukpA,reqT:'UKP A'},
 {id:'kuasa',n:'Izin Kuasa Hukum Pengadilan Pajak',g:'A',fee:10e6,req:s=>s.certs.ukpB,reqT:'UKP B'}];
const CERT_GRADE={};PROGRAMS.forEach(p=>CERT_GRADE[p.id]=p.g);EXAMS.forEach(e=>CERT_GRADE[e.id]=e.g);
const CERT_NAME={};PROGRAMS.forEach(p=>CERT_NAME[p.id]=p.n);EXAMS.forEach(e=>CERT_NAME[e.id]=e.n);

/* ---------- jobs, evening, invest ---------- */
const BONUS={kepatuhan:25e3,konsultasi:40e3,pendampingan:150e3,litigasi:500e3};
const FEE={kepatuhan:0.8e6,konsultasi:1.2e6,pendampingan:5e6,litigasi:15e6};
const KPIPTS=[4,8,14,24,40];const TYPEF={kepatuhan:1,konsultasi:1,pendampingan:2.5,litigasi:5};
const QF={best:1,ok:.6,risky:.8,wrong:0};
const HOURS={kepatuhan:2,konsultasi:1,pendampingan:3,litigasi:4};
const SIDE=[
 {id:'artikel',n:'Menulis artikel pajak',ic:'✍️',base:0.4e6,rep:1,req:()=>true,reqT:'',d:'Reputasi +1; tiap 10 artikel jadi buku (royalti bulanan)'},
 {id:'konten',n:'Konten edukasi pajak (video/podcast)',ic:'🎙️',base:0.2e6,rep:1,req:s=>eff('KOM')>=15,reqT:'KOM 15',d:'Pengikut naik → pendapatan iklan bulanan'},
 {id:'mengajar',n:'Mengajar kelas Brevet',ic:'🧑‍🏫',base:1.5e6,rep:2,q:true,req:s=>s.certs.brevetC||s.certs.ukpA,reqT:'Brevet C atau UKP A',bg:'class'},
 {id:'seminar',n:'Pembicara seminar',ic:'🎤',base:6e6,rep:4,net:1,q:true,req:s=>s.rep>=60,reqT:'Reputasi 60',bg:'seminar'},
 {id:'dosen',n:'Dosen tamu pascasarjana',ic:'🎓',base:5e6,rep:3,q:true,req:s=>s.certs.s2,reqT:'S2',bg:'class'},
 {id:'saksi',n:'Saksi ahli di Pengadilan Pajak',ic:'⚖️',base:50e6,rep:10,q:true,req:s=>(s.certs.s3||pGradeI()>=4)&&eff('INT')>=30&&s.rep>=250,reqT:'S3/grade SS, INT 30, Reputasi 250',bg:'court'}];
const INSTR=[
 {s:'DEP',n:'Deposito bank',k:'dep',p:1,mu:0.045,vol:0,tax:'Bunga dikenai PPh final 20%',taxR:0.2},
 {s:'SBNR',n:'Obligasi Negara Ritel',k:'bond',p:1,mu:0.062,vol:0.02,tax:'Kupon dikenai PPh final 10%',taxR:0.1},
 {s:'RDPU',n:'Reksa Dana Pasar Uang',k:'fund',p:1000,mu:0.048,vol:0.01,tax:'Bagian laba reksa dana bukan objek PPh bagi pemegang unit'},
 {s:'BNSA',n:'Saham Bank Nusantara',k:'stock',p:5000,mu:0.1,vol:0.25,tax:'Jual: PPh final 0,1% dari nilai bruto'},
 {s:'TLRY',n:'Saham Telko Raya',k:'stock',p:3500,mu:0.07,vol:0.2,tax:'Jual: PPh final 0,1% dari nilai bruto'},
 {s:'TBJY',n:'Saham Tambang Jaya',k:'stock',p:2200,mu:0.08,vol:0.45,tax:'Jual: PPh final 0,1% dari nilai bruto'},
 {s:'EMAS',n:'Emas batangan (per gram)',k:'gold',p:1.5e6,mu:0.06,vol:0.14,tax:'Selisih harga beli-jual (spread) 3%'},
 {s:'KRP',n:'Kripton (aset kripto)',k:'crypto',p:9e8,mu:0.15,vol:0.8,tax:'Jual: PPh 22 final 0,21% via exchanger dalam negeri (PMK 50/2025)'},
 {s:'GRC',n:'Garudacoin (aset kripto)',k:'crypto',p:2500,mu:0,vol:1.2,tax:'Jual: PPh 22 final 0,21% via exchanger dalam negeri (PMK 50/2025)'}];
const NEWS=[
 {t:'Bank sentral memangkas suku bunga acuan',fx:{stock:0.04,bond:0.01,gold:0.01}},{t:'Harga komoditas tambang melonjak',fx:{TBJY:0.12}},
 {t:'Regulasi aset kripto diperketat di beberapa negara',fx:{crypto:-0.15}},{t:'Lembaga besar masuk ke pasar kripto',fx:{crypto:0.18}},
 {t:'Laba kuartalan bank melampaui ekspektasi',fx:{BNSA:0.07}},{t:'Ketegangan geopolitik meningkat',fx:{gold:0.05,stock:-0.04}},
 {t:'Operator telekomunikasi menang lelang frekuensi',fx:{TLRY:0.06}},{t:'Rupiah menguat tajam',fx:{gold:-0.03,stock:0.02}}];

/* ---------- NPC ---------- */
const NPC={
 ratna:{n:'Bu Ratna',role:'Partner, Nusantara Tax Advisory',look:{g:'f',hair:'hijab',hij:'#3f6e8c',skin:SKINS[2],eye:EYEC[0],suit:'#3d3a5c',tie:'#d4a373',glasses:true,age:'o',pin:true}},
 hartono:{n:'Pak Hartono',role:'Managing Partner',look:{g:'m',hair:'slick',hc:HAIRC[4],skin:SKINS[2],eye:EYEC[4],suit:'#1b1b1b',tie:'#8e44ad',age:'o',glasses:true}},
 ar:{n:'Pak Dimas',role:'Account Representative',look:{g:'m',hair:'short',hc:HAIRC[0],skin:SKINS[2],eye:EYEC[0],suit:'#2f5d8a',tie:'#f2c14e'}},
 pemeriksa:{n:'Bu Sekar',role:'Pemeriksa Pajak',look:{g:'f',hair:'bob',hc:HAIRC[0],skin:SKINS[1],eye:EYEC[0],suit:'#2f5d8a',tie:'#f2c14e',glasses:true}},
 penelaah:{n:'Pak Rudi',role:'Penelaah Keberatan',look:{g:'m',hair:'side',hc:HAIRC[1],skin:SKINS[3],eye:EYEC[0],suit:'#2f5d8a',tie:'#f2c14e',beard:true}},
 hakim:{n:'Hakim Ketua',role:'Ketua Majelis',look:{g:'m',hair:'slick',hc:HAIRC[4],skin:SKINS[2],eye:EYEC[4],suit:'#151515',tie:'#b3202c',age:'o',beard:true}},
 terbanding:{n:'Bu Laras',role:'Terbanding (DJP)',look:{g:'f',hair:'pony',hc:HAIRC[0],skin:SKINS[1],eye:EYEC[0],suit:'#1f3a5f',tie:'#f2c14e'}},
 tergugat:{n:'Pak Bowo',role:'Tergugat (DJP)',look:{g:'m',hair:'short',hc:HAIRC[1],skin:SKINS[3],eye:EYEC[0],suit:'#1f3a5f',tie:'#f2c14e',beard:true}},
 termohon:{n:'Pak Gunawan',role:'Termohon PK (DJP)',look:{g:'m',hair:'side',hc:HAIRC[0],skin:SKINS[2],eye:EYEC[0],suit:'#1f3a5f',tie:'#f2c14e',glasses:true}},
 kartika:{n:'Ibu Kartika',role:'Pejabat Berwenang Indonesia',look:{g:'f',hair:'hijab',hij:'#7a3b52',skin:SKINS[1],eye:EYEC[0],suit:'#22304f',tie:'#f2c14e',glasses:true}},
 ca_mitra:{n:'Mr. Lindqvist',role:'Pejabat Berwenang Negara Mitra',look:{g:'m',hair:'short',hc:HAIRC[3],skin:SKINS[0],eye:EYEC[1],suit:'#34495e',tie:'#2980b9',glasses:true}},
 arb_b:{n:'Ms. Duarte',role:'Kuasa Negara B',look:{g:'f',hair:'long',hc:HAIRC[0],skin:SKINS[2],eye:EYEC[0],suit:'#4a1f2b',tie:'#ffffff'}},
 arb_chair:{n:'Prof. Okafor',role:'Ketua Panel Arbitrase',look:{g:'m',hair:'short',hc:HAIRC[4],skin:SKINS[4],eye:EYEC[0],suit:'#2c2c2c',tie:'#d4af37',age:'o',glasses:true}},
 dosen_f:{n:'Dr. Maya',role:'Dosen',look:{g:'f',hair:'long',hc:HAIRC[2],skin:SKINS[1],eye:EYEC[2],suit:'#2e4057',tie:'#e07a5f',glasses:true}},
 dosen_m:{n:'Prof. Hadi',role:'Guru Besar',look:{g:'m',hair:'slick',hc:HAIRC[4],skin:SKINS[2],eye:EYEC[0],suit:'#4a3b2a',tie:'#2e86de',age:'o',glasses:true}},
 kevin:{n:'Kevin',role:'Headhunter',look:{g:'m',hair:'spiky',hc:HAIRC[3],skin:SKINS[1],eye:EYEC[1],suit:'#d35400',tie:'#2c3e50'}},
 sasha:{n:'Sasha',role:'Penasihat Investasi',look:{g:'f',hair:'bob',hc:HAIRC[6],skin:SKINS[1],eye:EYEC[3],suit:'#0b3d2e',tie:'#f2c14e'}}};
const NAMES_M=['Andi','Raka','Bima','Fajar','Yoga','Rizky','Hendra','Dimas','Teguh','Arif','Bagus','Reza','Galih','Ilham'],NAMES_F=['Sinta','Dewi','Putri','Nadia','Laras','Ayu','Wulan','Citra','Maya','Intan','Salsa','Tiara','Anisa','Rani'];
const CO1=['Sinar','Abadi','Mitra','Karya','Nusa','Prima','Sejahtera','Jaya','Makmur','Bintang','Cipta','Lestari','Samudra','Mega','Surya','Indo'],CO2=['Niaga','Logam','Pangan','Teknik','Kimia','Persada','Agung','Sentosa','Makmur','Utama','Digital','Energi'];
const FOR=['Orion','Helix','Kestrel','Nordwind','Sakura','Lumen','Vega','Atlas'];
function genLook(g){g=g||pick(['m','f']);const hs=g==='m'?pick(['spiky','side','short','slick']):pick(['long','bob','pony','hijab','bun']);
  return{g,hair:hs,hc:pick(HAIRC.slice(0,4)),hij:pick(['#5b7fa6','#7a3b52','#4f7c8a','#8a6d3b','#3d5a40']),skin:pick(SKINS),eye:pick(EYEC),suit:pick(['#2e3f66','#3d2b4f','#1f4e5f','#4a5d23','#5a4636','#2f2f4f','#7a1f2b','#34495e']),tie:pick(['#c0392b','#e67e22','#2980b9','#16a085','#f2c14e','#8e44ad']),glasses:Math.random()<.25,age:Math.random()<.15?'o':'y',beard:g==='m'&&Math.random()<.15};}
function coName(){return pick(['PT','PT','CV'])+' '+pick(CO1)+' '+pick(CO2);}

/* ---------- registry ---------- */
const CORE=JSON.parse(document.getElementById('pack-core').textContent);
const CORE2=JSON.parse(document.getElementById('pack-core2').textContent);
const CORE3=JSON.parse(document.getElementById('pack-core3').textContent);
const CORE31=JSON.parse(document.getElementById('pack-core31').textContent);
const CORE32=JSON.parse(document.getElementById('pack-core32').textContent);
const CORE33=JSON.parse(document.getElementById('pack-core33').textContent);
const CORE34=JSON.parse(document.getElementById('pack-core34').textContent);
const CORE35=JSON.parse(document.getElementById('pack-core35').textContent);
const CORE40=JSON.parse(document.getElementById('pack-core40').textContent);
const CORE50=JSON.parse(document.getElementById('pack-core50').textContent);
const CORE60=JSON.parse(document.getElementById('pack-core60').textContent);
let CASES=new Map(),TRIVIA=[],COMPL=[],ARCS=new Map(),TRIALS=new Map(),CODEX=[],REGS=new Map();
function buildRegistry(){CASES=new Map();TRIVIA=[];COMPL=[];ARCS=new Map();TRIALS=new Map();CODEX=[];REGS=new Map();const retired=new Set();
  for(const p of [CORE,CORE2,CORE3,CORE31,CORE32,CORE33,CORE34,CORE35,CORE40,CORE50,CORE60,...(S?S.packs:[])]){(p.regulations||[]).forEach(r=>REGS.set(r.id,r));
    (p.cases||[]).forEach(c=>{const pr=CASES.get(c.id);if(!pr||c.version>=pr.version)CASES.set(c.id,Object.assign({},c));});
    (p.trivia||[]).forEach(t=>TRIVIA.push(t));(p.compliance||[]).forEach(t=>COMPL.push(t));
    (p.npcs||[]).forEach(n=>{if(n&&n.id&&n.look)NPC[n.id]={n:n.n,role:n.role||'',look:n.look};});(p.arcs||[]).forEach(a=>ARCS.set(a.id,a));(p.trials||[]).forEach(a=>TRIALS.set(a.id,a));
    (p.codex||[]).forEach(x=>{const i=CODEX.findIndex(y=>y.id===x.id);if(i>=0)CODEX[i]=x;else CODEX.push(x);});(p.retire||[]).forEach(i=>retired.add(i));}
  for(const c of CASES.values()){const regs=c.regs||[];c._retired=retired.has(c.id)||(regs.length>0&&regs.every(r=>{const g=REGS.get(r);return g&&g.status==='dicabut'&&!g.replacedBy;}));}buildV3();buildV31();}
const activeCases=()=>[...CASES.values()].filter(c=>!c._retired&&(c.reviewStatus==='reviewed'||!!(S&&S.settings&&S.settings.dev)));
const progTrivia=id=>TRIVIA.filter(t=>t.program===id||(id==='cfa1'&&t.program==='cfa'));

/* ---------- state ---------- */
let S=null;
function newGame(o){return v3Fields({v:3,name:o.name,g:o.g,look:o.look,brand:null,track:'emp',rank:0,day:0,phase:'pagi',hours:0,eve:0,
 money:6e6,rep:0,xp:0,level:1,statPts:0,kpi:0,kpiYear:0,bonusM:0,incomeM:0,risk:0,
 stats:{ANL:6,TEL:6,KOM:6,KAR:6,INT:10,NET:4,STA:6},km:Object.fromEntries(TOPIC_KEYS.map(k=>[k,0])),certs:{},study:null,notes:[],examDue:null,cool:{},
 home:0,vehicle:-1,office:0,staff:[],pity:0,tasks:[],arcState:{},usedArc:{},usedTrial:{},
 hold:{},cost:{},prices:Object.fromEntries(INSTR.map(i=>[i.s,i.p])),hist:Object.fromEntries(INSTR.map(i=>[i.s,[i.p]])),news:[],
 side:{articles:0,followers:0,books:0},srs:{},tot:{tasks:0,best:0,earned:0},trophies:0,rivals:[{n:'Garuda Tax Partners',s:150,g:1.35},{n:'Nusantara & Co',s:120,g:1.45},{n:'Meridian Global',s:200,g:1.28},{n:'Atlas Fiscal',s:90,g:1.55}],
 packs:[],settings:{sound:true,dev:false},log:[],flags:{},mflags:{},age:22,nid:1,yrIncome:0,yrBest:0});}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));}catch(e){}}
function loadSave(){try{const t=localStorage.getItem(SAVE_KEY);if(t){const o=JSON.parse(t);if(o&&(o.v===2||o.v===3))return v3Fields(o);}}catch(e){}return null;}
function log(t){S.log.unshift(dateLabel()+' · '+t);S.log.length=Math.min(S.log.length,50);}

/* ---------- derived stats (point 7: stat terasa di gameplay) ---------- */
function eff(k){let v=S.stats[k]+(eqStats()[k]||0)+((S.buffs&&S.buffs.temp&&S.buffs.temp.day===S.day&&S.buffs.temp[k])||0);if(S.vehicle>=0){const b=VEH[S.vehicle].b;if(b[k])v+=b[k];}if(k==='STA')v+=HOMES[S.home].sta*2;return v;}
const prestige=()=>(S.vehicle>=0?VEH[S.vehicle].pr:0)+HOMES[S.home].pr+(S.track==='own'?OWN_OFF[S.office].pr+jobBonus('kebersihan'):S.rank*3);
const maxHours=()=>8+Math.floor(eff('STA')/15)+(S.flags.rested?1:0)+v3Hours();
const eveSlots=()=>isSat()?Math.min(8,5+Math.floor(eff('STA')/20)):Math.min(5,3+Math.floor(eff('STA')/25));
const hintsFor=()=>Math.floor(eff('ANL')/12)+tr('hint')+icTopicHint();
const checksFor=()=>1+Math.floor(eff('TEL')/20)+tr('check')+jobBonus('admin')+jobBonus('itcheck');
const patienceFor=()=>2+Math.floor(eff('KOM')/15)+tr('patience')+(S.buffs.patience||0)+jobBonus('legalP');
const heartsFor=()=>3+Math.floor(eff('KOM')/20)+tr('heart')+(S.buffs.heart||0)+jobBonus('legalH')+jobBonus('ob');
const firasatFor=()=>Math.floor(eff('ANL')/15)+tr('firasat');
const feeMult=()=>(1+eff('KAR')/200)*(1+prestige()/1000)*(S.certs.cgma?1.05:1)*(isSeason()?1.2:1)*traitFee()*(S.track==='own'?marketingMult()*(spActive('teguh')?1.05:1):1);
function pGradeI(){let m=-1;for(const k in S.certs)m=Math.max(m,gI(CERT_GRADE[k]||'C'));return Math.max(0,m);}
function pGrade(){const i=pGradeI();const n=Object.keys(S.certs).filter(k=>gI(CERT_GRADE[k])===i).length;return{g:GRADES[i],st:Math.max(1,Math.min(5,n))};}
function learnMult(t){let m=1;const L=TOPICS[t].lvl;if(S.certs.brevetAB&&L==='A')m*=1.2;if(S.certs.brevetC&&L==='C')m*=1.2;if(S.certs.ca&&t==='akuntansi')m*=1.3;
  if(S.certs.acca&&(t==='akuntansi'||L==='C'))m*=1.2;if(S.certs.adit&&(L==='C'||t==='adv_global'))m*=1.5;if(S.certs.s2)m*=1.1;return m*(1+0.1*tr('km'));}
function addKM(t,acc){const k0=S.km[t];const d=acc>=0?6*acc*(1-k0/120)*learnMult(t):-2;S.km[t]=clamp(k0+d,0,100);return d;}
const avgKM=L=>LVL_TOPICS[L].reduce((a,t)=>a+S.km[t],0)/LVL_TOPICS[L].length;
const xpNeed=l=>Math.round(40*Math.pow(l,1.35));
function addXP(x){S.xp+=x;let up=0;while(S.xp>=xpNeed(S.level)){S.xp-=xpNeed(S.level);S.level++;S.statPts+=3;up++;}return up;}

/* ---------- staff ---------- */
const SRANGE={C:[8,22],B:[18,34],A:[30,48],S:[45,64],SS:[60,80]},SCAP={C:40,B:55,A:70,S:85,SS:99},SSAL={C:5e6,B:9e6,A:18e6,S:40e6,SS:90e6};
function genStaff(g,assigned){const gg=pick(['m','f']);const st={};['ANL','TEL','KOM','KAR','INT','NET','STA'].forEach(k=>st[k]=ri(...SRANGE[g]));
  return{id:S.nid++,name:pick(gg==='m'?NAMES_M:NAMES_F)+' '+String.fromCharCode(65+ri(0,25))+'.',g:gg,look:genLook(gg),grade:g,lv:1,xp:0,stats:st,salary:SSAL[g],hired:S.day,assigned:!!assigned,busy:false};}
function staffGain(st,x){x=Math.round(x*(spActive('jo')?1.5:1));st.xp+=x;let up=0;while(st.lv<5&&st.xp>=100*st.lv){st.xp-=100*st.lv;st.lv++;up++;for(const k in st.stats)st.stats[k]=Math.min(SCAP[st.grade],st.stats[k]+ri(1,3));st.salary=Math.round(SSAL[st.grade]*(1+0.1*(st.lv-1)));}return up;}
function staffChance(st,t){const k=t.type==='kepatuhan'?'TEL':'ANL';return clamp(0.35+st.stats[k]/100*0.6+0.08*(gI(st.grade)-gI(t.grade))+(t.type==='kepatuhan'&&spActive('maya')?0.1:0),0.25,0.97);}
function rollGrade(){if(S.pity>=29){S.pity=0;return Math.random()<.15?'SS':'S';}
  const boost=Math.min(14,(eff('KAR')+eff('NET'))/25+prestige()/120+2*(jobGrade('hr')+1));const w=[55-boost,28,12+boost*.6,4.5+boost*.32,0.5+boost*.08];
  let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;for(;i<5;i++){if(r<w[i])break;r-=w[i];}i=Math.min(i,4);if(i>=3)S.pity=0;else S.pity++;return GRADES[i];}
function syncTeam(){if(S.track!=='emp')return;const need=RANKS[S.rank].team;const cur=S.staff.slice().sort((a,b)=>gI(b.grade)-gI(a.grade));const sorted=need.slice().sort((a,b)=>gI(b)-gI(a));
  const out=[];sorted.forEach(g=>{const i=cur.findIndex(s=>gI(s.grade)>=gI(g));if(i>=0)out.push(cur.splice(i,1)[0]);else out.push(genStaff(g,true));});S.staff=out;}

/* ---------- tasks ---------- */
const TPL={unifikasi:{n:'SPT Masa PPh Unifikasi',g:'C',topic:'pph_potput',cats:[{id:'p23',n:'PPh 23 · 2%',r:.02},{id:'p23b',n:'PPh 23 · 15%',r:.15},{id:'p42',n:'PPh 4(2) final',r:.10},{id:'p15',n:'PPh 15',r:.012},{id:'p22',n:'PPh 22',r:.015},{id:'p26',n:'PPh 26',r:.20},{id:'no',n:'Tidak dipotong',r:0}]},
 pph21:{n:'SPT Masa PPh 21/26',g:'C',topic:'pph_potput',cats:[{id:'tetap',n:'Pegawai tetap · TER bulanan'},{id:'harian',n:'Tidak tetap/harian · TER harian'},{id:'bp',n:'Bukan pegawai · Ps 17 × 50% bruto'},{id:'fin',n:'PPh 21 final'},{id:'p26',n:'PPh 26 (WPLN)'},{id:'no',n:'Tidak dipotong'}]},
 op:{n:'SPT Tahunan PPh OP',g:'C',topic:'pph_op',cats:[{id:'net',n:'Tarif umum'},{id:'fin',n:'PPh final'},{id:'no',n:'Bukan objek'},{id:'krd',n:'Kredit pajak'}]},
 ppn:{n:'SPT Masa PPN',g:'B',topic:'ppn',cats:[{id:'pk',n:'PK · 12% × DPP 11/12',r:.11},{id:'pk0',n:'Ekspor · 0%',r:0},{id:'pmk',n:'PM dikreditkan',r:.11},{id:'pmx',n:'PM tidak dikreditkan',r:0}]},
 badan:{n:'SPT Tahunan PPh Badan',g:'A',topic:'pph_badan',cats:[{id:'pos',n:'Penyesuaian fiskal positif'},{id:'neg',n:'Penyesuaian fiskal negatif'},{id:'nil',n:'Tanpa penyesuaian fiskal'}]},
 badande:{n:'SPT Tahunan PPh Badan — Reviu Biaya DE/NDE',g:'B',topic:'pph_badan',cats:[{id:'de',n:'Deductible'},{id:'nde',n:'Non-deductible · penyesuaian fiskal +'},{id:'kap',n:'Kapitalisasi · susut/amortisasi'}]},
 tp:{n:'Dokumen Transfer Pricing',g:'S',topic:'pph_badan_intl',cats:[{id:'mf',n:'Master File'},{id:'lf',n:'Local File'},{id:'cb',n:'CbCR'}]},
 meterai:{n:'Reviu Bea Meterai Dokumen',g:'C',topic:'bea_meterai',noscale:true,cats:[{id:'bm',n:'Terutang · Rp10.000',r:0,fix:10000},{id:'nb',n:'Bukan objek',r:0,fix:0},{id:'dk',n:'Dikecualikan',r:0,fix:0},{id:'pk',n:'Pemeteraian kemudian',r:0,fix:10000}]},
 pph22:{n:'SPT Masa PPh Unifikasi — Pemungut PPh 22 (BUMN)',g:'B',topic:'pph_potput',noscale:true,bumn:true,cats:[{id:'p22',n:'PPh 22 · 1,5%',r:.015},{id:'x22',n:'Dikecualikan PPh 22',r:0},{id:'p23',n:'PPh 23 · 2% (jasa)',r:.02}]},
 ppnfas:{n:'Reviu Fasilitas PPN',g:'B',topic:'ppn',cats:[{id:'kena',n:'Terutang PPN · efektif 11%',r:.11},{id:'bebas',n:'Dibebaskan PPN',r:0},{id:'tdk',n:'Tidak dikenai PPN',r:0}]},
 ppnbt:{n:'Reviu PPN Besaran Tertentu & Nilai Lain',g:'A',topic:'ppn',cats:[{id:'umum',n:'Tarif umum 12% × 11/12'},{id:'bt',n:'Besaran tertentu'},{id:'nl',n:'DPP nilai lain khusus'},{id:'bebas',n:'Dibebaskan'},{id:'tdk',n:'Tidak dikenai PPN'}]}};
function canPend(){return S.track==='own'||S.rank>=3;}
function canLit(kind){if(!S.certs.kuasa&&['banding','gugatan','pk'].includes(kind))return false;if(['apa','map'].includes(kind)&&!(S.certs.adit||S.certs.llm))return false;if(kind==='arbitrase'&&!S.certs.llm)return false;return S.track==='own'||S.rank>=6;}
function taskGrades(){if(S.track==='emp')return RANKS[S.rank].grades;const top=Math.max(pGradeI(),Math.min(4,Math.floor(S.rep/120)));const out=[GRADES[top]];if(top>0)out.push(GRADES[top-1]);if(top>1)out.push(GRADES[top-2]);return out;}
function genTasks(){const open=S.tasks.filter(t=>!t.done);let n;
  if(S.track==='emp')n=3+Math.min(3,Math.floor(S.rank/2))+(isSeason()?1:0);else n=Math.min(2+Math.floor(S.rep/50)+Math.floor(eff('NET')/25)+(isSeason()?1:0),2+S.staff.length+Math.floor(S.staff.length/2))+jobBonus('resepsionis');
  n=Math.max(1,Math.min(n,9-open.length));const made=[];
  for(let i=0;i<n;i++){const w=[['kepatuhan',45],['konsultasi',40]];
    if(canPend()&&!S.tasks.some(t=>!t.done&&t.type==='pendampingan'))w.push(['pendampingan',14]);
    const lits=[...TRIALS.values()].filter(tr=>canLit(tr.kind)&&(S.usedTrial[tr.id]||-99)<S.day-30);if(lits.length&&!S.tasks.some(t=>!t.done&&t.type==='litigasi'))w.push(['litigasi',10]);
    let r=Math.random()*w.reduce((a,b)=>a+b[1],0),ty=w[0][0];for(const x of w){if(r<x[1]){ty=x[0];break;}r-=x[1];}
    const t=makeTask(ty);if(t){S.tasks.push(t);made.push(t);}}
  partnerTasks(made);return made;}
function makeTask(type){const gs=taskGrades();let g=pick(gs);const stars=ri(1,5);const id=S.nid++;
  if(type==='kepatuhan'){const ok=Object.keys(TPL).filter(k=>gI(TPL[k].g)<=gI(g));let tk=pick(ok);if(isSeason()&&Math.random()<.5)tk=ok.includes('badan')&&dp(S.day).month===3?'badan':'op';
    const pool=COMPL.filter(c=>c.template===tk);if(pool.length<4)return null;const n=ri(5,Math.min(7,pool.length));const sc=TPL[tk].noscale?1:Math.pow(GMULT[gI(g)],0.5);
    const items=shuffle(pool.slice()).slice(0,n).map(c=>({t:c.t.replace('{V}',pick(CO1)+' '+pick(CO2)).replace('{F}',pick(FOR)).replace('{P}',pick(NAMES_M)).replace('{CITY}',pick(CITY)),c:c.c,why:c.why,r:c.r,fix:c.fix,amt:c.min?Math.round(rnd(c.min,c.max)*sc/1e5)*1e5:0}));
    const cl=TPL[tk].bumn?{name:'PT '+pick(BUMN1)+' '+pick(BUMN2)+' (Persero)',kind:'BUMN',sector:pick(SECT)}:{name:coName(),kind:'Badan',sector:pick(['Manufaktur','Distribusi','Jasa','Ritel','Konstruksi','Teknologi'])};if(tk==='op'){const gg=pick(['m','f']);cl.name=(gg==='m'?'Pak ':'Bu ')+pick(gg==='m'?NAMES_M:NAMES_F);cl.kind='Orang pribadi';cl.g=gg;}
    return{id,type,grade:g,stars,title:TPL[tk].n,client:cl,look:genLook(cl.g),hours:Math.max(0.5,HOURS.kepatuhan-(eff('TEL')>=40?0.5:0)-(jobGrade('it')>=0?0.5:0)),due:S.day+ri(2,4),data:{tpl:tk,items,period:MONTHS[(dp(S.day).month+11)%12]}};}
  if(type==='konsultasi'){let c=null;if(TEMPLATES.size&&Math.random()<0.75)c=genForGrade(g);if(!c)c=pickCase(g);if(!c)return null;g=c.gen?g:tierGrade(c.tier);const ttl=(c.gen?(TOPICS[c.topic]||{n:''}).n+' · ':'')+c.question;return{id,type,grade:g,stars:c.difficulty,title:ttl.length>64?ttl.slice(0,61)+'…':ttl,client:c.client||{name:coName(),kind:'Badan',sector:''},look:genLook(c.client&&c.client.g),hours:HOURS.konsultasi,due:S.day+ri(1,2),data:c.gen?{caseId:c.id,gcase:c}:{caseId:c.id}};}
  if(type==='pendampingan'){const arcs=[...ARCS.values()].filter(a=>(S.usedArc[a.id]||-99)<S.day-30&&gI(a.grade)<=Math.max(gI(g),pGradeI()+1));if(!arcs.length)return null;const a=pick(arcs);S.usedArc[a.id]=S.day;
    S.arcState[a.id]={stage:0,carried:[],settled:0,saved:0};return{id,type,grade:a.grade,stars:a.stars,title:a.title+' · '+a.stages[0].name,client:a.client,look:genLook(),hours:HOURS.pendampingan,due:S.day+3,data:{arcId:a.id,stage:0}};}
  if(type==='litigasi'){const trs=[...TRIALS.values()].filter(tr=>canLit(tr.kind)&&(S.usedTrial[tr.id]||-99)<S.day-30);if(!trs.length)return null;const tr=pick(trs);S.usedTrial[tr.id]=S.day;
    return{id,type,grade:tr.grade,stars:tr.stars,title:tr.title,client:tr.client,look:genLook(),hours:HOURS.litigasi,due:S.day+4,data:{trialId:tr.id}};}
  return null;}
function pickCase(g){const tiers=GRADE_TIERS[g];let pool=activeCases().filter(c=>tiers.includes(c.tier)&&c.type!=='review'&&!S.tasks.some(t=>!t.done&&t.data.caseId===c.id)&&!(S.srs[c.id]&&S.srs[c.id].last>=S.day-6&&!(S.srs[c.id].due<=S.day)));if(!pool.length)pool=activeCases().filter(c=>c.tier<=tiers[tiers.length-1]);if(!pool.length)return null;
  const due=pool.filter(c=>S.srs[c.id]&&S.srs[c.id].due<=S.day);if(due.length&&Math.random()<.35)return pick(due);
  const un=pool.filter(c=>!S.srs[c.id]);if(un.length)return pick(un);pool.sort((a,b)=>(S.srs[a.id].last||0)-(S.srs[b.id].last||0));return pick(pool.slice(0,Math.max(1,Math.ceil(pool.length/2))));}
function srsUpdate(id,q){if(typeof id==='string'&&id.indexOf('g:')===0){tplNote(id.split(':')[1],q==='best');return;}const sr=S.srs[id]||{box:0,n:0};sr.n++;sr.last=S.day;const IV=[0,1,3,7,14,30];if(q==='best'){sr.box=Math.min(5,sr.box+1);sr.due=S.day+IV[sr.box];}else if(q==='ok'){sr.box=Math.max(1,sr.box);sr.due=S.day+2;}else{sr.box=1;sr.due=S.day+1;}S.srs[id]=sr;}
function payout(t,q,viaStaff){const gi=gI(t.grade);const qf=QF[q];let money=0,kpi=0;const tf=TYPEF[t.type];
  if(S.track==='emp'){money=Math.round(BONUS[t.type]*GMULT[gi]*qf*(0.9+0.05*t.stars)*(isSeason()?1.2:1)*(viaStaff?0.6:1)*traitFee()/1000)*1000;S.bonusM+=money;
    kpi=Math.round(KPIPTS[gi]*tf*({best:1,ok:.6,risky:.3,wrong:0}[q])*(viaStaff?0.6:1));S.kpi+=kpi;S.kpiYear+=kpi;}
  else{money=Math.round(FEE[t.type]*GMULT[gi]*qf*(0.9+0.05*t.stars)*feeMult()*(t.feeX||1)*specTopicMult(t)/1000)*1000;const comm=t.partner?Math.round(money*partnerComm(t.partner)):0;if(comm){S.commM=(S.commM||0)+comm;icEarn(t.partner,comm);}S.money+=money-comm;S.incomeM+=money;S.yrIncome+=money;}
  let rep=q==='best'?1+gi:q==='ok'?1:q==='wrong'?(S.track==='own'?-2:-1):0;if(viaStaff&&rep>0)rep=Math.ceil(rep/2);if(S.certs.s3&&rep>0)rep=Math.round(rep*1.2);S.rep=Math.max(0,S.rep+rep);
  if(q==='risky')S.risk+=8;const xp=viaStaff?0:Math.round(8*(gi+1)*tf*(qf||0.25)*(1+0.1*tr('xp')));const up=addXP(xp);
  S.tot.tasks++;if(q==='best'){S.tot.best++;S.yrBest++;}S.tot.earned+=money;return{money,kpi,rep,xp,up};}
/* ---------- invest ---------- */
function marketTick(){const dt=1/DPY*2.5;let nw=null;if(Math.random()<.18){nw=pick(NEWS);S.news.unshift(dateLabel()+' · '+nw.t);S.news.length=Math.min(8,S.news.length);}
  for(const i of INSTR){let p=S.prices[i.s];if(i.vol>0){p*=Math.exp((i.mu-i.vol*i.vol/2)*dt+i.vol*Math.sqrt(dt)*gauss());if(nw){const f=nw.fx[i.s]!=null?nw.fx[i.s]:nw.fx[i.k];if(f)p*=1+f;}}
    else p=i.p;p=Math.max(p,i.p*0.02);S.prices[i.s]=p;const h=S.hist[i.s];h.push(p);if(h.length>40)h.shift();
    if((i.k==='dep'||i.k==='bond')&&S.hold[i.s]){const inc=S.hold[i.s]*p*i.mu/DPY*(1-i.taxR);S.money+=inc;S.flags.intM=(S.flags.intM||0)+inc;}}}
const portfolio=()=>INSTR.reduce((a,i)=>a+(S.hold[i.s]||0)*S.prices[i.s],0);

function pph17(pkp){const L=[[60e6,.05],[250e6,.15],[500e6,.25],[5e9,.30],[Infinity,.35]];let t=0,prev=0;for(const[cap,r]of L){if(pkp>prev){t+=(Math.min(pkp,cap)-prev)*r;}prev=cap;}return Math.max(0,t);}
