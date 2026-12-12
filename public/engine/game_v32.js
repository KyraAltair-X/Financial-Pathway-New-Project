/* ===================== v3.2 — silabus kursus, kelas malam, malam supercharged, save aman ===================== */
const SUBJ={akkeu:'Akuntansi Keuangan & Pelaporan Korporat',audit:'Audit & Asurans',sipi:'Sistem Informasi & Pengendalian Internal',mankeu:'Manajemen Keuangan',akman:'Akuntansi Biaya & Manajemen',strat:'Manajemen Stratejik',ekon:'Bisnis & Ekonomi',hukbis:'Hukum Bisnis',invest:'Investasi & Pasar Modal',pajak:'Perpajakan',etika:'Etika Profesi',soft:'Soft skill'};
/* s = kelompok materi (field subj di fakta/template/trivia); t = topik pajak yang ikut dipakai */
const SYLLABUS={
 brevetAB:[{n:'PPh Orang Pribadi',s:'pajak',t:['pph_op']},{n:'PPh Potong/Pungut & Unifikasi',s:'pajak',t:['pph_potput']},{n:'PPN & PPnBM',s:'pajak',t:['ppn']},{n:'KUP',s:'pajak',t:['kup_pp']},{n:'Bea Meterai',s:'pajak',t:['bea_meterai']}],
 speak:[{n:'Struktur pesan',s:'soft'},{n:'Delivery & presentasi',s:'soft'}],
 excel:[{n:'Rumus & referensi',s:'soft'},{n:'Analisis data',s:'soft'}],
 nego:[{n:'Persiapan & BATNA',s:'soft'},{n:'Taktik & kesepakatan',s:'soft'}],
 cafb:[{n:'Akuntansi Keuangan',s:'akkeu'},{n:'Bisnis & Ekonomi',s:'ekon'},{n:'Manajemen Keuangan',s:'mankeu'},{n:'Asurans & Sistem Informasi',s:['audit','sipi']},{n:'Hukum Bisnis & Perpajakan',s:['hukbis','pajak'],t:['pph_op','pph_potput','ppn','kup_pp']},{n:'Akuntansi Biaya & Manajemen',s:'akman'}],
 brevetC:[{n:'PPh Badan',s:'pajak',t:['pph_badan']},{n:'Akuntansi Pajak',s:'pajak',t:['akuntansi']},{n:'PBB P5L',s:'pajak',t:['pbb_p5l']},{n:'PPh Badan Internasional',s:'pajak',t:['pph_badan_intl']},{n:'Pajak Internasional',s:'pajak',t:['pajak_intl']}],
 cpma:[{n:'Akuntansi Manajemen',s:'akman'},{n:'Manajemen Keuangan',s:'mankeu'},{n:'Manajemen Stratejik',s:'strat'},{n:'Perpajakan Bisnis',s:'pajak',t:['pph_badan','akuntansi']}],
 ca:[{n:'Sistem Informasi & Pengendalian Internal',s:'sipi'},{n:'Pelaporan Korporat',s:'akkeu'},{n:'Manajemen Keuangan Lanjutan',s:'mankeu'},{n:'Akuntansi Manajemen Lanjutan',s:'akman'},{n:'Manajemen Stratejik',s:'strat'},{n:'Manajemen Perpajakan',s:'pajak',t:['pph_badan','ppn','pph_potput','akuntansi']},{n:'Audit & Asurans',s:'audit'}],
 cpaid:[{n:'Akuntansi Keuangan',s:'akkeu'},{n:'Auditing & Asurans',s:'audit'},{n:'Akuntansi Manajemen & Keuangan',s:['akman','mankeu']},{n:'Sistem Informasi & Pengendalian',s:'sipi'},{n:'Hukum Bisnis & Etika',s:['hukbis','etika'],t:['etika']},{n:'Perpajakan',s:'pajak',t:['pph_badan','ppn','akuntansi']}],
 acca:[{n:'Financial Reporting',s:'akkeu'},{n:'Audit & Assurance',s:'audit'},{n:'Performance Management',s:'akman'},{n:'Financial Management',s:'mankeu'},{n:'Strategic Business Leader',s:'strat'},{n:'Taxation (internasional)',s:'pajak',t:['pajak_intl','pph_badan_intl']}],
 cgma:[{n:'Strategi Bisnis',s:'strat'},{n:'Akuntansi Manajemen',s:'akman'},{n:'Manajemen Keuangan & Risiko',s:'mankeu'},{n:'Ekonomi Bisnis',s:'ekon'}],
 cfa:[{n:'Etika & Standar Profesional',s:'etika',t:['etika']},{n:'Ekonomi & Metode Kuantitatif',s:['ekon','mankeu']},{n:'Analisis Laporan Keuangan',s:'akkeu'},{n:'Ekuitas, Obligasi & Derivatif',s:'invest'},{n:'Manajemen Portofolio',s:'invest'}],
 s2:[{n:'Hukum Pajak & KUP',s:'pajak',t:['kup_pp']},{n:'PPh',s:'pajak',t:['pph_op','pph_badan','pph_potput']},{n:'PPN',s:'pajak',t:['ppn']},{n:'PBB & Bea Meterai',s:'pajak',t:['pbb_p5l','bea_meterai']}],
 adit:[{n:'Prinsip Pajak Internasional',s:'pajak',t:['pajak_intl']},{n:'Transfer Pricing & BUT',s:'pajak',t:['pph_badan_intl']},{n:'Global Lanjutan (BEPS, GloBE)',s:'pajak',t:['adv_global']}],
 llm:[{n:'Hukum Perjanjian Pajak',s:'pajak',t:['pajak_intl']},{n:'Atribusi Laba & TP',s:'pajak',t:['pph_badan_intl']},{n:'Sengketa & Arbitrase',s:'pajak',t:['adv_global']}],
 s3:[{n:'Teori & Kebijakan Pajak',s:'pajak',t:['kup_pp','adv_global']},{n:'PPh & PPN Lanjutan',s:'pajak',t:['pph_badan','ppn']},{n:'Pajak Internasional',s:'pajak',t:['pajak_intl','pph_badan_intl']}]};
function sylTxt(id){const s=SYLLABUS[id];return s?'<br><span style="font-size:11px">📚 Materi: '+s.map(x=>esc(x.n)).join(' · ')+'</span>':'';}
function sylPools(sb,maxG,pr){const ss=[].concat(sb.s||[]),tps=sb.t||[];
  const facts=[...FACTS.values()].filter(f=>(f.subj&&ss.includes(f.subj))||(!f.subj&&tps.includes(f.topic))).filter(f=>maxG==null||gI(f.g)<=maxG+1);
  const tpls=[...TEMPLATES.values()].filter(t=>((t.subj&&ss.includes(t.subj))||(!t.subj&&tps.includes(t.topic)&&t.topic!=='softskill')||(ss.includes('soft')&&t.topic==='softskill'&&pr&&(t.tags||[]).includes(pr.id)))&&(maxG==null||gI(t.g)<=maxG));
  const tv=pr?progTrivia(pr.id).filter(t=>t.subj?ss.includes(t.subj):true):[];
  return {facts,tpls,tps,ss,tv};}
function curSubj(pr){const syl=SYLLABUS[pr.id];return syl?syl[(S.study&&S.study.i||0)%syl.length]:null;}
/* materi satu pertemuan mengikuti silabus: 1 materi dosen + 1 fakta + 1 kasus dari mata uji hari itu */
function meetingItems(pr){const st=S.study;st.used=st.used||[];const used=new Set(st.used);const out=[];const maxG=Math.min(4,gI(pr.g)+1);
  const syl=SYLLABUS[pr.id]||[{n:pr.n,s:'pajak',t:PROG_TOPICS[pr.id]||[]}];const sb=syl[(st.i||0)%syl.length];const P=sylPools(sb,maxG,pr);
  const tvKey=t=>'tv:'+pr.id+':'+TRIVIA.indexOf(t);
  const tvSub=P.tv.filter(t=>t.subj&&!used.has(tvKey(t))),tvGen=P.tv.filter(t=>!t.subj&&!used.has(tvKey(t)));
  if(tvSub.length)out.push(tvItem(pick(tvSub),pr));else if(!P.facts.length&&tvGen.length)out.push(tvItem(pick(tvGen),pr));
  const fs=shuffle(P.facts.filter(f=>!used.has(f.id)));const pref=fs.filter(f=>!S.clues[f.id]);for(const f of (pref.length?pref:fs)){if(out.length>=2)break;out.push(f);}
  const t=pickTpl(P.tpls.filter(x=>!used.has('g:'+x.id)),4)||pickTpl(P.tpls,0);if(t){const c=genCase(t);if(c)out.push(caseItem(c));}
  for(let k=0;out.length<3&&k<6&&P.tpls.length;k++){const t2=pickTpl(P.tpls.filter(x=>!out.some(o=>o.tpl===x.id)),0);if(!t2)break;const c2=genCase(t2);if(c2)out.push(caseItem(c2));}
  if(out.length<3&&tvGen.length)out.push(tvItem(pick(tvGen),pr));
  for(let k=0;out.length<3&&k<syl.length*2;k++){const Q=sylPools(pick(syl),maxG,pr);const f=pick(Q.facts.filter(x=>!out.includes(x)));if(f)out.push(f);else if(Q.tpls.length){const c=genCase(pick(Q.tpls));if(c)out.push(caseItem(c));}}
  while(out.length<3&&progTrivia(pr.id).length){out.push(tvItem(pick(progTrivia(pr.id)),pr));}
  out.forEach(it=>st.used.push(it.id));if(st.used.length>500)st.used=st.used.slice(-500);st.subj=sb.n;return out.slice(0,3);}
/* ujian 50 soal tersebar merata per mata uji silabus */
function sylExam(pr,o){const syl=SYLLABUS[pr.id];if(!syl)return null;const n=EXAM_N,out=[],seen=new Set();const maxG=o.maxG==null?4:o.maxG;
  const add=q=>{if(!q||out.length>=n)return false;const k=(q.sc||'')+'|'+q.q+'|'+q.o.join('/');if(seen.has(k))return false;seen.add(k);out.push(q);return true;};
  (o.trivia||[]).slice(0,Math.round(n*0.2)).forEach(add);
  const left=n-out.length;const per=syl.map((_,i)=>Math.floor(left/syl.length)+(i<left%syl.length?1:0));
  syl.forEach((sb,i)=>{const P=sylPools(sb,maxG,pr);let k=0;const want=per[i];const inc=q=>{if(k<want&&add(q)){k++;return true;}return false;};
    shuffle(P.facts.slice()).slice(0,Math.round(want*0.4)).forEach(f=>inc(factQ(f)));
    if(P.tps.length)shuffle(activeCases().filter(c=>P.tps.includes(c.topic)&&(!o.cert||c.tier>=1))).slice(0,Math.round(want*0.15)).forEach(c=>inc(caseClue(caseQ(c))));
    const cnt={};let g=0;while(k<want&&P.tpls.length&&g++<want*8){const least=Math.min(...P.tpls.map(t=>cnt[t.id]||0));const tp=pick(P.tpls.filter(t=>(cnt[t.id]||0)===least));cnt[tp.id]=(cnt[tp.id]||0)+1;const c=genCase(tp);if(c)inc(genExamQ(c));}
    if(k<want)shuffle(P.facts.slice()).forEach(f=>inc(factQ(f)));});
  if(out.length<n)(o.trivia||[]).forEach(add);
  for(let i=0;out.length<n&&i<n*4;i++){const P=sylPools(pick(syl),maxG,pr);if(P.tpls.length){const c=genCase(pick(P.tpls));if(c)add(genExamQ(c));}else if(P.facts.length)add(factQ(pick(P.facts)));}
  if(out.length<Math.min(25,n))return null;
  if(pr.id==='ca'&&S.certs.cafb)out.forEach(q=>{if(!q.strike&&q.o&&q.o.length>2&&Math.random()<0.35){const wr=q.o.map((x,k)=>k).filter(k=>k!==q.a);q.strike=[pick(wr)];q.clue='💡 Dasar dari CAFB';}});
  return shuffle(out).slice(0,n);}
/* fakta bisnis/akuntansi: mahir hanya bila punya sertifikasi akuntansi/keuangan setara */
function isExpert(f){if(f.topic==='bisnis')return ['cafb','ca','cpaid','acca','cgma','cpma','cfa'].some(c=>S.certs[c]&&gI(CERT_GRADE[c])>=gI(f.g));
  const L=(TOPICS[f.topic]||{}).lvl;if(pGradeRaw()>=gI(f.g))return true;if(S.certs.ukpC)return true;if(S.certs.ukpB&&(L==='A'||L==='B'))return true;if(S.certs.ukpA&&L==='A')return true;if(S.certs.adit&&['pajak_intl','adv_global','pph_badan_intl'].includes(f.topic))return true;return false;}
/* ---------- kelas malam ---------- */
function classInfo(){if(!S.study)return null;const pr=PROGRAMS.find(p=>p.id===S.study.id);if(!pr)return null;const lim=isSat()?2:1;const done=S.study.cday===S.day?(S.study.cn||0):0;
  return {pr,lim,done,can:done<lim,exam:!!(S.study.exam||S.study.i>=studyN()),sb:curSubj(pr)};}
function classDay(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);if(!pr){S.study=null;return cb();}const n=studyN();if(S.study.exam||S.study.i>=n){S.study.exam=true;return finalExam(cb);}
  const items=meetingItems(pr);const sbn=S.study.subj||pr.n;sceneClass((S.study.course?'KURSUS ':'KELAS ')+pr.n.toUpperCase());setChars([{w:pr.lect,ex:'talk'}]);setMusic('study');
  const teach=items.filter(it=>it.kind==='tv'||!it.kind).slice(0,2).map(it=>({w:pr.lect,ex:'talk',t:it.f}));
  say([{w:pr.lect,ex:'talk',t:'Selamat malam. Pertemuan '+(S.study.i+1)+' dari '+n+(S.study.course?' kursus persiapan ':' kelas ')+pr.n+'. Materi malam ini: '+sbn+'.'},...teach,{w:pr.lect,ex:'smirk',t:'Tiga pertanyaan, termasuk satu latihan kasus. '+S.name+', silakan.'}],()=>{
    v3Quiz({title:(S.study.course?'Kursus ':'Kelas ')+pr.n,sub:'Pertemuan '+(S.study.i+1)+'/'+n+' · '+sbn,items,penalty:false},(ok,nn)=>{const st=Object.keys(pr.eff)[0];if(ok>=2)S.stats[st]++;S.study.i++;if(S.study.i>=n)S.study.exam=true;addXP(4+ok*2);
      if(pr.id==='cafb'||(SYLLABUS[pr.id]||[]).some(x=>[].concat(x.s).some(k=>!['pajak','soft','etika'].includes(k))))S.km.bisnis=clamp((S.km.bisnis||0)+ok*1.5,0,100);save();
      setChars([{w:pr.lect,ex:ok===nn?'smile':'neutral'}]);say([{w:pr.lect,ex:ok===nn?'smile':'neutral',t:ok===nn?'Sempurna. Catatanmu akan sangat membantu di ujian.':ok>=2?'Bagus. '+st+' +1 untuk kerja kerasmu.':'Pelajari lagi pembahasannya. Materi ini keluar di ujian.'},...(S.study.exam?[{w:pr.lect,ex:'talk',t:'Itu pertemuan terakhir. Sesi kelas berikutnya adalah ujian akhir: '+EXAM_N+' soal.'}]:[])],cb);});});}
function evening(){if(S.eve<=0)return lobby();sceneLobby('neutral');const dow=dp(S.day).dow;const here=[...ICS.values()].filter(ic=>ic.days.includes(dow));const ci=classInfo();
  const cls=ci?'<button class="btn '+(ci.can?'gold':'ghost')+'" id="bCls" style="width:100%;margin-top:8px;text-align:left" '+(ci.can?'':'disabled')+'>'+(ci.exam?'📝 Ujian akhir '+esc(ci.pr.n)+' · '+EXAM_N+' soal':'📘 Kelas '+esc(ci.pr.n)+' · pertemuan '+(S.study.i+1)+'/'+studyN()+(ci.sb?'<br><span style="font-size:11px">Materi: '+esc(ci.sb.n)+'</span>':''))+(ci.can?'<br><span style="font-size:11px">1 slot'+(ci.lim>1?' · Sabtu boleh '+ci.lim+' sesi':'')+'</span>':'<br><span style="font-size:11px">Sudah ikut kelas hari ini</span>')+'</button>':'';
  P('<div class="box"><h3><span>'+(S.phase==='libur'?'🏖️ Akhir pekan':'🌙 Malam')+'</span><span class="mut">'+S.eve+' slot · '+statChip('STA','slot '+eveSlots())+'</span></h3><div class="mut">Satu kegiatan per slot. Hari kerja 3–5 kegiatan, Sabtu 5–8 (naik bersama STA).</div>'+cls+
    '<div class="row" style="margin-top:8px"><button class="btn big" id="bIn" style="flex:1">🏠 Indoor<br><span class="mut" style="font-size:11px">baca buku, belajar, menulis</span></button><button class="btn gold big" id="bOut" style="flex:1">🌃 Outdoor<br><span style="font-size:11px">relasi, quest, mini-game</span></button></div>'+
    (here.length?'<div class="mut" style="margin-top:8px">Malam ini: '+here.map(ic=>esc(ic.n.split(' ')[0])+' di '+esc((LOCS.get(ic.loc)||{}).n||ic.loc)).join(' · ')+'</div>':'')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('#bIn',indoor);on('#bOut',()=>maybeEvent('eve',outdoorMap));
  on('#bCls',()=>{const c=classInfo();if(!c||!c.can)return;useSlot();S.study.cn=(S.study.cday===S.day?(S.study.cn||0):0)+1;S.study.cday=S.day;save();hud();classDay(()=>{save();hud();if(S.eve>0)evening();else lobby();});});}
/* ---------- migrasi save 3.1 → 3.2 ---------- */
function v32Fields(o){o.km=o.km||{};TOPIC_KEYS.forEach(k=>{if(o.km[k]==null)o.km[k]=0;});o.flags=o.flags||{};if(!o.flags.v32){o.flags.v32=1;o.flags.v32from=o.flags.v31?'3.1':'3.x';}
  if(o.study){if(o.study.cday==null)o.study.cday=-1;if(o.study.cn==null)o.study.cn=0;}
  return o;}
function restoreSave(txt){let o=null;try{o=JSON.parse((txt||'').trim());}catch(e){o=null;}
  if(!o||typeof o!=='object'||!o.name||o.day==null||!(o.v===2||o.v===3)){toast('Teks save tidak dikenali');return false;}
  S=v3Fields(o);save();buildRegistry();hud();toast('✅ Save dipulihkan: '+S.name+' · hari '+(S.day+1));lobby();return true;}
async function downloadSave(){const fn='taxpro-save-'+(S.name||'pemain').replace(/\W+/g,'_')+'-hari'+(S.day+1)+'.json';const data=JSON.stringify(S);
  try{if(window.claude&&typeof window.claude.use==='function'){const dl=await window.claude.use('downloads');if(dl){try{await dl.save({filename:fn,data});toast('Save diunduh');}catch(e){toast('Unduhan dibatalkan; pakai Salin save');}return;}}}catch(e){}
  try{const b=new Blob([data],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast('Save diunduh');}catch(e){toast('Unduhan diblokir; pakai Salin save');}}
