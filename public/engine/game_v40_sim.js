/* ===================== Ledger & Legacy v4.0 — Menu ke-15: Simulasi (coba semua mini-game tanpa memengaruhi save) ===================== */
const SIMS=[
 {g:'⚔️ Sengketa pajak',items:[
  {k:'sp2dk',ic:'📨',n:'SP2DK',d:'Boss battle tanggapan tertulis & pembahasan dengan Account Representative (PMK 111/2025).',run:()=>simD(()=>newDispute('sp2dk',{grade:'B'}))},
  {k:'periksa',ic:'🔎',n:'Pemeriksaan',d:'SP2, peminjaman dokumen, Pembahasan Temuan Sementara, PAHP & Tim QA (PMK 15/2025).',run:()=>simD(()=>newDispute('periksa',{grade:'A'}))},
  {k:'keberatan',ic:'📮',n:'Keberatan',d:'Syarat formal Pasal 25 KUP lalu battle melawan penelaah keberatan.',run:()=>simD(()=>newDispute('keberatan',{grade:'A'}))},
  {k:'banding',ic:'⚖️',n:'Banding & persidangan',d:'Surat Banding → SUB & Surat Bantahan → sidang Majelis → putusan.',run:()=>simD(()=>newDispute('banding',{grade:'A'}))},
  {k:'gugatan',ic:'📜',n:'Gugatan',d:'Gugatan atas penagihan/prosedur di Pengadilan Pajak.',run:()=>simD(()=>newDispute('gugatan',{grade:'A'}))},
  {k:'pk',ic:'🏛️',n:'Peninjauan Kembali',d:'Memori PK ke Mahkamah Agung (alasan Pasal 91 UU 14/2002).',run:()=>simD(()=>newTaxPK())},
  {k:'map',ic:'🌐',n:'MAP',d:'Prosedur Persetujuan Bersama antarotoritas (PMK 172/2023).',run:()=>simD(()=>newMAP())},
  {k:'apa',ic:'🤝',n:'APA',d:'Advance Pricing Agreement: kelayakan, pengujian, perundingan.',run:()=>simD(()=>newAPA())},
  {k:'ahli',ic:'🧑‍⚖️',n:'Saksi ahli',d:'Sidang keterangan ahli: kompetensi, independensi, dan pendapat.',run:()=>simAhli()}]},
 {g:'⚓ Sengketa kepabeanan',items:[
  {k:'inp',ic:'📦',n:'Penelitian dokumen (INP/DNP)',d:'Nilai pabean & tarif diragukan pejabat; jawab dengan DNP.',run:()=>simD(()=>newBCDispute('inp',{grade:'B'}))},
  {k:'auditbc',ic:'🧾',n:'Audit kepabeanan',d:'Tanggapan DTS & Pembahasan Akhir bersama Tim Penelaahan (PMK 114/2024).',run:()=>simD(()=>newBCDispute('audit',{grade:'A'}))},
  {k:'kbrbc',ic:'📮',n:'Keberatan kepabeanan',d:'Syarat formal (60 hari, jaminan) lalu battle melawan penelaah DJBC.',run:()=>simD(()=>newBCDispute('kbr',{grade:'A'}))},
  {k:'bandingbc',ic:'⚖️',n:'Banding kepabeanan',d:'Surat Banding (Pasal 95 UU Kepabeanan) sampai putusan Pengadilan Pajak.',run:()=>simD(()=>newBCDispute('banding',{grade:'A'}))}]},
 {g:'🗂️ Pekerjaan harian',items:[
  {k:'kep',ic:'🧾',n:'Kepatuhan SPT',d:'Klasifikasi baris SPT (Unifikasi, PPh 21, PPN, Bea Meterai, dll.).',run:()=>simTask('kepatuhan')},
  {k:'kon',ic:'💼',n:'Konsultasi klien',d:'Kasus generator dengan angka & klien baru setiap kali.',run:()=>simTask('konsultasi')},
  {k:'biz',ic:'🏢',n:'Item kerja badan usaha',d:'Asersi audit, opini, penilaian, PPh 22 impor, KPBPB, jurnal, penyusutan.',run:()=>simBiz()}]},
 {g:'🎯 Mini-game',items:[
  {k:'blitz',ic:'⚡',n:'Cerdas cermat kilat',d:'Benar/salah secepat mungkin dalam 40 detik.',run:()=>simMini('blitz')},
  {k:'memory',ic:'🧠',n:'Memori tarif & tenggat',d:'Pasangkan istilah dengan tarif/tenggatnya.',run:()=>simMini('memory')},
  {k:'sortir',ic:'🗃️',n:'Sortir kilat',d:'Pilah transaksi ke kategori pajak yang tepat.',run:()=>simMini('sortir')},
  {k:'calc',ic:'🧮',n:'Hitung cepat',d:'Hitung PPh/PPN dengan cepat.',run:()=>simMini('calc')}]},
 {g:'🎓 Belajar & karier',items:[
  {k:'kelas',ic:'📘',n:'Kelas malam',d:'Satu pertemuan Brevet A & B lengkap dengan dosen dan latihan.',run:()=>simClass()},
  {k:'ujian',ic:'📝',n:'Ujian sertifikasi (10 soal)',d:'Cuplikan ujian dengan soal generator lintas topik.',run:()=>simExam()},
  {k:'job',ic:'🔎',n:'Wawancara kerja',d:'Melamar lowongan dan menjawab 3 soal wawancara.',run:()=>simJob()},
  {k:'seminar',ic:'🎤',n:'Seminar & tanya jawab',d:'Tampil di seminar lalu menjawab pertanyaan peserta.',run:()=>simSeminar()}]},
 {g:'✨ Pertunjukan',items:[
  {k:'anim',ic:'🎬',n:'Galeri animasi kegiatan',d:'Lihat animasi bekerja, belajar, olahraga, istirahat, dan lainnya.',run:()=>simAnim()},
  {k:'rarity',ic:'🌈',n:'Kartu rarity Mythic',d:'Efek pembukaan karakter/perabot langka.',run:()=>{simStart('rarity');rarReveal(5,()=>simEnd());}},
  {k:'home',ic:'🏠',n:'Pulang ke rumah',d:'Animasi berjalan masuk rumah dengan perabot terpasang (contoh rumah mewah).',run:()=>simHome()}]}];
MENUS.sim=function(){S.flags.simSeen=1;save();sceneLobby('smile');
  P('<div class="box"><h3><span>🎮 Simulasi</span><span class="mut">mode coba</span></h3><div class="mut">Coba semua fitur seru tanpa harus menunggu terbuka di karier. Simulasi memakai karakter sementara dengan izin & sertifikat lengkap; <b>uang, stat, tugas, dan progres dikembalikan</b> begitu simulasi selesai.</div></div>'+
    SIMS.map(G=>'<div class="box"><h3>'+G.g+'</h3>'+G.items.map(x=>'<button class="opt" data-sim="'+x.k+'"><b>'+x.ic+'</b>'+esc(x.n)+'<br><span class="mut">'+esc(x.d)+'</span></button>').join('')+'</div>').join('')+
    '<button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-sim]',e=>{const it=SIMS.flatMap(g=>g.items).find(x=>x.k===e.dataset.sim);if(!it)return;try{it.run();}catch(err){console.error(err);if(SIM)simEnd();toast('Simulasi gagal dimulai: '+err.message);}});};
/* ---------- sandbox ---------- */
const _wST=window.setTimeout,_wSI=window.setInterval,_wCT=window.clearTimeout,_wCI=window.clearInterval;
function simTimers(on){if(on){const T=new Set(),I=new Set();SIM.T=T;SIM.I=I;window.setTimeout=function(fn,ms,...a){const id=_wST(function(){T.delete(id);if(typeof fn==='function')fn.apply(this,a);},ms);T.add(id);return id;};window.setInterval=function(fn,ms,...a){const id=_wSI(fn,ms,...a);I.add(id);return id;};}
  else{window.setTimeout=_wST;window.setInterval=_wSI;}}
function simStart(key){if(SIM)return;SIM={bak:JSON.stringify(S),key};simTimers(true);S.phase='kerja';S.hours=99;S.eve=8;S.money=Math.max(S.money||0,5e9);S.rep=Math.max(S.rep||0,250);
  ['ukpA','ukpB','ukpC','asosiasi','kuasa','kuasabc','ahlikpb','sh','upa','advokat','s2','s3','adit','llm','brevetAB','brevetC','ca','cpaid'].forEach(c=>S.certs[c]=true);
  if(S.track==='emp')S.rank=Math.max(S.rank||0,6);S.stats=S.stats||{};STAT8.forEach(k=>{S.stats[k]=Math.max(S.stats[k]||0,45);});S.flags.simBanner=1;simBanner(true);}
function simBanner(on){let b=document.getElementById('simb40');if(!on){if(b)b.remove();return;}if(!b){b=document.createElement('div');b.id='simb40';b.innerHTML='🎮 MODE SIMULASI — progres tidak disimpan <button id="simx">Keluar</button>';document.body.appendChild(b);b.querySelector('#simx').onclick=()=>simEnd();}}
function simEnd(){if(!SIM)return;const bak=SIM.bak;const TT=SIM.T,II=SIM.I;SIM=null;simTimers(false);if(TT)TT.forEach(id=>_wCT(id));if(II)II.forEach(id=>_wCI(id));['actfx40','rrv'].forEach(i=>{const el=document.getElementById(i);if(el)el.remove();});$('#fx').innerHTML='';simBanner(false);try{closeModal();}catch(e){}try{if(typeof bcDomOn==='function')bcDomOn(false);}catch(e){}
  try{clearInterval(QT);}catch(e){}if(typeof voiceStop==='function')voiceStop();$('#dlg').classList.add('hidden');DLG=null;$('#stage').onclick=null;$('#panel').classList.remove('lock');
  try{S=v3Fields(JSON.parse(bak));}catch(e){S=v3Fields(JSON.parse(bak));}if(typeof ENT_VIEW!=='undefined')ENT_VIEW=null;S.flags.simSeen=1;buildRegistry();save();hud();toast('🎮 Simulasi selesai — progresmu tetap seperti semula');MENUS.sim();}
function simFlushQ(D){if(!S.dspQ)return;S.dspQ.forEach(q=>{if(q.id===D.id)q.day=S.day;});dFlush();}
function simNext(){if(!SIM)return false;const id=SIM.dsp;const D=id&&S.dsp[id];if(D){simFlushQ(D);const t=S.tasks.find(x=>!x.done&&x.data&&x.data.dsp===id);if(t){const nm=STG[t.data.stage]?STG[t.data.stage].n:'tahap berikutnya';
      P('<div class="box"><h3>🎮 Simulasi · '+esc(D.client.name)+'</h3>'+dHead(D)+'<p>Tahap berikutnya sudah tersedia: <b>'+esc(nm)+'</b>.</p><button class="btn gold" id="sn" style="width:100%">▶ Lanjut</button><button class="btn ghost" id="se" style="width:100%">Selesai simulasi</button></div>');on('#sn',()=>{S.hours=99;dRun(t);});on('#se',simEnd);return true;}}
  simEnd();return true;}
function simD(fn){if(!SIM)simStart('d');const t=typeof fn==='function'?fn():fn;if(!t){simEnd();toast('Tidak ada kasus yang cocok untuk disimulasikan');return;}const D=S.dsp[t.data.dsp];SIM.dsp=D?D.id:null;S.tasks.push(t);S.hours=99;dRun(t);}
function simTask(type){simStart(type);const t=makeTask(type);if(!t){simEnd();return toast('Tidak ada tugas yang cocok');}S.tasks.push(t);S.hours=99;doTask(t);}
function simBiz(){simStart('biz');const tk=pick(['audit','opini','nilai','pabean','kpbpb','jurnal','susut']);const t=typeof kepTask==='function'?kepTask(tk,'B'):null;if(!t){simEnd();return toast('Template tidak tersedia');}S.tasks.push(t);S.hours=99;doTask(t);}
function simMini(g){simStart(g);S.phase='malam';runMini(g,()=>simEnd());}
function simClass(){simStart('kelas');S.phase='malam';const p=PROGRAMS.find(x=>x.id==='brevetAB');S.study={id:p.id,i:ri(0,10),exam:false,n:progN40(p.id),n40:1,cday:-1,cn:0};classDay(()=>simEnd());}
function simExam(){simStart('ujian');const items=genItems(['kup_pp','pph_op','pph_potput','ppn','pph_badan','pbb_p5l','kepabeanan'],10,2);sceneClass('SIMULASI UJIAN');setChars([{w:'dosen_m',ex:'smile'}]);v3Quiz({title:'Simulasi ujian sertifikasi',sub:'10 soal lintas topik',items,penalty:false},()=>simEnd());}
function simJob(){simStart('job');S.track='emp';S.phase='malam';S.eve=5;const L=jobGen();const j=(L||[]).find(x=>!jobLock(x))||(L||[])[0];if(!j){simEnd();return toast('Tidak ada lowongan');}j.g=j.g||'C';jobApply(Object.assign({},j,{g:'C'}));}
function simSeminar(){simStart('seminar');S.phase='malam';S.eve=5;doEve('sj_seminar');}
function simAhli(){simStart('ahli');const D={id:'d'+(S.nid++),kind:'saksi',client:{name:coName(),kind:'Badan',kk:'badan'},grade:'S',F:[],stage:'ahli',look:genLook(),evx:{},given:{},saved:0,paid:0,start:S.day,topic:pick(['pph_badan_intl','pajak_intl','ppn','kup_pp']),amt:Math.round(rnd(20e9,300e9)/1e9)*1e9,from:'Panitera Pengadilan Pajak'};S.dsp[D.id]=D;const t=dTask(D,3);simD(t);}
function simAnim(){simStart('anim');const ks=['commute','work','meet','court','study','class','read','gym','eat','social','network','teach','write','invest','shop','rest','sleep','celebrate'];let i=0;
  P('<div class="box"><h3>🎬 Galeri animasi kegiatan</h3><div class="mut" id="ag">Memutar…</div><button class="btn ghost" id="se" style="width:100%;margin-top:8px">Selesai</button></div>');on('#se',simEnd);
  const step=()=>{if(!SIM||SIM.key!=='anim')return;if(i>=ks.length){const el=$('#ag');if(el)el.textContent='Selesai. Tekan Selesai untuk kembali.';return;}const k=ks[i++];const el=$('#ag');if(el)el.textContent=(i)+'/'+ks.length+' · '+ACT[k].cap;actFX(k,{force:true,ms:1500});setTimeout(step,1750);};step();}
function simHome(){simStart('home');S.home=Math.max(S.home,4);const cats=Object.keys(FCAT).filter(c=>FCAT[c].home<=S.home);cats.forEach((c,i)=>{const r=Math.min(5,1+(i%5));const u=S.nid++;S.home40.inv.push({u,id:'fn_'+c+'_'+r});S.home40.place[c]=u;});
  HOME_IN=false;WALK_PEND=true;sceneLobby('smile');P('<div class="box"><h3>🏠 Pulang ke rumah</h3><div class="mut">Contoh '+esc(HOMES[S.home].n)+' dengan '+cats.length+' perabot terpasang (Uncommon–Mythic). Perabot Epic ke atas berpendar.</div><button class="btn" id="again" style="width:100%">↻ Ulangi animasi</button><button class="btn ghost" id="se" style="width:100%">Selesai</button></div>');
  on('#again',()=>{HOME_IN=false;WALK_PEND=true;sceneLobby('smile');});on('#se',simEnd);}
/* navigasi selama simulasi */
(function simNav(){const wrap=(name,fn)=>{const o=window[name];window[name]=function(){if(SIM&&fn.apply(this,arguments)!==false)return;return o.apply(this,arguments);};};
  wrap('office',()=>{simNext();});wrap('lobby',()=>{if(SIM.key==='home'||SIM.key==='anim')return false;simEnd();});wrap('evening',()=>{simEnd();});wrap('indoor',()=>{simEnd();});wrap('outdoorMap',()=>{simEnd();});
  const mq=MENUS.quest;MENUS.quest=function(){if(SIM){simEnd();return;}return mq.apply(this,arguments);};})();
(function simCSS(){const st=document.createElement('style');st.textContent='#simb40{position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:9999;background:linear-gradient(90deg,#7c3aed,#db2777);color:#fff;font-weight:900;font-size:12px;padding:4px 10px;border-radius:0 0 12px 12px;box-shadow:0 4px 14px #0008}#simb40 button{margin-left:8px;background:#fff;color:#7c3aed;border:0;border-radius:8px;font-weight:900;padding:1px 8px;cursor:pointer}';document.head.appendChild(st);})();
