/* ===================== TaxPro Story v3.4 — Advokat, PPAK, scroll, lemari, karier, trofi, migrasi ===================== */
/* ---------- 1. Posisi scroll tidak lagi melompat ke atas saat layar yang sama digambar ulang (poin 10) ---------- */
let _pSig34='',_mSig34='';
function scrSig(html){const m=/<h3[^>]*>([\s\S]{0,160}?)<\/h3>/.exec(html||'');return m?m[1].replace(/<[^>]+>/g,'').trim().slice(0,90):'';}
P=function(html,keep){const p=$('#panel');const sig=scrSig(html);const st=p.scrollTop;p.innerHTML=html;p.scrollTop=(keep===true||(keep!==false&&sig&&sig===_pSig34))?st:0;_pSig34=sig;return p;};
modal=function(html,keep){const m=$('#modal'),b=$('#mbody');const was=!m.classList.contains('hidden');const sig=scrSig('<div>'+html);const st=b.scrollTop;b.innerHTML='<div class="box">'+html+'</div>';m.classList.remove('hidden');b.scrollTop=(keep===true||(keep!==false&&was&&sig&&sig===_mSig34))?st:0;_mSig34=sig;return b;};
const _closeModal34=closeModal;closeModal=function(){_mSig34='';return _closeModal34.apply(this,arguments);};
/* ---------- 2. PPAK menggantikan kursus CA; Advokat: PKPA + UPA + sumpah (poin 8) ---------- */
(function prog34(){const ca=PROGRAMS.find(p=>p.id==='ca');if(ca){ca.n='PPAK — Pendidikan Profesi Akuntansi (gelar Ak.)';ca.perk='Pendidikan profesi akuntan di perguruan tinggi; membuka keahlian battle Uji Substantif & Rekonsiliasi Bank';ca.cat='prof';CERT_NAME.ca='Akuntan (Ak.) — PPAK';}
  if(!PROGRAMS.some(p=>p.id==='pkpa')){const i=PROGRAMS.findIndex(p=>p.id==='kkuasa');PROGRAMS.splice(i<0?PROGRAMS.length:i+1,0,{id:'pkpa',n:'PKPA — Pendidikan Khusus Profesi Advokat',g:'B',cost:9e6,eff:{KOM:2,INT:2},perk:'Syarat Ujian Profesi Advokat (UU 18/2003 Pasal 2–3)',req:s=>!!s.certs.sh,reqT:'S1 Sarjana Hukum (S.H.)',lect:'dosen_m',cat:'prep',prep:'upa'});}
  CERT_GRADE.pkpa='B';CERT_NAME.pkpa='PKPA (Pendidikan Khusus Profesi Advokat)';
  if(!EXAMS.some(e=>e.id==='upa'))EXAMS.push({id:'upa',n:'Ujian Profesi Advokat (UPA)',g:'A',fee:3e6,req:s=>!!(s.certs.sh&&s.prep&&s.prep.upa),reqT:'S.H. & lulus PKPA'});
  CERT_GRADE.upa='A';CERT_NAME.upa='Ujian Profesi Advokat (UPA)';CERT_GRADE.advokat='S';CERT_NAME.advokat='Advokat (disumpah di Pengadilan Tinggi)';PREP_OF.upa='pkpa';
  SYLLABUS.pkpa=[{k:'uuadv',n:'UU Advokat & organisasi profesi',s:'advokat'},{k:'keai',n:'Kode Etik Advokat Indonesia',s:'keai'},{k:'acara',n:'Hukum acara (perdata, pidana, TUN, Pengadilan Pajak)',s:'acara'}];
  Object.assign(SUBJ,{advokat:'UU Advokat',keai:'Kode Etik Advokat',acara:'Hukum Acara'});PROG_TOPICS.pkpa=['kup_pp','etika'];})();
const _trackOf34=trackOf;trackOf=function(id){if(id==='upa')return{id,n:CERT_NAME.upa,g:'A',cat:'izin',subj:SYLLABUS.pkpa,passed:!!S.certs.upa};return _trackOf34(id);};
function advCheck(){if(!S||!S.certs.upa||S.certs.advokat)return;if(S.day/DPY>=2){S.certs.advokat=true;log('Disumpah sebagai Advokat');S.flags.advNew=1;toast('⚖️ Kamu disumpah sebagai Advokat di sidang terbuka Pengadilan Tinggi!');checkAch();}}
const _edu34=MENUS.edu;MENUS.edu=function(tab){_edu34(tab);const b=document.querySelector('#panel [data-p="pkpa"]');if(b&&!S.certs.sh){b.disabled=true;b.insertAdjacentHTML('afterend','<span class="mut"> 🔒 butuh S.H.</span>');}
  if((tab||S.flags.etab)==='izin'){const box=document.querySelectorAll('#panel .box')[S.study?2:1];const yrs=S.day/DPY;const st=S.certs.advokat?'<b style="color:var(--green)">✔ Advokat (disumpah)</b>':S.certs.upa?'Lulus UPA · menunggu magang 2 tahun (pengalaman '+yrs.toFixed(1)+' tahun) lalu sumpah di Pengadilan Tinggi':S.prep.upa?'PKPA selesai · siap Ujian Profesi Advokat':S.certs.sh?'Ikuti PKPA (kursus persiapan pada baris UPA di bawah)':'Butuh S1 Sarjana Hukum (tab Pendidikan akademis)';
    if(box)box.insertAdjacentHTML('afterend','<div class="box"><h3><span>⚖️ Profesi Advokat (UU 18/2003)</span>'+gBadge('S')+'</h3><div class="mut">Jalur: S.H. → PKPA → Ujian Profesi Advokat → magang 2 tahun → sumpah di Pengadilan Tinggi.<br>Status: '+st+'<br>Manfaat di game: keahlian <b>Keberatan Prosedural</b> & <b>Yurisprudensi</b> di battle, bobot lebih di Majelis untuk dalil hukum, dan memenuhi syarat keahlian Saksi Ahli.</div></div>');}};
/* ---------- 3. Lemari: equipment terlihat pada sprite (poin 7) ---------- */
const _gear34=MENUS.gear;MENUS.gear=function(tab){_gear34(tab);if((tab||S.flags.gtab)!=='eq')return;const box=document.querySelector('#panel .box');if(!box)return;const e=eqVisual();const n=Object.keys(S.eq||{}).length;
  const pills=box.querySelector('.row');const doll='<div class="doll"><div class="fig">'+chibi(lookOf('me'),{ex:'smirk'})+'</div><div><b>'+esc(S.name)+'</b><div class="ttl">'+n+'/13 slot terpakai'+(e.rc?' · aura '+esc(Object.keys(RAR_C).find(k=>RAR_C[k]===e.rc)||''):'')+'</div><div class="mut" style="margin-top:4px">Semua perlengkapan kini terlihat: kacamata, dasi, jas, kemeja, jam, cincin, pena, ponsel, laptop, tas, sepatu, parfum, dan pusaka. Item legendary/mythic memberi aura.</div></div></div>';
  if(pills)pills.insertAdjacentHTML('afterend',doll);};
/* ---------- 4. Karier: rekam sengketa, klasifikasi kuasa, saksi ahli ---------- */
const _car34=MENUS.car;MENUS.car=function(){_car34();const L=kuasaLevel();const c=S.cnt||{};const box=document.createElement('div');box.className='box';
  box.innerHTML='<h3><span>⚔️ Sengketa & kuasa</span></h3><div class="mut">'+(canPend()?'<b style="color:var(--green)">Sengketa terbuka</b> — klasifikasi kuasa tingkat '+L+': '+CL_BY_L[L].map(k=>CL_N[k]).join(', ')+'.':'🔒 '+esc(kuasaWhy()||'Belum memenuhi syarat menangani sengketa.'))+
    '<br>Banding/gugatan/PK: '+(S.certs.kuasa?'✔ izin kuasa hukum Pengadilan Pajak':'🔒 butuh Izin Kuasa Hukum Pengadilan Pajak')+' · MAP/APA: '+(canLit('map')?'✔':'🔒 izin tingkat C + ADIT/LL.M./CFA II')+
    '<br>Saksi ahli: '+(saksiOK()?'✔ memenuhi syarat — undangan datang lewat telepon':'🔒 '+esc(saksiReqTxt()))+
    '<br>Battle selesai: '+(c.dsp||0)+' · menang telak: '+(c.dspWin||0)+' · koreksi batal total: '+fmtRp(c.saved||0)+' · sidang dimenangkan: '+(c.courtWin||0)+' · MAP sepakat: '+(c.map||0)+' · APA sepakat: '+(c.apa||0)+' · keterangan ahli: '+(c.ahli||0)+'</div>';
  const first=document.querySelector('#panel .box');if(first)first.insertAdjacentElement('afterend',box);};
/* ---------- 5. Trofi baru (poin 10 v3.3 diperluas) ---------- */
(function tro34(){const m=TROPHIES.find(x=>x.id==='h-multi');if(m){m.d='Lulus PPAK (Ak.), CPA Indonesia, dan ACCA.';}
  const N=[{id:'b-first',t:'silver',n:'Boss Pertama',d:'Selesaikan battle sengketa pertamamu.',c:()=>(S.cnt.dsp||0)>=1},
   {id:'b-close',t:'silver',n:'SP2DK Ditutup',d:'Tutup SP2DK tanpa berlanjut ke pemeriksaan.',c:()=>Object.values(S.dsp||{}).some(D=>D.kind==='sp2dk'&&D.done==='tutup')},
   {id:'b-dressed',t:'silver',n:'Tampil Necis',d:'Pakai perlengkapan di 8 slot sekaligus.',c:()=>Object.keys(S.eq||{}).length>=8},
   {id:'b-upa',t:'silver',n:'Calon Advokat',d:'Lulus Ujian Profesi Advokat.',c:()=>!!S.certs.upa},
   {id:'b-flawless',t:'gold',n:'Tanpa Goresan',d:'Menang telak dalam battle dengan kredibilitas ≥90%.',c:()=>(S.cnt.flawless||0)>=1},
   {id:'b-court',t:'gold',n:'Dikabulkan!',d:'Menangkan setidaknya satu pos di Pengadilan Pajak.',c:()=>(S.cnt.courtWin||0)>=1},
   {id:'b-qa',t:'gold',n:'Risalah Mengikat',d:'Batalkan koreksi lewat pembahasan Tim Quality Assurance.',c:()=>(S.cnt.qaWin||0)>=1},
   {id:'b-map',t:'gold',n:'Diplomat di Balik Layar',d:'Capai Persetujuan Bersama lewat MAP.',c:()=>(S.cnt.map||0)>=1},
   {id:'b-apa',t:'gold',n:'Sepakat di Muka',d:'Capai Kesepakatan Harga Transfer (APA).',c:()=>(S.cnt.apa||0)>=1},
   {id:'b-adv',t:'gold',n:'Disumpah',d:'Menjadi Advokat.',c:()=>!!S.certs.advokat},
   {id:'b-ahli',t:'gold',n:'Ahli yang Dipercaya Majelis',d:'Beri keterangan ahli di Pengadilan Pajak.',c:()=>(S.cnt.ahli||0)>=1},
   {id:'b-100m',t:'gold',n:'Penyelamat Ratusan Miliar',d:'Total koreksi batal Rp100 miliar.',c:()=>(S.cnt.saved||0)>=100e9},
   {id:'h-honest',t:'silver',hidden:true,n:'Jujur di Persidangan',d:'Akui terus terang bahwa dokumen belum diserahkan saat pemeriksaan.',c:()=>(S.cnt.honest||0)>=1},
   {id:'h-disc',t:'gold',hidden:true,n:'Pengungkapan Sukarela',d:'Gunakan pengungkapan ketidakbenaran Pasal 8 ayat (4) KUP saat pemeriksaan.',c:()=>(S.cnt.disc||0)>=1},
   {id:'h-team3',t:'silver',hidden:true,n:'Pasukan Lengkap',d:'Masuk battle bersama tiga sekutu.',c:()=>(S.cnt.team3||0)>=1},
   {id:'b-ladder',t:'platinum',n:'Dari SP2DK ke Mahkamah Agung',d:'Dampingi satu klien dari SP2DK sampai putusan PK.',c:()=>Object.values(S.dsp||{}).some(D=>D.done==='pk'&&D.from0==='sp2dk')}];
  const i=TROPHIES.findIndex(x=>x.id==='p-legend');N.forEach(x=>{if(!TROPHIES.some(y=>y.id===x.id))TROPHIES.splice(i<0?TROPHIES.length:TROPHIES.findIndex(z=>z.id==='p-legend'),0,x);});})();
/* penghitung trofi */
const _dWrapT=dWrap;dWrap=function(B,empty){if(!empty){const sc=dScore(B.F);if(sc>=0.85&&B.cred>=B.credMax*0.9)S.cnt.flawless=(S.cnt.flawless||0)+1;if(B.disclosed&&B.F.some(f=>f.disc))S.cnt.disc=(S.cnt.disc||0)+1;if(B.allies.length>=3)S.cnt.team3=(S.cnt.team3||0)+1;}return _dWrapT(B,empty);};
/* asal rantai kasus untuk trofi tangga */
const _newDisp34=newDispute;newDispute=function(kind,o){const t=_newDisp34(kind,o);if(t&&t.data&&S.dsp[t.data.dsp])S.dsp[t.data.dsp].from0=kind;return t;};
const _ndFrom34=newDisputeFrom;newDisputeFrom=function(D,kind){const E=_ndFrom34(D,kind);if(E)E.from0=D.from0||D.kind;return E;};
/* ---------- 6. Migrasi save 3.x → 3.4 ---------- */
function v34Fields(o){o.dsp=o.dsp||{};o.dspQ=o.dspQ||[];o.cnt=o.cnt||{};o.flags=o.flags||{};if(!o.flags.v34){o.flags.v34=1;o.flags.v34from=o.flags.v33?'3.3':o.flags.v32?'3.2':'3.x';}return o;}
const _v33F34=v33Fields;v33Fields=function(o){_v33F34(o);return v34Fields(o);};
/* ---------- validasi patch: disputes & evidence (v3.4) ---------- */
const _v31VP34=v31ValidatePack;v31ValidatePack=function(p,E){_v31VP34(p,E);const evIds=new Set([...EVID.keys(),...(p.evidence||[]).map(e=>e&&e.id)]);const CLK=['op','opu','badan','pma','but','wpln'],STK=['sp2dk','periksa','keberatan','banding','gugatan'];
  (p.evidence||[]).forEach((e,i)=>{if(!e||!/^e_[a-z0-9_]{2,40}$/.test(e.id||''))E.push('evidence['+i+'] id harus diawali "e_"');else if(!e.n)E.push('evidence['+i+'] n wajib');});
  (p.disputes||[]).forEach((d,i)=>{const w='disputes['+i+'] ('+(d&&d.id)+')';if(!d||!/^[dg]-[a-z0-9-]{2,40}$/.test(d.id||'')){E.push('disputes['+i+'] id harus berpola d-… atau g-… (huruf kecil/angka/-, min. 2 karakter setelah awalan)');return;}
    if(!TOPICS[d.topic])E.push(w+' topik tidak dikenal');if(!GRADES.includes(d.g))E.push(w+' grade tidak valid');if(!d.t||!d.tax)E.push(w+' t dan tax wajib');
    if(!Array.isArray(d.amt)||d.amt.length!==2||!(d.amt[0]>0&&d.amt[1]>=d.amt[0]))E.push(w+' amt harus [min,max] > 0');if(!evIds.has(d.ev))E.push(w+' bukti '+d.ev+' tidak ada');
    if(!WEAK_N[d.weak])E.push(w+' weak tidak dikenal');if(d.cl&&(!Array.isArray(d.cl)||d.cl.some(c=>!CLK.includes(c))))E.push(w+' cl tidak dikenal');if(d.st&&(!Array.isArray(d.st)||d.st.some(s=>!STK.includes(s))))E.push(w+' st tidak dikenal');
    if(!Array.isArray(d.a)||d.a.length<3||d.a.some(x=>typeof x!=='string'||!x)||new Set(d.a).size!==d.a.length)E.push(w+' a: minimal 3 dalil teks unik (a[0] terkuat, a[1] sebagian, sisanya keliru)');
    if(d.v&&(!Array.isArray(d.v.a)||d.v.a.length<2||!d.v.why||!(d.v.p>=0&&d.v.p<=1)))E.push(w+' v: butuh p (0-1), a (≥2 dalih keliru), why');if(!d.why)E.push(w+' why wajib');});
  if((p.disputes||p.evidence)&&p.manifest&&cmpVer(p.manifest.minEngineVersion||'0.0.0','3.4.0')<0)E.push('manifest.minEngineVersion harus 3.4.0 atau lebih bila memakai disputes/evidence');};
