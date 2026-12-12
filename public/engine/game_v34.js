/* ===================== TaxPro Story v3.4 — SENGKETA SEBAGAI BOSS BATTLE ===================== */
/* SP2DK (PMK 111/2025), Pemeriksaan (PMK 15/2025), Keberatan: battle bergiliran ala JRPG klasik.
   Setiap sanggahan yang tepat mengurangi HP koreksi fiskus. Keahlian terkunci oleh sertifikasi, gelar, dan stat. */
let DISPUTES=new Map(),EVID=new Map();
const _buildReg34=buildRegistry;
buildRegistry=function(){_buildReg34();DISPUTES=new Map();EVID=new Map();
  for(const p of [CORE,CORE2,CORE3,CORE31,CORE32,CORE33,CORE34,CORE35,CORE40,CORE50,CORE60,...(S?S.packs:[])]){(p.evidence||[]).forEach(e=>EVID.set(e.id,e));(p.disputes||[]).forEach(d=>DISPUTES.set(d.id,d));}};
Object.assign(NPC,{kasi:{n:'Bu Ratih',role:'Kepala Seksi Pengawasan',look:{g:'f',hair:'hijab',hij:'#1f4e79',skin:'#e2b48c',eye:'#3b2a1a',suit:'#1f3a5f',tie:'#c9a227',glasses:true}},
  anggota:{n:'Pak Yoga',role:'Anggota Tim Pemeriksa',look:{g:'m',hair:'short',hc:'#1a1a1a',skin:'#c99872',eye:'#2a1a0a',suit:'#2a3f5f',tie:'#1f4e79'}},
  qa_ketua:{n:'Ibu Wening',role:'Ketua Tim Quality Assurance',look:{g:'f',hair:'bun',hc:'#3a3a3a',skin:'#e9c2a0',eye:'#3b2a1a',suit:'#3b3b3b',tie:'#9fb3d1',glasses:true,age:'o'}},
  hakim_a:{n:'Hakim Anggota I',role:'Hakim (latar akuntansi)',look:{g:'f',hair:'bob',hc:'#2b2b2b',skin:'#e2b48c',eye:'#3b2a1a',suit:'#111111',tie:'#b03a2e',glasses:true}},
  hakim_b:{n:'Hakim Anggota II',role:'Hakim (latar ekonomi & internasional)',look:{g:'m',hair:'side',hc:'#8a8a8a',skin:'#d6a07a',eye:'#3b2a1a',suit:'#111111',tie:'#b03a2e',age:'o'}},
  djp_kht:{n:'Pak Arya',role:'Tim Kesepakatan Harga Transfer DJP',look:{g:'m',hair:'slick',hc:'#2b2b2b',skin:'#d6a07a',eye:'#3b2a1a',suit:'#1f3a5f',tie:'#2f6f73',glasses:true}},
  mitra_wp:{n:'Ms. Tanaka',role:'Tax Director grup induk',look:{g:'f',hair:'bob',hc:'#1a1a1a',skin:'#f1d3bc',eye:'#2a1a0a',suit:'#2b2b2b',tie:'#c9a227'}}});
const CL_N={op:'Orang pribadi (karyawan)',opu:'Orang pribadi (usahawan)',badan:'Badan dalam negeri',pma:'PT PMA',but:'Bentuk Usaha Tetap',wpln:'WP luar negeri (mitra P3B)'};
const CL_BY_L={A:['op','opu'],B:['op','opu','badan'],C:['op','opu','badan','pma','but','wpln']};
const WEAK_N={akt:'Akuntansi & pembukuan',ppn:'PPN',pph21:'PPh 21 & natura',huk:'Hukum & prosedur',tp:'Transfer pricing',intl:'Pajak internasional',pbb:'PBB P5L',fin:'Instrumen keuangan',sek:'Norma sektoral',data:'Analitik data',kom:'Komunikasi'};
/* ---------- 1. Syarat penanganan sengketa (poin 1) ---------- */
function kuasaLevel(){const iz=izinKP();if(iz.ok)return iz.L;if(S.track==='own')return null;return S.certs.ukpC?'C':S.certs.ukpB?'B':S.certs.ukpA?'A':null;}
function kuasaWhy(){if(S.track==='emp'&&S.rank<6)return 'Sengketa (SP2DK s.d. PK) mulai ditangani pada jabatan Manager.';if(!kuasaLevel())return 'Belum punya SKK/izin yang menentukan klasifikasi Wajib Pajak yang boleh dikuasakan.';return '';}
canPend=function(){if(S.track==='emp')return S.rank>=6&&!!kuasaLevel();return izinKP().ok;};
canLit=function(kind){if(!canPend())return false;if(['banding','gugatan','pk'].includes(kind))return !!S.certs.kuasa;if(['apa','map'].includes(kind))return kuasaLevel()==='C'&&!!(S.certs.adit||S.certs.llm||S.certs.cfa2);if(kind==='arbitrase')return !!S.certs.llm;return false;};
function litKinds(){return ['banding','gugatan','map','apa'].filter(k=>canLit(k));}
genTasks=function(){const open=S.tasks.filter(t=>!t.done);let n;
  if(S.track==='emp')n=3+Math.min(3,Math.floor(S.rank/2))+(isSeason()?1:0);else n=Math.min(2+Math.floor(S.rep/50)+Math.floor(eff('NET')/25)+(isSeason()?1:0),2+S.staff.length+Math.floor(S.staff.length/2))+jobBonus('resepsionis');
  n=Math.max(1,Math.min(n,9-open.length));const made=[];const cnt=ty=>S.tasks.filter(t=>!t.done&&t.type===ty).length;
  for(let i=0;i<n;i++){const w=[['kepatuhan',45],['konsultasi',40]];if(canPend()&&cnt('pendampingan')<2)w.push(['pendampingan',13]);if(litKinds().length&&cnt('litigasi')<1)w.push(['litigasi',7]);
    let r=Math.random()*w.reduce((a,b)=>a+b[1],0),ty=w[0][0];for(const x of w){if(r<x[1]){ty=x[0];break;}r-=x[1];}const t=makeTask(ty);if(t){S.tasks.push(t);made.push(t);}}
  partnerTasks(made);return made;};
const _makeTask34=makeTask;
makeTask=function(type){if(type==='pendampingan')return canPend()?newDispute(pick(['sp2dk','sp2dk','sp2dk','periksa','periksa','keberatan'])):null;
  if(type==='litigasi'){const ks=litKinds();if(!ks.length)return null;const k=pick(ks.concat(ks.includes('banding')?['banding']:[]));return k==='map'?newMAP():k==='apa'?newAPA():newDispute(k);}
  return _makeTask34(type);};
/* ---------- 2. Generator kasus sengketa ---------- */
function dClient(kinds){const k=pick(kinds);const g=pick(['m','f']);let name;
  if(k==='op'||k==='opu')name=(g==='m'?'Pak ':'Bu ')+pick(g==='m'?NAMES_M:NAMES_F)+(k==='opu'?' ('+pick(['toko bangunan','katering','bengkel','klinik','kos-kosan','distributor'])+')':'');
  else if(k==='badan')name=coName();else if(k==='pma')name='PT '+pick(FOR)+' '+pick(CO2)+' Indonesia';else if(k==='but')name='BUT '+pick(FOR)+' Offshore Ltd.';else name=pick(FOR)+' '+pick(['Holdings','Trading','Licensing','Capital'])+' Pte. Ltd.';
  return{name,kind:CL_N[k],kk:k,g:(k==='op'||k==='opu')?g:null,sector:pick(SECT)};}
function dArchPool(stage,kk,maxG){return [...DISPUTES.values()].filter(a=>(stage==='gugatan'?(a.st&&a.st.includes('gugatan')):(!a.st||a.st.includes(stage)))&&(!a.cl||a.cl.includes(kk))&&gI(a.g)<=maxG);}
function fillD(s,ctx){return String(s||'').replace(/\{V\}/g,ctx.V).replace(/\{F\}/g,ctx.F).replace(/\{P\}/g,ctx.P).replace(/\{CITY\}/g,ctx.CITY).replace(/\{Y\}/g,ctx.Y).replace(/\{A\}/g,fmtRp(ctx.A||0));}
function makeFinding(a,ctx,g){const sc=Math.pow(GMULT[gI(g)],0.5);const amt=Math.max(5e6,Math.round(rnd(a.amt[0],a.amt[1])*sc/1e6)*1e6);ctx.A=Math.round(amt*rnd(3,6)/1e6)*1e6;
  const valid=!!(a.v&&Math.random()<(a.v.p!=null?a.v.p:0.3));let tax=a.tax||'PPh',topic=a.topic;if((ctx.kk==='op'||ctx.kk==='opu')&&/^PPh Badan/.test(tax)){tax='PPh OP';if(topic==='pph_badan')topic='pph_op';}
  return{k:a.id,txt:fillD(a.t,ctx),amt,valid,hp:100,st:'open',ev:a.ev,weak:a.weak||'akt',tax,topic};}
function newDispute(kind,o){o=o||{};const L=kuasaLevel()||'A';const kinds=o.kinds||CL_BY_L[L];const g=o.grade||pick(taskGrades());const maxG=Math.max(gI(g),1);
  const stage0={sp2dk:'p2dk',periksa:'sp2',keberatan:'kbr',banding:'sb',gugatan:'sg',pk:'mpk'}[kind];const arcStage={sp2dk:'sp2dk',periksa:'periksa',keberatan:'keberatan'}[kind];
  let cl=null,F=[],legacy=null;
  /* sesekali memakai kasus tulisan tangan (arc/trial) dari pack */
  if(arcStage&&Math.random()<0.25){const arcs=[...ARCS.values()].filter(a=>a.stages.some(s=>s.id===arcStage&&s.findings.length)&&kinds.includes('badan')&&gI(a.grade)<=maxG);if(arcs.length){legacy=pick(arcs);const st=legacy.stages.find(s=>s.id===arcStage);cl=Object.assign({kk:'badan'},legacy.client);
      F=st.findings.map(f=>({k:'arc:'+legacy.id+':'+f.id,txt:f.text,amt:f.amount,valid:!!f.valid,hp:100,st:'open',ev:'x_'+f.evidence,weak:legacy.topic==='ppn'?'ppn':legacy.topic==='pph_badan_intl'?'tp':'akt',tax:TOPICS[legacy.topic]?TOPICS[legacy.topic].n:'Pajak',topic:legacy.topic,lesson:f.lesson,win:f.win}));}}
  if(['banding','gugatan','pk'].includes(kind)&&Math.random()<0.3){const trs=[...TRIALS.values()].filter(t=>t.kind===kind&&gI(t.grade)<=maxG+1&&kinds.includes('badan'));if(trs.length){legacy=pick(trs);cl=Object.assign({kk:'badan'},legacy.client);
      F=legacy.statements.filter(s=>s.contra).map((s,i)=>({k:'tr:'+legacy.id+':'+i,txt:s.text,amt:Math.round(rnd(2e8,3e9)*Math.pow(GMULT[gI(legacy.grade)],0.4)/1e6)*1e6,valid:false,hp:100,st:'open',ev:'x_'+s.contra,weak:'huk',tax:TOPICS[legacy.topic]?TOPICS[legacy.topic].n:'Pajak',topic:legacy.topic,lesson:s.win,win:s.win,press:s.press}));}}
  if(!F.length){const archStage=kind==='periksa'?'periksa':kind==='keberatan'?'keberatan':kind;let pool=null;
    const gug=kind==='gugatan';const kinds2=gug?kinds.filter(k=>['opu','badan','pma'].includes(k)):kinds;if(!kinds2.length)return null;const need=gug?1:2;
    for(let tries=0;tries<6&&(!pool||pool.length<need);tries++){cl=dClient(kinds2);pool=dArchPool(gug?'gugatan':archStage,cl.kk,gug?Math.max(maxG,2):maxG);if(pool.length<need&&!gug)pool=dArchPool('sp2dk',cl.kk,maxG);}
    if(!pool||!pool.length)return null;const nF=kind==='gugatan'?1+(Math.random()<.4?1:0):Math.min(pool.length,{0:2,1:2,2:3,3:3,4:4}[gI(g)]+(Math.random()<.3?1:0));
    const ctx={V:coName(),F:pick(FOR),P:pick(NAMES_M),CITY:pick(CITY),Y:String(2024+ri(0,2)),kk:cl.kk};F=shuffle(pool).slice(0,nF).map(a=>makeFinding(a,ctx,g));
    if(F.length&&F.every(f=>f.valid))F[0].valid=false;}
  const id='d'+(S.nid++);const D={id,kind,client:cl,grade:g,F,stage:stage0,look:genLook(cl.g||undefined),legacy:legacy?legacy.id:null,evx:{},given:{},log:[],saved:0,paid:0,start:S.day,
    tipe:kind==='periksa'?(F.length>=3?'Lengkap':F.length===1&&F[0].amt<4e8?'Spesifik':'Terfokus'):null};
  if(legacy){(legacy.evidence||[]).forEach(e=>D.evx['x_'+e.id]={n:e.n,d:e.d});}
  D.evs=dEvidenceList(D);S.dsp[id]=D;return dTask(D);}
function dEvidenceList(D){const need=[...new Set(D.F.map(f=>f.ev).filter(Boolean))];const pool=[...EVID.keys()].filter(k=>!need.includes(k));const extra=shuffle(pool).slice(0,Math.max(3,6-need.length));
  return shuffle(need.concat(extra,Object.keys(D.evx).filter(k=>!need.includes(k))));}
function evDef(D,id){return D.evx[id]||EVID.get(id)||{n:id,d:''};}
const STG={p2dk:{n:'SP2DK · Tanggapan tertulis',chain:'sp2dk',boss:'ar',turns:5,pow:1,hrs:3,written:1},bahas:{n:'SP2DK · Pembahasan & kunjungan',chain:'sp2dk',boss:'ar',aide:'kasi',turns:5,pow:1.2,hrs:3},
  sp2:{n:'Pemeriksaan · SP2, pertemuan & dokumen',chain:'periksa',hrs:2},pts:{n:'Pemeriksaan · Pembahasan Temuan Sementara',chain:'periksa',boss:'pemeriksa',turns:6,pow:1.25,hrs:3},
  pahp:{n:'Pemeriksaan · Pembahasan Akhir (PAHP)',chain:'periksa',boss:'pemeriksa',aide:'anggota',turns:5,pow:1.4,hrs:3},kbr:{n:'Keberatan · Surat & pembahasan',chain:'keberatan',boss:'penelaah',turns:6,pow:1.35,hrs:3,written:1},
  sb:{n:'Banding · Surat Banding',chain:'banding',hrs:2,lit:1},sub:{n:'Banding · SUB & Surat Bantahan',chain:'banding',hrs:2,lit:1},sidang:{n:'Banding · Persidangan',chain:'banding',hrs:4,lit:1},
  sg:{n:'Gugatan · Surat Gugatan',chain:'gugatan',hrs:2,lit:1},tgp:{n:'Gugatan · Surat Tanggapan & Bantahan',chain:'gugatan',hrs:2,lit:1},sidg:{n:'Gugatan · Persidangan',chain:'gugatan',hrs:4,lit:1},
  mpk:{n:'PK · Memori Peninjauan Kembali',chain:'pk',hrs:3,lit:1},kmpk:{n:'PK · Kontra Memori PK',chain:'pk',hrs:2,lit:1},
  mapreq:{n:'MAP · Permohonan & kelengkapan',chain:'map',hrs:3,lit:1},mapneg:{n:'MAP · Perundingan Pejabat Berwenang',chain:'map',hrs:2,lit:1},mapres:{n:'MAP · Persetujuan Bersama',chain:'map',hrs:1,lit:1},
  apareq:{n:'APA · Kelayakan & permohonan',chain:'apa',hrs:3,lit:1},apauji:{n:'APA · Pengujian material',chain:'apa',hrs:3,lit:1},apaneg:{n:'APA · Perundingan & naskah',chain:'apa',hrs:3,lit:1},
  ahli:{n:'Saksi Ahli · Sidang keterangan ahli',chain:'saksi',hrs:4,lit:1}};
const CHAIN={sp2dk:['p2dk','bahas'],periksa:['sp2','pts','pahp'],keberatan:['kbr'],banding:['sb','sub','sidang'],gugatan:['sg','tgp','sidg'],pk:['mpk','kmpk'],map:['mapreq','mapneg','mapres'],apa:['apareq','apauji','apaneg'],saksi:['ahli']};
const CHAIN_N={sp2dk:'SP2DK',periksa:'Pemeriksaan',keberatan:'Keberatan',banding:'Banding',gugatan:'Gugatan',pk:'Peninjauan Kembali',map:'MAP',apa:'APA',saksi:'Saksi Ahli'};
function dTask(D,due){const s=STG[D.stage];const lit=!!s.lit;return{id:S.nid++,type:lit?'litigasi':'pendampingan',grade:D.grade,stars:Math.min(5,2+D.F.length),title:s.n,client:D.client,look:D.look,hours:s.hrs,due:S.day+(due||ri(3,5)),data:{dsp:D.id,stage:D.stage}};}
function dQueue(D,stage,delay,note){D.stage=stage;S.dspQ=S.dspQ||[];S.dspQ.push({id:D.id,day:S.day+delay,note:note||''});}
function dFlush(){if(!S.dspQ||!S.dspQ.length)return;const keep=[];S.dspQ.forEach(q=>{const D=S.dsp[q.id];if(!D)return;if(q.day<=S.day){S.tasks.push(dTask(D));if(q.note)log('📨 '+q.note);}else keep.push(q);});S.dspQ=keep;}
const _startDay34=startDay;startDay=function(resume){_startDay34(resume);if(!resume&&S){dFlush();advCheck();saksiInvite();}};
/* ---------- 3. Keahlian (sub-opsi terkunci) & sekutu ---------- */
const SKILLS=[
 {id:'rekon',n:'Rekonsiliasi Bank & Peredaran',cat:'akt',ic:'📊',req:{any:['brevetAB','ca','cpaid']},sp:4,pow:40},
 {id:'ekual',n:'Ekualisasi PPh–PPN',cat:'ppn',ic:'🧾',req:{any:['brevetC','ukpB']},sp:5,pow:46},
 {id:'substan',n:'Uji Substantif ala Auditor',cat:'akt',ic:'🔬',req:{any:['ca','cpaid','acca']},sp:6,pow:58},
 {id:'payroll',n:'Rekonsiliasi PPh 21 & Natura',cat:'pph21',ic:'👥',req:{any:['brevetAB','ukpA']},sp:4,pow:44},
 {id:'peta',n:'Pemetaan Areal & Klasifikasi P5L',cat:'pbb',ic:'🗺️',req:{any:['ukpB']},sp:5,pow:50},
 {id:'sektor',n:'Norma Sektoral (pelayaran, migas, DIRE)',cat:'sek',ic:'🚢',req:{any:['ukpB','cafb']},sp:5,pow:48},
 {id:'instr',n:'Analisis Instrumen Keuangan',cat:'fin',ic:'💹',req:{any:['cfa1','cpma','cgma','s2']},sp:5,pow:48},
 {id:'lex',n:'Asas Lex Specialis & Lex Posterior',cat:'huk',ic:'⚖️',req:{any:['sh','llm','jd']},sp:5,pow:50},
 {id:'prosedur',n:'Keberatan Prosedural',cat:'huk',ic:'📜',req:{any:['advokat','kuasa']},sp:5,eff:'stun',pow:22,d:'Tunjukkan cacat prosedur; fiskus kehilangan 1 giliran.'},
 {id:'yuris',n:'Yurisprudensi Pengadilan Pajak & MA',cat:'huk',ic:'🏛️',req:{all:['kuasa'],any:['s2','llm','sh','advokat']},sp:7,pow:62},
 {id:'sof',n:'Doktrin Substance over Form',cat:'tp',ic:'🧩',req:{any:['llm','jd','adit']},sp:6,pow:55},
 {id:'banding2',n:'Analisis Kesebandingan',cat:'tp',ic:'📐',req:{any:['adit','cfa2']},sp:6,pow:56},
 {id:'tnmm',n:'Benchmark TNMM & Rentang Kuartil',cat:'tp',ic:'📈',req:{any:['adit','cfa3']},sp:8,pow:70},
 {id:'benefit',n:'Uji Manfaat Jasa Intra-grup',cat:'tp',ic:'🤝',req:{any:['adit','ukpC']},sp:5,pow:50},
 {id:'p3b',n:'Tafsir P3B, MLI & Uji Tujuan Utama',cat:'intl',ic:'🌐',req:{any:['ukpC','adit','llm','jd']},sp:6,pow:56},
 {id:'data',n:'Analitik Data Coretax',cat:'data',ic:'🖥️',req:{stat:{TEL:40}},sp:4,pow:42},
 {id:'doktor',n:'Kajian Doktoral',cat:'any',ic:'🎓',req:{any:['s3','phd']},sp:8,pow:64,d:'Efektif terhadap semua jenis koreksi.'},
 {id:'sitasi',n:'Sitasi Akademik',cat:'any',ic:'📚',req:{any:['s2','llm','jd']},sp:5,pow:36},
 {id:'firasat',n:'Firasat Analis',cat:'scan',ic:'🔮',req:{stat:{ANL:30}},sp:3,eff:'scan',d:'Ungkap apakah koreksi ini benar atau bisa dibantah.'},
 {id:'teliti',n:'Ketelitian Berkas',cat:'scan',ic:'🔎',req:{stat:{TEL:30}},sp:2,eff:'hint',d:'Tandai bukti kunci untuk koreksi ini.'},
 {id:'logika',n:'Uji Logika Koreksi',cat:'scan',ic:'🧠',req:{any:['critical']},sp:4,eff:'scanAll',d:'Ungkap status semua koreksi.'},
 {id:'nego',n:'Negosiasi Berbasis Kepentingan',cat:'kom',ic:'🗣️',req:{any:['nego']},sp:4,eff:'debuff',d:'Serangan fiskus −40% selama 2 giliran.'},
 {id:'speak',n:'Presentasi Meyakinkan',cat:'kom',ic:'🎤',req:{any:['speak']},sp:4,eff:'heal',pow:24},
 {id:'eq',n:'Tenang di Bawah Tekanan',cat:'kom',ic:'🧘',req:{any:['eq']},sp:3,eff:'heal',pow:18,d:'Pulihkan kredibilitas dan hapus permintaan dokumen yang menekan.'},
 {id:'write',n:'Surat Tanggapan Terstruktur',cat:'kom',ic:'✍️',req:{any:['write']},sp:4,eff:'buff',d:'Dalil & bukti berikutnya +40% (lebih kuat di tahap tertulis).'},
 {id:'lead',n:'Koordinasi Tim',cat:'kom',ic:'🧭',req:{alt:[{any:['lead']},{stat:{KPM:35}}]},sp:4,eff:'ally',d:'Semua sekutu bisa membantu sekali lagi.'},
 {id:'ext',n:'Perpanjangan 7 Hari',cat:'strat',ic:'⏳',req:{},stages:['p2dk'],sp:0,eff:'ext',d:'PMK 111/2025 Pasal 6 ayat (5)-(6): pemberitahuan perpanjangan diterima KPP sebelum 14 hari berakhir.'},
 {id:'ungkap',n:'Pengungkapan Ketidakbenaran (Pasal 8 ayat (4) KUP)',cat:'strat',ic:'📝',req:{stat:{INT:25}},stages:['pts'],sp:0,eff:'disclose',d:'PMK 15/2025 Pasal 22: sebelum SPHP. Akui semua koreksi yang benar dengan sanksi bunga Pasal 8 ayat (5), bukan Pasal 13.'},
 {id:'ahli',n:'Hadirkan Saksi/Ahli/Pihak Ketiga',cat:'strat',ic:'👨‍🏫',req:{},stages:['pts'],sp:0,eff:'expert',d:'PMK 15/2025 Pasal 17 ayat (4) huruf d: hak saat Pembahasan Temuan Sementara.'}];
function reqOK(r){if(!r)return true;if(r.alt)return r.alt.some(reqOK);if(r.all&&!r.all.every(c=>S.certs[c]))return false;if(r.any&&!r.any.some(c=>S.certs[c]))return false;if(r.stat)for(const k in r.stat)if(eff(k)<r.stat[k])return false;return true;}
function reqTxt(r){if(!r)return'';if(r.alt)return r.alt.map(reqTxt).join(' atau ');const p=[];if(r.all)p.push(r.all.map(c=>CERT_NAME[c]||c).join(' + '));if(r.any)p.push(r.any.map(c=>CERT_NAME[c]||c).join(' / '));if(r.stat)p.push(Object.entries(r.stat).map(([k,v])=>k+' '+v).join(', '));return p.join(' & ');}
const ALLY_W={raka:'pph21',nadia:'ppn',bima:'huk',clara:'tp',ayu:'intl',yusuf:'akt',dewi:'pbb',hendra:'scan',rina:'huk',kenzo:'tp',puspa:'intl',oki:'akt',maya:'akt',teguh:'kom',laras:'kom',bayu:'data',dina:'hint'};
function alliesFor(){const out=[];if(S.track==='own'){S.partners.forEach(id=>{const d=ICS.get(id);if(d)out.push({id,n:d.n.split(',')[0],look:d.look,w:ALLY_W[id]||'any'});});
    ['puspa','kenzo','rina','laras','teguh','maya','oki','bayu','dina'].forEach(id=>{if(out.length<3&&spActive(id)){const d=SPECIALS.get(id);out.push({id:'sp_'+id,n:d.n.split(',')[0],look:d.look,w:ALLY_W[id]});}});}
  else{const best=[...ICS.values()].map(ic=>({ic,x:icd(ic.id)})).filter(o=>o.x&&o.x.aff>=40).sort((a,b)=>b.x.aff-a.x.aff)[0];if(best)out.push({id:best.ic.id,n:best.ic.n.split(',')[0],look:best.ic.look,w:ALLY_W[best.ic.id]||'any'});
    out.push({id:'ratna',n:'Bu Ratna',look:NPC.ratna.look,w:'kom'});}
  return out.slice(0,3);}
/* ---------- 4. Data argumen per koreksi ---------- */
function fArch(f){if(f.k&&f.k.indexOf(':')<0)return DISPUTES.get(f.k);return null;}
function fArgs(D,f){const a=fArch(f);let L;
  if(a){if(f.valid)L=(a.v&&a.v.a||[]).map(t=>({t,ok:0}));else L=a.a.map((t,i)=>({t,ok:i===0?2:i===1?1:0}));}
  else if(f.valid)L=[{t:'Transaksi ini di bawah materialitas sehingga tidak perlu dikoreksi',ok:0},{t:'Fiskus belum pernah menegur hal ini pada tahun sebelumnya',ok:0},{t:'Lawan transaksi yang seharusnya bertanggung jawab',ok:0}];
  else L=[{t:(f.lesson||'Fakta dan bukti tidak mendukung koreksi fiskus.').split('. ')[0],ok:2},{t:'Koreksi ini belum didukung perhitungan yang rinci',ok:1},{t:'Klien kami selama ini selalu patuh',ok:0},{t:'Nilai koreksi terlalu besar bagi usaha klien',ok:0}];
  if(L.length<3)L=L.concat([{t:'Klien kami selama ini selalu patuh dan kooperatif',ok:0},{t:'Koreksi melanggar asas keadilan secara umum',ok:0}]).slice(0,4);
  const seed=(f.k||'x').length+(f.amt%97);return L.map((x,i)=>Object.assign({i},x)).sort((a,b)=>((a.i*7+seed)%5)-((b.i*7+seed)%5));}
function fLesson(f){const a=fArch(f);return f.valid?(a&&a.v?a.v.why:(f.lesson||'Koreksi ini sesuai ketentuan; sikap yang tepat adalah mengakui dan membetulkan.')):(a?a.why:(f.lesson||''));}
function fBasis(f){const a=fArch(f);return a&&a.basis?a.basis:'';}
function fFisk(f){const a=fArch(f);return a&&a.fisk&&a.fisk.length?pick(a.fisk):pick(['Data pihak ketiga kami menunjukkan selisih yang belum dijelaskan.','Penjelasan Saudara belum didukung dokumen.','Kami tetap pada koreksi ini.','Coba jelaskan lagi dasar hukumnya.']);}
function fShort(f){return f.tax+' · '+fmtRp(f.amt);}
/* ---------- 5. BOSS BATTLE ---------- */
runPendampingan=function(t){if(t.data.dsp)return dRun(t);if(t.data.arcId){const D=arcToD(t);if(D){t.data={dsp:D.id,stage:D.stage};return dRun(t);}}finishTask(t,'ok');office();};
const _runLitOrig=runLitigasi;
runLitigasi=function(t){if(t.data.dsp)return dRun(t);if(t.data.trialId){const TR=TRIALS.get(t.data.trialId);if(TR&&['banding','gugatan','pk'].includes(TR.kind)){const D=trialToD(TR);t.data={dsp:D.id,stage:D.stage};return dRun(t);}}
  if(t.data.trialId&&TRIALS.get(t.data.trialId))return _runLitOrig(t);finishTask(t,'ok');office();};
function dRun(t){const D=S.dsp[t.data.dsp];if(!D){finishTask(t,'ok');office();return;}D.stage=t.data.stage||D.stage;const s=D.stage;
  if(STG[s].boss)return battle(t,D);if(s==='sp2')return stageSP2(t,D);if(['sb','sg'].includes(s))return stageLetter(t,D);if(['sub','tgp'].includes(s))return stageSUB(t,D);if(['sidang','sidg'].includes(s))return stageCourt(t,D);
  if(s==='mpk')return stagePK(t,D);if(s==='kmpk')return stageKMPK(t,D);if(s.indexOf('map')===0)return stageMAP(t,D);if(s.indexOf('apa')===0)return stageAPA(t,D);if(s==='ahli')return stageAhli(t,D);finishTask(t,'ok');office();}
function credMax(){return Math.round(80+eff('KOM')*0.6+eff('INT')*0.4);}
function spMaxF(){return Math.round(14+eff('ANL')*0.25+eff('STA')*0.15);}
function dHead(D){const ch=CHAIN[CHAIN_KIND(D)]||[];return '<div class="tl">'+ch.map(x=>'<span class="'+(x===D.stage?'on':ch.indexOf(x)<ch.indexOf(D.stage)?'ok':'')+'">'+esc(STG[x].n.split(' · ')[1]||STG[x].n)+'</span>').join('')+'</div>';}
function CHAIN_KIND(D){return STG[D.stage]?STG[D.stage].chain:D.kind;}
function battle(t,D){if(D.stage==='kbr'&&!D.kbrF)return kbrFormal(t,D,()=>battle(t,D));const stg=STG[D.stage];const B={t,D,stg,turn:1,maxT:stg.turns,cred:credMax(),credMax:credMax(),sp:spMaxF(),spMax:spMaxF(),tgt:0,log:[],debuff:0,stun:0,buff:0,defend:0,used:{},extUsed:false,disclosed:false,phase2:false,allies:alliesFor(),fx:null,over:false,demand:-1,start:D.F.map(f=>Object.assign({},f))};
  B.F=D.F.filter(f=>f.st==='open');window.__B=B;if(!B.F.length)return dWrap(B,true);B.tgt=0;if(D.stage==='kbr'&&D.kbrBonus)B.cred=Math.max(30,B.cred+D.kbrBonus*2);
  sceneKPP();if(stg.boss==='penelaah')setBg(room({wall:'#e9e4d8',floor:'#a59a87',win:'small',desk:'table',deskX:80,deskY:244,props:['shelf','frames'],sign:'RUANG KEBERATAN',brandCol:'#1f4e79',signX:210,signW:175,signFs:12}));
  setChars([{w:stg.boss,pos:'right',ex:'neutral'},{w:'me',pos:'left',ex:'think'}]);
  const intro={p2dk:['Selamat pagi. Saya '+NPC.ar.n+', Account Representative.','Surat permintaan penjelasan atas data dan/atau keterangan (SP2DK) untuk '+D.client.name+' sudah terbit. Tanggapi paling lama 14 hari; ketidaksetujuan harus disertai bukti.'],
    bahas:['Tanggapan tertulis belum menjawab semua data kami. Hari ini pembahasan, didampingi '+NPC.kasi.n+'.','Bila perlu kami juga melakukan kunjungan ke tempat usaha. Hasilnya dituangkan dalam berita acara.'],
    pts:['Ini Pembahasan Temuan Sementara, paling lambat sebulan sebelum jangka waktu pengujian berakhir.','Saudara boleh menyerahkan buku, data, atau menghadirkan saksi, ahli, atau pihak ketiga.'],
    pahp:['Pembahasan Akhir Hasil Pemeriksaan. Ini kesempatan terakhir sebelum risalah dan berita acara ditandatangani.','Perbedaan yang tersisa terbatas pada dasar hukum koreksi bisa Saudara bawa ke Tim Quality Assurance.'],
    kbr:['Saya '+NPC.penelaah.n+', penelaah keberatan. Surat keberatan Saudara sudah kami terima.','Kami uji kembali seluruh koreksi. Dokumen yang tidak diberikan saat pemeriksaan tidak dapat dipertimbangkan (Pasal 26A ayat (4) KUP).']}[D.stage]||['Mari kita mulai.'];
  say(intro.map((x,i)=>({w:stg.boss,ex:i?'talk':'neutral',t:x})).concat([{w:'me',pos:'left',ex:'smirk',t:'Kami siap, '+NPC[stg.boss].n+'. Sebagai kuasa '+D.client.name+', izinkan kami menanggapi.',fx:()=>cutin('BATTLE!','#ffd765')}]),()=>{setMusic('tense',true);bDraw(B);});}
function bossHP(B){return B.F.reduce((a,f)=>a+(f.st==='open'?f.hp:0),0);}function bossMax(B){return B.F.length*100;}
function bDraw(B){const D=B.D,stg=B.stg,L=B.F;if(L[B.tgt]&&L[B.tgt].st!=='open'){const k=L.findIndex(f=>f.st==='open');if(k>=0)B.tgt=k;}
  const days=stg.chain==='sp2dk'&&D.stage==='p2dk'?Math.max(0,(B.maxT-B.turn+1)*3)+' hari':(B.maxT-B.turn+1)+' giliran';
  const unit=(f,i)=>{const sc=f.scan?(f.valid?'<span class="tg" title="Koreksi benar">✅</span>':'<span class="tg" title="Bisa dibantah">⚔️</span>'):'';const dm=B.demand===i&&f.st==='open'?'<span class="tg" style="right:14px">📄</span>':'';
    const stx=f.st==='won'?'❌ Batal':f.st==='conceded'?'🤝 Diakui':'';return '<div class="bt-unit '+(i===B.tgt&&f.st==='open'?'sel ':'')+(f.st!=='open'?'done':'')+'" data-u="'+i+'">'+sc+dm+'<span class="nm">'+esc(f.tax)+'</span>'+fmtRp(f.amt)+(stx?'<div>'+stx+'</div>':'<div class="hpb"><i style="width:'+f.hp+'%"></i></div>')+(B.fx&&B.fx.u===i?'<div class="dmg '+B.fx.c+'">'+esc(B.fx.t)+'</div>':'')+'</div>';};
  const boss=NPC[stg.boss],aide=stg.aide&&B.phase2?NPC[stg.aide]:null;
  const mem=(look,n,ex)=>'<div class="mem"><div class="sp">'+chibi(look,{ex})+'</div>'+esc(n)+'</div>';
  const me=lookOf('me');const cur=L[B.tgt];
  P('<div class="bt"><div class="bt-top"><span><b>'+esc(stg.n)+'</b> · '+esc(D.client.name)+'</span><span class="bt-chip">⏳ '+days+'</span></div>'+dHead(D)+
    '<div class="bt-field'+(stg.boss==='penelaah'?' court':'')+'"><div class="bt-boss"><span style="text-align:right"><b>'+esc(boss.n)+'</b>'+(aide?' + '+esc(aide.n):'')+'<br><span class="mut" style="color:#cfe0ff">'+esc(boss.role)+'</span><div class="hpb" style="width:150px"><i style="width:'+Math.round(bossHP(B)/bossMax(B)*100)+'%"></i></div><span style="font-size:10px">Keyakinan koreksi '+Math.round(bossHP(B)/bossMax(B)*100)+'%</span>'+(B.stun?'<br>💫 kehilangan giliran':'')+(B.debuff?'<br>🔻 serangan melemah ('+B.debuff+')':'')+'</span>'+
    (aide?'<div class="sp">'+chibi(NPC[stg.aide].look,{ex:'neutral'})+'</div>':'')+'<div class="sp">'+chibi(boss.look,{ex:B.phase2?'angry':'neutral'})+'</div></div>'+
    '<div class="bt-en">'+L.map(unit).join('')+'</div>'+
    '<div class="bt-pt">'+mem(me,S.name.split(' ')[0],B.cred<B.credMax*0.3?'sad':'smirk')+B.allies.map(a=>mem(a.look,a.n,'smile')).join('')+
    '<div class="stats"><div class="row sp"><span>Kredibilitas</span><b>'+B.cred+'/'+B.credMax+'</b></div><div class="hpb g"><i style="width:'+Math.max(0,B.cred/B.credMax*100)+'%"></i></div><div class="row sp" style="margin-top:3px"><span>Fokus</span><b>'+B.sp+'/'+B.spMax+'</b></div><div class="hpb b"><i style="width:'+(B.sp/B.spMax*100)+'%"></i></div>'+(B.buff?'<div style="color:#ffd765">✍️ Dalil berikutnya +40%</div>':'')+(B.fx&&B.fx.u==='me'?'<div style="position:relative"><div class="dmg '+B.fx.c+'">'+esc(B.fx.t)+'</div></div>':'')+'</div></div></div>'+
    (cur&&cur.st==='open'?'<div class="pt-card"><b>🎯 '+esc(cur.tax)+'</b> · '+fmtRp(cur.amt)+'<br>'+esc(cur.txt)+'</div>':'')+
    (B.over?'<button class="btn gold" id="bEnd" style="width:100%;margin-top:8px">📋 Tutup tahap & lihat hasil</button>':
    '<div class="bt-cmd"><button data-c="arg">⚔️ Dalil</button><button data-c="ev">📁 Bukti</button><button data-c="sk">✨ Keahlian</button><button data-c="ok">🤝 Akui</button><button data-c="al" '+(B.allies.some(a=>!B.used[a.id])?'':'disabled')+'>👥 Sekutu</button><button data-c="def">🛡️ Rehat</button></div>')+
    '<div class="bt-log">'+B.log.slice(-4).map(x=>'<div class="'+(x[1]||'')+'">'+x[0]+'</div>').join('')+'</div></div>',true);
  B.fx=null;on('[data-u]',el=>{const i=+el.dataset.u;if(B.F[i].st==='open'){B.tgt=i;bDraw(B);}});on('#bEnd',()=>dWrap(B));
  on('[data-c]',el=>{const c=el.dataset.c;const f=B.F[B.tgt];if(!f||f.st!=='open')return;({arg:()=>bArg(B,f),ev:()=>bEv(B,f),sk:()=>bSkill(B,f),ok:()=>bConcede(B,f),al:()=>bAlly(B,f),def:()=>{B.sp=Math.min(B.spMax,B.sp+6);B.cred=Math.min(B.credMax,B.cred+6);B.defend=1;bLog(B,'🛡️ Kamu menata ulang berkas dan mengatur napas. Fokus +6, kredibilitas +6.','gd');bEnemy(B);}})[c]();});}
function bLog(B,t,c){B.log.push([t,c]);}
function bHit(B,f,i,dmg,label,crit){dmg=Math.max(0,Math.round(dmg));f.hp=Math.max(0,f.hp-dmg);B.fx={u:i,t:dmg?'-'+dmg:'MISS',c:dmg?(crit?'crit':''):'miss'};
  if(f.hp<=0&&f.st==='open'){f.st='won';bLog(B,'💥 Koreksi '+esc(f.tax)+' '+fmtRp(f.amt)+' <b>BATAL!</b>','c');SFX.ok();}if(crit)shake();}
function bArg(B,f){const L=fArgs(B.D,f);const m=modal('<h3>⚔️ Dalil untuk: '+esc(f.tax)+'</h3><div class="mut">'+esc(f.txt)+'</div><div class="bt-sub">'+L.map(x=>'<button class="opt" data-a="'+x.i+'">'+esc(x.t)+'</button>').join('')+'</div><button class="btn ghost" id="x" style="width:100%">Batal</button>');
  on('#x',closeModal,m);on('[data-a]',el=>{closeModal();const x=L.find(y=>y.i===+el.dataset.a);const i=B.F.indexOf(f);
    if(f.valid){B.cred-=8;B.fx={u:i,t:'KEBAL',c:'miss'};bLog(B,'🛡️ '+esc(NPC[B.stg.boss].n)+': "Data kami kuat. Dalil itu tidak mengubah fakta." Kredibilitas −8.','r');SFX.bad();}
    else if(x.ok===2){const combo=f.evOK;let d=(34+eff('ANL')/4)*(B.buff?1.4:1)*(combo?1.35:1)*(B.stg.written&&B.buff?1.1:1);B.buff=0;bHit(B,f,i,d,'',combo);bLog(B,(combo?'⚡ KOMBO dalil + bukti! ':'⚔️ Dalil tepat. ')+'<b>'+esc(x.t)+'</b>','gd');if(combo)cutin('TELAK!','#ffd765');}
    else if(x.ok===1){bHit(B,f,i,14+eff('ANL')/10);bLog(B,'⚔️ Dalil kurang kuat: koreksi sedikit melemah.');B.buff=0;}
    else{B.cred-=10;B.fx={u:'me',t:'-10',c:''};bLog(B,'❌ Dalil keliru. Kredibilitas −10. 📘 '+esc(fLesson(f)),'r');SFX.bad();B.buff=0;}
    bEnemy(B);},m);}
function bEv(B,f){const D=B.D;const peri=['pts','pahp','kbr'].includes(D.stage)&&D.docsDone;const m=modal('<h3>📁 Ajukan bukti untuk: '+esc(f.tax)+'</h3><div class="mut">'+(peri?'Dokumen yang tidak dipinjamkan saat diminta dianggap tidak diberikan (PMK 15/2025 Pasal 12 ayat (4)); dokumen pihak ketiga 🏦 masih boleh diserahkan sampai BA PAHP.':'Pilih dokumen yang membantah koreksi.')+'</div><div class="bt-sub">'+
    D.evs.map(id=>{const e=evDef(D,id);const blk=peri&&!D.given[id]&&!(e.third);return '<button class="opt'+(blk?' lockr':'')+'" data-e="'+esc(id)+'" '+(blk?'disabled':'')+'><b>'+(e.third?'🏦 ':'')+esc(e.n)+'</b>'+(f.hintEv===id?' <span style="color:#ffd765">🔎 kunci</span>':'')+'<br><span class="mut">'+esc(e.d||'')+(blk?' · ⛔ dianggap tidak diberikan':'')+'</span></button>';}).join('')+'</div><button class="btn ghost" id="x" style="width:100%">Batal</button>');
  on('#x',closeModal,m);on('[data-e]',el=>{closeModal();const id=el.dataset.e;const i=B.F.indexOf(f);if(B.demand>=0)B.demand=-1;
    if(!f.valid&&id===f.ev){f.evOK=true;const d=(30+eff('TEL')/4)*(B.buff?1.4:1);B.buff=0;bHit(B,f,i,d,'',false);bLog(B,'📁 <b>'+esc(evDef(D,id).n)+'</b> — sangat efektif!','gd');}
    else{B.cred-=7;B.fx={u:'me',t:'-7',c:''};bLog(B,'📁 '+esc(evDef(D,id).n)+(f.valid?' tidak membantah fakta koreksi.':' tidak relevan untuk koreksi ini.')+' Kredibilitas −7.','r');SFX.bad();}
    bEnemy(B);},m);}
function bSkill(B,f){const groups={};SKILLS.forEach(s=>{if(s.stages&&!s.stages.includes(B.D.stage))return;(groups[s.cat]=groups[s.cat]||[]).push(s);});
  const CN={akt:'📊 Akuntansi',ppn:'🧾 PPN',pph21:'👥 PPh 21',pbb:'🗺️ PBB',sek:'🚢 Sektoral',fin:'💹 Keuangan',huk:'⚖️ Hukum',tp:'🧩 Transfer pricing',intl:'🌐 Internasional',data:'🖥️ Data',any:'🎓 Akademik',scan:'🔎 Analisis',kom:'🗣️ Komunikasi',strat:'📌 Strategi prosedural'};
  const m=modal('<h3>✨ Keahlian · Fokus '+B.sp+'/'+B.spMax+'</h3><div class="mut">Kelemahan koreksi ini: <b>'+esc(f.scan||f.wk?WEAK_N[f.weak]||f.weak:'???')+'</b> (pakai 🔮/🧠 untuk mengungkap). Keahlian terkunci butuh sertifikasi, gelar, atau stat tertentu.</div>'+
    Object.keys(CN).filter(k=>groups[k]).map(k=>'<div style="margin-top:6px;font-weight:800;color:var(--gold);font-size:12.5px">'+CN[k]+'</div>'+groups[k].map(s=>{const ok=reqOK(s.req);const usedX=(s.eff==='ext'&&B.extUsed)||(s.eff==='disclose'&&B.disclosed);const cant=!ok||usedX||B.sp<s.sp;
      return '<button class="opt'+(ok?'':' lockr')+'" data-s="'+s.id+'" '+(cant?'disabled':'')+'>'+s.ic+' <b>'+esc(s.n)+'</b> <span class="mut">· '+s.sp+' fokus</span>'+(s.d?'<br><span class="mut">'+esc(s.d)+'</span>':'')+(ok?'':'<br><span class="rq">🔒 '+esc(reqTxt(s.req))+'</span>')+(usedX?'<br><span class="mut">sudah dipakai</span>':'')+'</button>';}).join('')).join('')+
    '<button class="btn ghost" id="x" style="width:100%;margin-top:6px">Batal</button>');
  on('#x',closeModal,m);on('[data-s]',el=>{closeModal();const s=SKILLS.find(x=>x.id===el.dataset.s);bUseSkill(B,f,s);},m);}
function bUseSkill(B,f,s){B.sp-=s.sp;const i=B.F.indexOf(f);gains({[s.cat==='kom'?'KOM':s.cat==='huk'?'INT':'ANL']:0.6},true);
  if(s.eff==='scan'){f.scan=1;f.wk=1;bLog(B,'🔮 '+esc(f.tax)+': '+(f.valid?'koreksi ini tampaknya <b>benar</b>. Pertimbangkan mengakui.':'koreksi ini <b>bisa dibantah</b>. Kelemahan: '+esc(WEAK_N[f.weak]||f.weak)+'.'),'c');return bDraw(B);}
  if(s.eff==='scanAll'){B.F.forEach(x=>{x.scan=1;x.wk=1;});bLog(B,'🧠 Semua koreksi terpetakan.','c');return bDraw(B);}
  if(s.eff==='hint'){f.hintEv=f.valid?null:f.ev;bLog(B,f.valid?'🔎 Tidak ada dokumen yang membantah koreksi ini.':'🔎 Bukti kunci ditandai: '+esc(evDef(B.D,f.ev).n),'c');return bDraw(B);}
  if(s.eff==='heal'){const h=Math.round(s.pow+eff('KOM')/5);B.cred=Math.min(B.credMax,B.cred+h);if(s.id==='eq')B.demand=-1;B.fx={u:'me',t:'+'+h,c:'heal'};bLog(B,s.ic+' '+esc(s.n)+': kredibilitas +'+h,'gd');return bEnemy(B);}
  if(s.eff==='debuff'){B.debuff=2;bLog(B,'🗣️ Pembahasan mencair; tekanan fiskus melemah.','gd');return bEnemy(B);}
  if(s.eff==='buff'){B.buff=1;bLog(B,'✍️ Surat tanggapan disusun rapi: dalil/bukti berikutnya +40%.','gd');return bDraw(B);}
  if(s.eff==='ally'){B.used={};bLog(B,'🧭 Tim siap membantu lagi.','gd');return bDraw(B);}
  if(s.eff==='stun'){B.stun=1;bHit(B,f,i,f.valid?0:s.pow);bLog(B,'📜 Cacat prosedur diungkap. Fiskus harus menata ulang argumen.','c');return bEnemy(B);}
  if(s.eff==='ext'){B.extUsed=true;B.maxT+=2;bLog(B,'⏳ Pemberitahuan perpanjangan diterima KPP sebelum jatuh tempo: +7 hari.','gd');return bDraw(B);}
  if(s.eff==='disclose'){B.disclosed=true;let n=0;B.F.forEach(x=>{if(x.valid&&x.st==='open'){x.st='conceded';x.disc=1;n++;}});gains({INT:2},true);bLog(B,n?'📝 Pengungkapan ketidakbenaran disampaikan untuk '+n+' koreksi (sanksi bunga Pasal 8 ayat (5) KUP, bukan Pasal 13). Integritas naik.':'📝 Tidak ada ketidakbenaran yang perlu diungkapkan — tapi berkasnya rapi.','gd');return bDraw(B);}
  if(s.eff==='expert'){const ex=B.allies.find(a=>!B.used[a.id]);if(!ex){bLog(B,'Tidak ada saksi/ahli yang bisa dihadirkan lagi.','r');return bDraw(B);}B.used[ex.id]=1;bHit(B,f,i,f.valid?0:(ALLY_W[ex.id.replace('sp_','')]===f.weak?60:32),'',true);bLog(B,'👨‍🏫 '+esc(ex.n)+' hadir sebagai '+(ex.id.indexOf('sp_')===0?'pihak ketiga':'ahli')+' dan menerangkan fakta.','gd');return bEnemy(B);}
  if(f.valid){B.fx={u:i,t:'KEBAL',c:'miss'};bLog(B,s.ic+' '+esc(s.n)+': koreksi ini memang benar — keahlian tidak bisa membantahnya.','r');return bEnemy(B);}
  const match=s.cat==='any'||s.cat===f.weak;const d=s.pow*(s.cat===f.weak?1.5:s.cat==='any'?1:0.45)*(1+eff(s.cat==='huk'?'INT':'ANL')/300);bHit(B,f,i,d,'',s.cat===f.weak);
  bLog(B,s.ic+' '+esc(s.n)+(s.cat===f.weak?' — <b>sangat efektif!</b>':match?'':' — kurang efektif.'),s.cat===f.weak?'c':'');if(s.cat===f.weak)cutin(s.n.split(' ')[0].toUpperCase()+'!','#cfe9ff');bEnemy(B);}
function bAlly(B,f){const av=B.allies.filter(a=>!B.used[a.id]);if(!av.length)return;const m=modal('<h3>👥 Minta bantuan sekutu</h3>'+av.map(a=>'<button class="opt" data-a="'+a.id+'"><div class="row"><div style="width:40px;height:56px">'+chibi(a.look,{ex:'smile'})+'</div><div><b>'+esc(a.n)+'</b><br><span class="mut">Keahlian: '+esc(a.w==='scan'?'membaca pola pemeriksa (ungkap semua koreksi)':a.w==='hint'?'menemukan bukti kunci':WEAK_N[a.w]||'umum')+'</span></div></div></button>').join('')+'<button class="btn ghost" id="x" style="width:100%">Batal</button>');
  on('#x',closeModal,m);on('[data-a]',el=>{closeModal();const a=B.allies.find(x=>x.id===el.dataset.a);B.used[a.id]=1;const i=B.F.indexOf(f);
    if(a.w==='scan'){B.F.forEach(x=>{x.scan=1;x.wk=1;});bLog(B,'👥 '+esc(a.n)+' membaca pola pemeriksa: semua koreksi terpetakan.','c');return bDraw(B);}
    if(a.w==='hint'){f.hintEv=f.valid?null:f.ev;bLog(B,'👥 '+esc(a.n)+(f.valid?': "Berkasnya memang tidak ada yang membantah."':' menemukan '+esc(evDef(B.D,f.ev).n)+' di arsip.'),'c');return bDraw(B);}
    if(a.w==='kom'){B.cred=Math.min(B.credMax,B.cred+20);B.debuff=Math.max(B.debuff,1);bLog(B,'👥 '+esc(a.n)+' meredakan suasana. Kredibilitas +20.','gd');return bEnemy(B);}
    if(f.valid){B.fx={u:i,t:'KEBAL',c:'miss'};bLog(B,'👥 '+esc(a.n)+': "Yang ini memang benar. Lebih baik kita akui."','r');return bEnemy(B);}
    const hit=a.w===f.weak||a.w==='any';bHit(B,f,i,hit?56:24,'',hit);bLog(B,'👥 '+esc(a.n)+(hit?' menghantam tepat di keahliannya!':' membantu sebisanya.'),hit?'c':'');if(hit)cutin('ASSIST!','#ffe0f0');bEnemy(B);},m);}
function bConcede(B,f){const i=B.F.indexOf(f);f.st='conceded';if(f.valid){B.cred=Math.min(B.credMax,B.cred+12);gains({INT:1.5},true);B.fx={u:'me',t:'+12',c:'heal'};bLog(B,'🤝 Koreksi '+esc(f.tax)+' diakui dan akan dibetulkan. Sikap kooperatif menaikkan kredibilitas. 📘 '+esc(fLesson(f)),'gd');}
  else bLog(B,'🤝 Koreksi diakui… padahal bisa dibantah. 📘 '+esc(fLesson(f)),'r');bEnemy(B);}
function bEnemy(B){if(bCheck(B))return bDraw(B);const boss=NPC[B.stg.boss];
  setTimeout(()=>{if(B.stun){B.stun=0;bLog(B,'💫 '+esc(boss.n)+' menata ulang berkas dan kehilangan giliran.');}
    else{const open=B.F.filter(f=>f.st==='open');const hurt=open.filter(f=>!f.valid&&f.hp<100);let act='atk';const r=Math.random();
      if(hurt.length&&r<0.22)act='heal';else if(B.demand<0&&r<0.45)act='dem';
      if(B.demand>=0&&B.F[B.demand]&&B.F[B.demand].st==='open'&&act!=='heal'){const d=Math.round(9*B.stg.pow);B.cred-=d;bLog(B,'📄 Dokumen yang diminta tidak segera diberikan: kredibilitas −'+d+'.','r');B.demand=-1;}
      if(act==='heal'){const f=pick(hurt);f.hp=Math.min(100,f.hp+15);bLog(B,'📊 '+esc(boss.n)+' menambahkan data pihak ketiga: koreksi '+esc(f.tax)+' menguat (+15).','r');}
      else if(act==='dem'){const k=B.F.findIndex(f=>f.st==='open'&&!f.valid);B.demand=k>=0?k:B.F.findIndex(f=>f.st==='open');bLog(B,'📄 '+esc(boss.n)+' meminta dokumen pendukung untuk koreksi '+esc((B.F[B.demand]||{}).tax||'')+'. Jawab dengan 📁 Bukti di giliranmu.','r');}
      else{const f=pick(open)||B.F[0];let d=(7+2*gI(B.D.grade))*B.stg.pow*(1-Math.min(0.45,(eff('KOM')+eff('INT'))/420))*(B.debuff?0.6:1)*(B.defend?0.5:1)*rnd(0.85,1.15);d=Math.round(d);B.cred-=d;B.fx={u:'me',t:'-'+d,c:''};bLog(B,'🗯️ '+esc(boss.n)+': "'+esc(fFisk(f))+'" Kredibilitas −'+d+'.','r');$('#stage').classList.add('hit');setTimeout(()=>$('#stage').classList.remove('hit'),360);}
      if(B.stg.aide&&B.phase2&&Math.random()<0.6){const d2=Math.round((5+gI(B.D.grade))*B.stg.pow*(B.defend?0.5:1));B.cred-=d2;bLog(B,'🗯️ '+esc(NPC[B.stg.aide].n)+' menambahkan pertanyaan tajam. Kredibilitas −'+d2+'.','r');}}
    B.defend=0;if(B.debuff)B.debuff--;B.turn++;
    if(!B.phase2&&bossHP(B)<=bossMax(B)*0.55){B.phase2=true;bLog(B,'⚠️ '+(B.stg.aide?esc(NPC[B.stg.aide].n)+' ikut masuk ke pembahasan!':esc(boss.n)+' mulai serius.'),'c');setChars([{w:B.stg.aide||B.stg.boss,pos:'right',ex:'angry'},{w:'me',pos:'left',ex:'smirk'}]);}
    bCheck(B);bDraw(B);},420);}
function bCheck(B){if(B.over)return true;const open=B.F.filter(f=>f.st==='open');if(!open.length){B.over=true;bLog(B,'🏁 Semua koreksi ditangani.','c');return true;}
  if(B.cred<=0){B.cred=0;B.over=true;bLog(B,'😵 Kredibilitas habis: pembahasan ditutup, koreksi yang tersisa tetap berdiri.','r');return true;}
  if(B.turn>B.maxT){B.over=true;bLog(B,'⌛ Jangka waktu habis'+(B.D.stage==='p2dk'&&!B.extUsed?' — perpanjangan 7 hari tidak dimanfaatkan':'')+'.','r');return true;}return false;}
/* ---------- 6. Hasil tahap & rantai ---------- */
function fRes(f){if(f.st==='won')return{saved:f.amt,ok:1};if(f.st==='conceded')return f.valid?{paid:f.amt,ok:1}:{paid:f.amt,ok:0};if(f.valid)return{paid:0,stand:f.amt,ok:0.5};return{saved:Math.round(f.amt*(1-f.hp/100)),stand:Math.round(f.amt*f.hp/100),ok:(100-f.hp)/100};}
function dScore(F){if(!F.length)return 1;return F.reduce((a,f)=>a+fRes(f).ok,0)/F.length;}
function dWrap(B,empty){const D=B.D,t=B.t;const F=B.F;const sc=empty?1:dScore(F);const q=sc>=0.85?'best':sc>=0.6?'ok':sc>=0.35?'risky':'wrong';
  const saved=F.reduce((a,f)=>a+(f.st==='won'?f.amt:0),0);D.saved+=saved;D.paid+=F.reduce((a,f)=>a+(f.st==='conceded'?f.amt:0),0);
  const r=payout(t,q);const sf=successFee(saved);if(sf){if(S.track==='own'){S.money+=sf;S.incomeM+=sf;S.yrIncome+=sf;}else S.bonusM+=sf;r.money+=sf;}
  const dk=addKM(dTopic(D),Math.max(0,sc));finishTask(t,q);S.cnt.dsp=(S.cnt.dsp||0)+1;if(q==='best')S.cnt.dspWin=(S.cnt.dspWin||0)+1;S.cnt.saved=(S.cnt.saved||0)+saved;
  F.forEach(f=>{if(f.st==='open'&&!f.valid)f.hp=Math.min(100,f.hp+(D.stage==='p2dk'?15:20));});
  const next=dNext(D,F,B);setMusic('work');
  P('<div class="box"><h3><span>📋 Hasil · '+esc(STG[D.stage]?STG[D.stage].n:'')+'</span>'+gBadge(t.grade,t.stars)+'</h3>'+dHead(D)+'<div class="verdict v-'+q+'">'+({best:'MENANG TELAK',ok:'MENANG',risky:'SEBAGIAN',wrong:'KALAH'})[q]+'</div>'+
    F.map(f=>{const x=fRes(f);return '<div class="pt-card">'+(f.st==='won'?'❌ <b>Batal</b>':f.st==='conceded'?(f.valid?'🤝 <b>Diakui (tepat)</b>':'⚠️ <b>Diakui, padahal bisa dibantah</b>'):f.valid?'⛔ <b>Tetap (memang benar)</b>':'⏳ <b>Sisa '+f.hp+'%</b>')+' · '+esc(f.tax)+' '+fmtRp(f.amt)+'<br><span class="mut">'+esc(f.txt)+'</span><br><span class="mut">📘 '+esc(fLesson(f))+'</span>'+(fBasis(f)?'<div class="legal"><span>§ '+esc(fBasis(f))+'</span></div>':'')+'</div>';}).join('')+
    rewardHTML(r,dTopic(D),dk)+(sf?'<div class="mut">Success fee: '+fmtRp(sf)+' (dari koreksi batal '+fmtRp(saved)+')</div>':'')+'<div class="stmt">'+next+'</div><button class="btn gold" id="cl" style="width:100%">Kembali ke inbox</button></div>');
  on('#cl',()=>{sceneOffice('smile');office();});checkAch();save();}
function successFee(saved){if(!saved)return 0;const cap=FEE.litigasi*GMULT[Math.min(4,pGradeI())]*2;return Math.round(Math.min(saved*(S.track==='own'?0.02:0.002),S.track==='own'?cap:cap*0.1)/1000)*1000;}
function dTopic(D){const tc={};D.F.forEach(f=>{const tp=f.topic||'kup_pp';tc[tp]=(tc[tp]||0)+1;});return Object.keys(tc).sort((a,b)=>tc[b]-tc[a])[0]||'kup_pp';}
function dOpen(D){return D.F.filter(f=>f.st==='open');}
function dNext(D,F,B){const op=dOpen(D);const valOpen=op.filter(f=>f.valid),invOpen=op.filter(f=>!f.valid);const cl=D.client.name;
  if(D.stage==='p2dk'){if(!op.length){D.done='tutup';return '✅ Tanggapan sesuai. KPP menerbitkan surat pemberitahuan perkembangan dan kegiatan permintaan penjelasan ditutup (PMK 111/2025 Pasal 8 ayat (2)).';}
    D.stage='bahas';S.tasks.push(dTask(D,ri(3,4)));return '📨 Tanggapan belum menjawab semua data. KPP mengundang '+cl+' untuk pembahasan dan dapat melakukan kunjungan (PMK 111/2025 Pasal 6 ayat (11)). Tahap berikutnya masuk inbox.';}
  if(D.stage==='bahas'){if(!op.length){D.done='tutup';return '✅ Berita acara pelaksanaan P2DK ditandatangani. Koreksi yang diakui dibetulkan lewat pembetulan SPT; kegiatan ditutup.';}
    D.done='periksa';const E=newDisputeFrom(D,'periksa');return '⚠️ Masih ada '+op.length+' pos yang tidak disepakati. Hasilnya: <b>usulan pemeriksaan</b> (PMK 111/2025 Pasal 8 ayat (1) huruf p). '+(E?'Pemeriksaan '+cl+' akan dimulai beberapa hari lagi.':'');}
  if(D.stage==='pts'){D.stage='pahp';return sphpInline(D);}
  if(D.stage==='pahp'){const stand=op.reduce((a,f)=>a+(f.valid?f.amt:Math.round(f.amt*f.hp/100)),0)+D.F.filter(f=>f.st==='conceded').reduce((a,f)=>a+f.amt,0);
    if(invOpen.length&&D.tipe!=='Spesifik'&&!D.qaDone){D.qa=1;return '⚖️ Masih ada perbedaan pendapat. Kamu bisa mengajukan <b>pembahasan dengan Tim Quality Assurance</b> paling lama 3 hari kerja setelah risalah ditandatangani (PMK 15/2025 Pasal 19). <button class="btn sm gold" id="bQA" style="margin-top:6px">Ajukan pembahasan Tim QA</button> <button class="btn sm ghost" id="bNoQA" style="margin-top:6px">Tanda tangani BA PAHP</button>';}
    return skpText(D);}
  if(D.stage==='kbr'){const rem=op;if(!rem.length){D.done='kbr-ok';return '✅ Keputusan Keberatan: <b>mengabulkan seluruhnya</b>. Total koreksi batal sepanjang kasus: '+fmtRp(D.saved)+'.';}
    if(S.certs.kuasa){D.stage='sb';D.F.forEach(f=>{if(f.st==='open')f.acc=28+Math.round((100-f.hp)/3);});S.tasks.push(dTask(D,ri(4,6)));return '⚖️ Keputusan Keberatan: <b>'+(rem.length<D.F.length?'mengabulkan sebagian':'menolak')+'</b>. '+cl+' menunjukmu sebagai kuasa banding ke Pengadilan Pajak (3 bulan sejak keputusan diterima). Tugas Surat Banding masuk inbox.';}
    D.done='kbr';return '⚖️ Keputusan Keberatan: sebagian koreksi tetap. Untuk banding dibutuhkan Izin Kuasa Hukum Pengadilan Pajak — klien menunjuk kuasa lain.';}
  return '';}
function skpText(D){const op=dOpen(D);const stand=op.reduce((a,f)=>a+(f.valid?f.amt:Math.round(f.amt*f.hp/100)),0);const disc=D.F.filter(f=>f.disc).length;
  if(!op.length){D.done='lhp';return '📄 LHP terbit; SKP sesuai hasil pembahasan'+(disc?' (dengan pengungkapan ketidakbenaran: sanksi bunga Pasal 8 ayat (5) KUP)':'')+'. Tidak ada sengketa tersisa.';}
  D.stage='kbr';D.F.forEach(f=>{if(f.st==='open'){f.hp=Math.min(100,f.valid?100:f.hp+20);}});S.tasks.push(dTask(D,ri(4,6)));
  return '📄 SKP terbit dengan koreksi tersisa ±'+fmtRp(stand)+'. '+D.client.name+' mengajukan <b>keberatan</b> (paling lama 3 bulan sejak SKP dikirim; WP wajib melunasi pajak yang disetujui dalam PAHP). Tugas keberatan masuk inbox.';}
function newDisputeFrom(D,kind){const E=Object.assign({},D);E.id='d'+(S.nid++);E.kind=kind;E.stage=kind==='periksa'?'sp2':kind;E.F=D.F.filter(f=>f.st==='open').map(f=>Object.assign({},f,{hp:100,scan:0,wk:0,evOK:0}));E.saved=0;E.paid=0;E.given={};E.docsDone=false;E.qa=0;E.qaDone=0;E.done=null;
  if(kind==='periksa'){const pool=dArchPool('periksa',D.client.kk,Math.max(gI(D.grade),1)).filter(a=>!E.F.some(f=>f.k===a.id));if(pool.length&&Math.random()<0.7)E.F.push(makeFinding(pick(pool),{V:coName(),F:pick(FOR),P:pick(NAMES_M),CITY:pick(CITY),Y:'2025',A:0,kk:D.client.kk},D.grade));E.tipe=E.F.length>=3?'Lengkap':'Terfokus';E.evs=dEvidenceList(E);}
  S.dsp[E.id]=E;dQueue(E,E.stage,ri(3,6),CHAIN_N[kind]+' '+D.client.name+' dimulai');return E;}
/* QA & SKP dipanggil setelah render hasil PAHP */
const _dWrap34=dWrap;dWrap=function(B,empty){_dWrap34(B,empty);const D=B.D;if(!D.qa||D.qaDone)return;
  on('#bQA',()=>{D.qaDone=1;stageQA(D);});on('#bNoQA',()=>{const el=document.querySelector('#panel .stmt');D.qaDone=1;if(el)el.innerHTML=skpText(D);save();});
  on('#cl',()=>{if(!D.qaDone){D.qaDone=1;skpText(D);save();}sceneOffice('smile');office();});};
/* ---------- 7. Pemeriksaan: SP2 & peminjaman dokumen, SPHP ---------- */
function stageSP2(t,D){sceneKPP();setChars([{w:'pemeriksa',pos:'right',ex:'neutral'},{w:'me',pos:'left',ex:'think'}]);let score=0;
  const Q=[{q:'Tim pemeriksa datang ke kantor '+D.client.name+'. Apa yang berhak kamu minta lebih dulu?',o:['Tanda Pengenal Pemeriksa Pajak dan Surat Perintah Pemeriksaan','Uang jaminan pemeriksaan','Rekaman CCTV kantor pajak','Daftar temuan final'],a:0,ex:'PMK 15/2025 Pasal 8 ayat (1): WP berhak meminta Tanda Pengenal Pemeriksa, SP2, surat perubahan tim, dan penjelasan alasan & tujuan pemeriksaan.'},
    {q:'Tipe pemeriksaan ini: '+D.tipe+'. Berapa jangka waktu pengujiannya paling lama?',o:[{Lengkap:'5 bulan',Terfokus:'3 bulan',Spesifik:'1 bulan'}[D.tipe],'12 bulan','2 minggu','6 bulan'],a:0,ex:'PMK 15/2025 Pasal 6 ayat (2): Lengkap 5 bulan, Terfokus 3 bulan, Spesifik 1 bulan sejak Surat Pemberitahuan Pemeriksaan disampaikan sampai SPHP. PAHP & pelaporan paling lama 30 hari kerja.'},
    {q:D.tipe==='Terfokus'?'Hak khusus WP dalam Pemeriksaan Terfokus adalah…':'Hak WP dalam Pemeriksaan untuk menguji kepatuhan adalah…',o:[D.tipe==='Terfokus'?'Menerima pemberitahuan tertulis pos SPT, data, atau kewajiban yang diperiksa':'Menghadiri Pembahasan Akhir Hasil Pemeriksaan pada waktunya','Menolak meminjamkan buku tanpa konsekuensi','Menunda pemeriksaan sampai tahun depan','Memilih sendiri anggota tim pemeriksa'],a:0,ex:'PMK 15/2025 Pasal 8 ayat (2).'}];
  const ask=k=>{if(k>=Q.length)return docs();const x=Q[k];const ord=shuffle(x.o.map((o,j)=>({o,j})));
    P('<div class="box"><h3><span>🪪 '+esc(STG.sp2.n)+'</span>'+gBadge(t.grade,t.stars)+'</h3>'+dHead(D)+'<div class="mut">Pemeriksaan '+esc(D.tipe)+' · '+esc(D.client.name)+(D.tipe==='Spesifik'?' · pertemuan awal dikecualikan; hak & kewajiban disampaikan tertulis':'')+'</div><p><b>'+esc(x.q)+'</b></p>'+ord.map((y,i)=>'<button class="opt" data-k="'+y.j+'"><b>'+'ABCD'[i]+'.</b>'+esc(y.o)+'</button>').join('')+'</div>');
    on('.opt',el=>{const ok=+el.dataset.k===x.a;if(ok)score++;document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(+b.dataset.k===x.a)b.classList.add('good');else if(b===el)b.classList.add('bad');});
      const d=document.createElement('div');d.innerHTML='<div class="mut" style="margin-top:6px">📘 '+esc(x.ex)+'</div><button class="btn gold" id="nx" style="width:100%;margin-top:6px">Lanjut</button>';$('#panel .box').appendChild(d);on('#nx',()=>ask(k+1));ok?SFX.ok():SFX.bad();});};
  const docs=()=>{const cap=3+(eff('TEL')>=30?1:0)+(eff('TEL')>=45?1:0)+(eff('KPM')>=30?1:0)+(S.staff.length>=2?1:0)+(spActive('dina')?1:0);const sel={};
    const draw=()=>{const n=Object.keys(sel).length;P('<div class="box"><h3><span>📂 Peminjaman dokumen (1 bulan)</span><span class="mut">'+n+'/'+cap+'</span></h3><div class="mut">Pemeriksa meminta buku, catatan, dan dokumen. Kapasitas timmu menyiapkan <b>'+cap+'</b> dokumen sebelum batas 1 bulan (naik dengan TEL, KPM, staf, dan Bintang Firma admin). Peringatan tertulis datang pada minggu ke-2 dan ke-3. Dokumen yang terlambat <b>dianggap tidak diberikan</b> (PMK 15/2025 Pasal 12). Dokumen 🏦 dari pihak ketiga boleh menyusul sampai BA PAHP.</div>'+
      D.evs.map(id=>{const e=evDef(D,id);return '<button class="opt" data-e="'+esc(id)+'" style="'+(sel[id]?'border-color:var(--green);background:#0f2d1c':'')+'">'+(sel[id]?'✅ ':'⬜ ')+(e.third?'🏦 ':'')+'<b>'+esc(e.n)+'</b><br><span class="mut">'+esc(e.d||'')+'</span></button>';}).join('')+
      '<button class="btn gold" id="go" style="width:100%;margin-top:8px">Serahkan dokumen</button></div>');
      on('[data-e]',el=>{const id=el.dataset.e;if(sel[id])delete sel[id];else if(Object.keys(sel).length<cap)sel[id]=1;else toast('Kapasitas penyiapan dokumen penuh');draw();});
      on('#go',()=>{D.given=Object.assign({},sel);D.docsDone=true;const need=[...new Set(D.F.filter(f=>!f.valid).map(f=>f.ev))];const got=need.filter(id=>sel[id]||evDef(D,id).third).length;
        const sc=(score/Q.length)*0.4+(need.length?got/need.length:1)*0.6;const q=sc>=0.85?'best':sc>=0.6?'ok':sc>=0.35?'risky':'wrong';const r=payout(t,q);const dk=addKM('kup_pp',sc);finishTask(t,q);
        D.stage=D.tipe==='Spesifik'?'pahp':'pts';S.tasks.push(dTask(D,ri(3,5)));
        P('<div class="box"><h3>📂 Berita acara peminjaman dokumen</h3>'+dHead(D)+'<div class="verdict v-'+q+'">'+got+'/'+need.length+' dokumen kunci diberikan tepat waktu</div><div class="mut">Hak WP dijawab tepat: '+score+'/'+Q.length+'.</div>'+(got<need.length?'<div class="stmt">Sebagian dokumen kunci tidak diserahkan dalam 1 bulan. Dokumen itu tidak bisa dipakai di pembahasan dan keberatan (Pasal 26A ayat (4) KUP).</div>':'')+rewardHTML(r,'kup_pp',dk)+'<p class="mut">'+(D.tipe==='Spesifik'?'Pemeriksaan Spesifik tidak memakai Pembahasan Temuan Sementara. Berikutnya: SPHP & PAHP.':'Berikutnya: Pembahasan Temuan Sementara.')+'</p><button class="btn gold" id="cl" style="width:100%">Kembali ke inbox</button></div>');on('#cl',office);save();});};
    draw();};
  say([{w:'pemeriksa',ex:'neutral',t:'Selamat pagi. Saya '+NPC.pemeriksa.n+', ketua tim pemeriksa. Ini Surat Pemberitahuan Pemeriksaan '+D.tipe+' untuk '+D.client.name+'.'},{w:'me',pos:'left',ex:'think',t:'Baik. Sebelum mulai, izinkan kami memastikan beberapa hal.'}],()=>ask(0));}
function sphpInline(D){const op=dOpen(D);if(!op.length){D.stage='pahp';S.tasks.push(dTask(D,ri(2,4)));return '📨 SPHP terbit tanpa koreksi tersisa. PAHP tinggal formalitas — tugas masuk inbox.';}
  setTimeout(()=>{const sel={};const end=Date.now()+Math.max(20,10+op.length*8)*1000;let iv=null;
    const draw=()=>{const left=Math.max(0,Math.round((end-Date.now())/1000));const m=modal('<h3>📨 SPHP & daftar temuan · ⏱ '+left+' dtk</h3><div class="mut">Tanggapan tertulis paling lama <b>5 hari kerja</b> (PMK 15/2025 Pasal 18 ayat (2)). Setuju = dibetulkan; tidak setuju = dibawa ke PAHP.</div>'+
      op.map((f,i)=>'<div class="pt-card"><b>'+esc(f.tax)+'</b> '+fmtRp(f.amt)+(f.valid?'':' · sisa '+f.hp+'%')+'<br><span class="mut">'+esc(f.txt)+'</span><div class="row" style="margin-top:4px"><button class="btn sm '+(sel[i]==='y'?'green':'ghost')+'" data-y="'+i+'">Setuju</button><button class="btn sm '+(sel[i]==='n'?'red':'ghost')+'" data-n="'+i+'">Tidak setuju</button></div></div>').join('')+'<button class="btn gold" id="go" style="width:100%">Kirim tanggapan</button>');
      on('[data-y]',el=>{sel[+el.dataset.y]='y';draw();},m);on('[data-n]',el=>{sel[+el.dataset.n]='n';draw();},m);on('#go',fin,m);};
    const fin=(late)=>{clearInterval(iv);closeModal();let good=0;op.forEach((f,i)=>{if(late===true)return;if(sel[i]==='y'){f.st='conceded';if(f.valid)good++;}else if(!f.valid)good++;});
      toast(late===true?'⌛ Tanggapan SPHP tidak disampaikan: berita acara dibuat pemeriksa; semua pos dibawa ke PAHP.':'📨 Tanggapan SPHP terkirim ('+good+'/'+op.length+' sikap tepat)');S.tasks.push(dTask(D,ri(2,4)));save();};
    iv=setInterval(()=>{if(Date.now()>=end){fin(true);}else{const h=document.querySelector('#mbody h3');if(h)h.textContent='📨 SPHP & daftar temuan · ⏱ '+Math.max(0,Math.round((end-Date.now())/1000))+' dtk';}},1000);draw();},400);
  return '📨 SPHP datang bersama daftar temuan — tanggapi sebelum waktunya habis. PAHP masuk inbox setelahnya.';}
/* ---------- 8. Konversi kasus lama (arc) ---------- */
function arcToD(t){const A=ARCS.get(t.data.arcId);if(!A)return null;const st=S.arcState&&S.arcState[A.id];const stg=A.stages[t.data.stage];const map={sp2dk:'p2dk',periksa:'pts',keberatan:'kbr'};
  const F=[...(st?st.carried:[]).map(id=>findF(A,id)),...stg.findings].filter(Boolean).map(f=>({k:'arc:'+A.id+':'+f.id,txt:f.text,amt:f.amount,valid:!!f.valid,hp:100,st:'open',ev:'x_'+f.evidence,weak:'akt',tax:TOPICS[A.topic]?TOPICS[A.topic].n:'Pajak',topic:A.topic,lesson:f.lesson,win:f.win}));
  const D={id:'d'+(S.nid++),kind:stg.id==='sp2dk'?'sp2dk':stg.id==='periksa'?'periksa':'keberatan',client:Object.assign({kk:'badan'},A.client),grade:A.grade,F,stage:map[stg.id]||'p2dk',look:t.look,legacy:A.id,evx:{},given:{},docsDone:false,saved:0,paid:0,start:S.day,tipe:'Terfokus'};
  (A.evidence||[]).forEach(e=>D.evx['x_'+e.id]={n:e.n,d:e.d});D.evs=dEvidenceList(D);S.dsp[D.id]=D;return D;}
function trialToD(TR){const F=TR.statements.filter(s=>s.contra).map((s,i)=>({k:'tr:'+TR.id+':'+i,txt:s.text,amt:Math.round(rnd(2e8,2e9)/1e6)*1e6,valid:false,hp:100,st:'open',ev:'x_'+s.contra,weak:'huk',tax:TOPICS[TR.topic]?TOPICS[TR.topic].n:'Pajak',topic:TR.topic,lesson:s.win,win:s.win,press:s.press}));
  const D={id:'d'+(S.nid++),kind:TR.kind,client:Object.assign({kk:'badan'},TR.client),grade:TR.grade,F,stage:TR.kind==='gugatan'?'sg':TR.kind==='pk'?'mpk':'sb',look:genLook(),legacy:TR.id,evx:{},given:{},docsDone:false,saved:0,paid:0,start:S.day};
  (TR.evidence||[]).forEach(e=>D.evx['x_'+e.id]={n:e.n,d:e.d});D.evs=dEvidenceList(D);S.dsp[D.id]=D;return D;}
/* ---------- 9. Inbox: label tahap & alasan terkunci ---------- */
const _office34=office;office=function(){_office34();const open=S.tasks.filter(t=>!t.done&&t.data&&t.data.dsp);open.forEach(t=>{const D=S.dsp[t.data.dsp];if(!D)return;const el=document.querySelector('#panel [data-do="'+t.id+'"]');if(el){const card=el.closest('.task');const mut=card&&card.querySelector('.mut');if(mut&&!card.dataset.v34){card.dataset.v34=1;mut.insertAdjacentHTML('beforeend','<br>🧭 '+esc(CHAIN_N[STG[D.stage]?STG[D.stage].chain:D.kind]||'')+' · '+esc(D.client.kind||'')+(D.F&&D.F.length?' · '+D.F.filter(f=>f.st==='open').length+' koreksi aktif':''));}}});
  const box=document.querySelector('#panel .box');if(box&&!canPend()&&!S.flags.pendNote){const w=kuasaWhy();if(w)box.insertAdjacentHTML('beforeend','<div class="mut" style="margin-top:6px">🔒 '+esc(w)+'</div>');}};
