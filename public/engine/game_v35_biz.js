/* ===================== TaxPro Story v3.5 — GRUP USAHA (Holding): KKP · KJA · KAP · KJPP · PPJK ===================== */
/* Rekening pribadi dipisah dari kas setiap badan usaha. Field "firma" lama (money, rep, staff, office, brand, partners, tasks, …)
   kini dibaca lewat accessor: konteks pribadi → S._p, konteks badan usaha → S.biz.ents[id]. Semua fitur lama (inbox, delegasi,
   headhunter, partner, sengketa) otomatis bekerja per badan usaha. */
const ENT_KEYS=['money','rep','staff','office','brand','partners','tasks','incomeM','yrIncome','yrBest','commM','pity','firm','rivals'];
let ENT_VIEW=null,ENT_FORCE,ENT_UI='work',ENT_LAST=null;
function entCur(o){o=o||S;const b=o&&o.biz;if(!b||!b.ents)return null;let id;
  if(ENT_FORCE!==undefined)id=ENT_FORCE;else if(ENT_VIEW)id=ENT_VIEW;else if(o.phase==='kerja'&&ENT_UI==='work'&&b.workAt&&b.workAt!=='me')id=b.workAt;
  return id&&id!=='me'?b.ents[id]||null:null;}
function withEnt(id,fn){const pv=ENT_FORCE;ENT_FORCE=id||'me';try{return fn();}finally{ENT_FORCE=pv;}}
function v35Install(o){if(!o||o.__acc)return o;o._p=o._p||{};
  ENT_KEYS.forEach(k=>{const d=Object.getOwnPropertyDescriptor(o,k);if(d&&!d.get){if(o._p[k]===undefined)o._p[k]=d.value;delete o[k];}});
  ENT_KEYS.forEach(k=>Object.defineProperty(o,k,{configurable:true,enumerable:false,get(){const e=entCur(o);return (e||o._p)[k];},set(v){const e=entCur(o);(e||o._p)[k]=v;}}));
  Object.defineProperty(o,'__acc',{value:1,enumerable:false,configurable:true});return o;}
const entList=()=>S&&S.biz?Object.values(S.biz.ents).sort((a,b)=>BIZ_ORD.indexOf(a.t)-BIZ_ORD.indexOf(b.t)):[];
const allPartners=()=>entList().reduce((a,e)=>a.concat(e.partners||[]),[]);
const grpWealth=()=>S._p.money+entList().reduce((a,e)=>a+Math.max(0,e.money),0);
const maxOffice=()=>entList().reduce((a,e)=>Math.max(a,e.office||0),0);

/* ---------- 1. Jenis badan usaha ---------- */
const BIZ_ORD=['kkp','kja','kap','kjpp','ppjk'];
const BIZ_T={
 kkp:{n:'Kantor Konsultan Pajak',ab:'KKP',ic:'🏛️',c:'#5b8def',min:5e6,fee:1,suf:'',form:'firma',
  req:()=>izinKP().ok,reqT:()=>'Izin Konsultan Pajak: lulus UKP (SKK) + Ujian Profesi Konsultan Pajak',basis:'PMK 55/2026 & PMK 44/2026',
  tpl:null,topics:null,lit:true,pos:['Junior Associate','Associate','Senior Associate','Supervisor','Manager','Senior Manager','Tax Director'],
  asset:{id:'moot',n:'Ruang sidang tiruan & arsip putusan',d:'+1 kesabaran pemeriksa & +1 kredibilitas sidang per 2 level'},
  rival:[['Garuda Tax Partners',150,1.35],['Nusantara & Co',120,1.45],['Meridian Global',200,1.28],['Atlas Fiscal',90,1.55]]},
 kja:{n:'Kantor Jasa Akuntansi',ab:'KJA',ic:'📒',c:'#4fa9e0',min:10e6,fee:0.85,suf:' Accounting',form:'firma',
  req:()=>!!S.certs.izinab,reqT:()=>'Izin Akuntan Berpraktik: PPAK/CA + Ujian Akuntan Berpraktik',basis:'PMK 216/PMK.01/2017',
  tpl:['jurnal','susut','pph21','unifikasi'],topics:['akuntansi','bisnis'],pos:['Staf Pembukuan','Akuntan Junior','Akuntan Senior','Supervisor','Manajer','Senior Manajer','Pemimpin KJA'],
  asset:{id:'erp',n:'Software akuntansi cloud',d:'Tugas kepatuhan −0,25 jam per level (min. 0,5 jam)'},
  rival:[['Sentosa Accounting',70,1.4],['Prima Pembukuan',60,1.5],['Ledger Nusantara',90,1.3]]},
 kap:{n:'Kantor Akuntan Publik',ab:'KAP',ic:'🔎',c:'#c9a227',min:50e6,fee:1.35,suf:' dan Rekan',form:'persekutuan',
  req:()=>!!S.certs.izinap,reqT:()=>'Izin Akuntan Publik: CPA Indonesia + Ujian Akuntan Publik + pengalaman',basis:'UU 5/2011 & PMK 186/PMK.01/2021',
  tpl:['audit','opini'],topics:['akuntansi','bisnis'],pos:['Auditor Junior','Auditor Senior','Supervisor','Asisten Manajer','Manajer','Senior Manajer','Partner Penanggung Jawab'],
  asset:{id:'caat',n:'Audit analytics (CAAT)',d:'+3% akurasi staf per level'},
  rival:[['KAP Wirawan & Rekan',180,1.3],['KAP Hadi Sutanto',150,1.35],['KAP Big-Four Lokal',260,1.22]]},
 kjpp:{n:'Kantor Jasa Penilai Publik',ab:'KJPP',ic:'🏢',c:'#7fbf5a',min:50e6,fee:1.25,suf:' dan Rekan (KJPP)',form:'persekutuan',
  req:()=>!!S.certs.izinpp,reqT:()=>'Izin Penilai Publik: pendidikan Penilai + Ujian Sertifikasi Penilai + pengalaman',basis:'PMK 101/PMK.01/2014 s.t.d.d. PMK 228/PMK.01/2019',
  tpl:['nilai','susut'],topics:['penilaian','pbb_p5l'],pos:['Surveyor','Penilai Junior','Penilai Senior','Reviewer','Manajer Penilaian','Penilai Publik Senior','Pemimpin Rekan'],
  asset:{id:'bdp',n:'Bank data pembanding properti',d:'+4% fee per level'},
  rival:[['KJPP Asta & Rekan',120,1.35],['KJPP Mega Appraisal',100,1.45],['KJPP Delta Valuasi',160,1.3]]},
 ppjk:{n:'Perusahaan Pengurusan Jasa Kepabeanan',ab:'PPJK',ic:'🚢',c:'#35c4b4',min:100e6,fee:0.9,suf:' Logistik',form:'pt',
  req:()=>!!S.certs.ahlikpb,reqT:()=>'Sertifikat Ahli Kepabeanan (kursus + ujian)',basis:'PMK 219/PMK.04/2019',
  tpl:['pabean','kpbpb'],topics:['kepabeanan'],pos:['Staf Dokumen','Ahli Kepabeanan','Koordinator Lapangan','Supervisor','Manajer Operasional','General Manager','Direktur'],
  asset:{id:'ceisa',n:'Integrasi CEISA & armada',d:'+1 klien per hari per 2 level'},
  rival:[['Samudra Cargo PPJK',110,1.4],['Bandar Logistik',90,1.5],['Pelabuhan Prima',140,1.32]]}};
const ENT_LV=['Rintisan','Butik','Menengah','Nasional','Top Nasional','Regional','Global'];
const ASSETS=[{id:'it',ic:'💻',n:'Sistem TI & keamanan data',d:'+2% akurasi staf per level'},{id:'mkt',ic:'📣',n:'Pemasaran & branding',d:'+1 klien per hari per 2 level, peluang grade tinggi'},
 {id:'trn',ic:'🎓',n:'Akademi internal',d:'XP staf +15% per level'},{id:'lib',ic:'📚',n:'Perpustakaan & langganan database',d:'+1 petunjuk per 3 level, fee +2% per level'}];
const assetCost=(e,lv)=>Math.round(25e6*Math.pow(3.2,lv)*(1+e.office*0.6)/1e6)*1e6;
const aLv=(e,id)=>e&&e.assets?(e.assets[id]||0):0;
function newEnt(t,name,day){const T=BIZ_T[t];return{id:t,t,name,brand:name,since:day,money:0,rep:0,staff:[],office:0,partners:[],tasks:[],incomeM:0,yrIncome:0,yrBest:0,commM:0,pity:0,firm:null,
  rivals:T.rival.map(r=>({n:r[0],s:r[1],g:r[2]})),assets:{},auto:false,pool:{},branches:[],pv:{m:-1,out:0},lead:null,last:null,cnt:{tasks:0,best:0,proj:0},lpj:{}};}
function entLevel(e){return ENT_LV[Math.min(6,e.office||0)];}
function entDepth(e){return [2,3,4,5,6,7,7][Math.min(6,e.office||0)];}
function poolN(e){return Object.values(e.pool||{}).reduce((a,b)=>a+b,0);}
function headcount(e){return e.staff.length+poolN(e);}

/* ---------- 2. Migrasi & instalasi accessor ---------- */
function v35Fields(o){v35Install(o);o.flags=o.flags||{};o.biz=o.biz||{ents:{},workAt:'me',grp:0,name:null};const b=o.biz;b.ents=b.ents||{};if(b.grp==null)b.grp=0;
  if(!o.flags.v35){o.flags.v35=1;const p=o._p;
    if(o.track==='own'&&!b.ents.kkp){const e=newEnt('kkp',p.brand||o.name.toUpperCase(),o.flags.soloDay!=null?o.flags.soloDay:o.day);
      ['staff','office','partners','tasks','incomeM','yrIncome','yrBest','commM','pity','firm'].forEach(k=>{if(p[k]!==undefined)e[k]=p[k];});
      if(p.rivals&&p.rivals.length)e.rivals=p.rivals;e.rep=p.rep||0;p.rep=Math.round((p.rep||0)*0.6);e.money=Math.round(Math.max(0,p.money)*0.3/1e5)*1e5;p.money-=e.money;
      p.staff=[];p.office=0;p.partners=[];p.tasks=[];p.firm=null;p.incomeM=0;p.commM=0;p.pity=0;b.ents.kkp=e;b.workAt=o.phase==='kerja'?'kkp':'me';b.name=(p.brand||o.name)+' Group';o.flags.v35note=1;}}
  for(const id in b.ents){const e=b.ents[id];const d=newEnt(e.t||id,e.name||id,e.since||0);for(const k in d)if(e[k]==null)e[k]=d[k];}
  o.proj=o.proj||{st:[],items:[],lt:{},hist:[]};return o;}
const _v34F35=v34Fields;v34Fields=function(o){_v34F35(o);return v35Fields(o);};

/* ---------- 3. Efek badan usaha pada mesin lama ---------- */
function leadBonus(e){if(!e||!e.lead)return 0;const L=leadInfo(e.lead);if(!L)return 0;return 0.02*gI(L.grade)+0.01*(L.lv||1)+(L.rar!=null?0.015*L.rar:0);}
function leadInfo(id){if(!id)return null;if(ICS.has(id)){const x=S.icd[id];const d=ICS.get(id);return x?{n:d.n,grade:x.grade,lv:x.lv,rar:charRar(id),look:d.look,stats:x.stats}:null;}
  const sp=S.sp&&S.sp[id];const d=SPECIALS.get(id);return sp&&d?{n:d.n,grade:sp.grade,lv:sp.lv,rar:charRar(id),look:d.look,stats:{}}:null;}
function entFeeMult(e,t){const T=BIZ_T[e.t];let m=T.fee*(1+0.02*aLv(e,'lib'))*(1+leadBonus(e));if(e.t==='kjpp')m*=1+0.04*aLv(e,'bdp');m*=1+0.03*ltEff(e,'fee');return m;}
function hierBonus(e){if(!e)return 0;const lv=new Set(e.staff.map(s=>staffPos(e,s)));let n=0;lv.forEach(p=>{if(p>=3)n++;});return 0.02*n;}
function staffPos(e,s){return Math.max(0,Math.min(entDepth(e)-1,gI(s.grade)+Math.floor(((s.lv||1)-1)/2)));}
const _pay35=payout;payout=function(t,q,viaStaff){const e=entCur();let had='feeX' in t,fx=t.feeX;
  if(e)t.feeX=(t.feeX||1)*entFeeMult(e,t);else if(S.track==='own')t.feeX=(t.feeX||1)*0.85;
  const r0=S.rep;let r;try{r=_pay35(t,q,viaStaff);}finally{if(had)t.feeX=fx;else delete t.feeX;}
  if(e){e.cnt.tasks++;if(q==='best')e.cnt.best++;const d=S.rep-r0;if(d>0){S._p.repF=(S._p.repF||0)+d*0.5;const w=Math.floor(S._p.repF);if(w>0){S._p.rep+=w;S._p.repF-=w;}}}return r;};
const _schance35=staffChance;staffChance=function(st,t){let c=_schance35(st,t);const e=entCur();if(e){c+=0.02*aLv(e,'it')+hierBonus(e)+(e.t==='kap'?0.03*aLv(e,'caat'):0)+0.02*ltEff(e,'succ');}return clamp(c,0.25,0.98);};
const _canPend35=canPend;canPend=function(){const e=entCur();if(e&&e.t!=='kkp')return false;return _canPend35();};
const _tr35=tr;tr=function(t){let n=_tr35(t);const e=entCur();if(!e)return n;if(t==='hint')n+=Math.floor(aLv(e,'lib')/3)+(ltEff(e,'hint')>=3?1:0);if((t==='patience'||t==='heart')&&e.t==='kkp')n+=Math.floor(aLv(e,'moot')/2);return n;};

/* ---------- 4. Klien per jenis badan usaha ---------- */
const TAX_TPL=()=>Object.keys(TPL).filter(k=>!TPL[k].biz);
function kepTask(tk,g){const T=TPL[tk];if(!T)return null;const pool=COMPL.filter(c=>c.template===tk);if(pool.length<4)return null;const id=S.nid++;const stars=ri(1,5);const n=ri(5,Math.min(7,pool.length));const sc=T.noscale?1:Math.pow(GMULT[gI(g)],0.5);
  const items=shuffle(pool.slice()).slice(0,n).map(c=>({t:c.t.replace('{V}',pick(CO1)+' '+pick(CO2)).replace('{F}',pick(FOR)).replace('{P}',pick(NAMES_M)).replace('{CITY}',pick(CITY)),c:c.c,why:c.why,r:c.r,fix:c.fix,amt:c.min?Math.round(rnd(c.min,c.max)*sc/1e5)*1e5:0}));
  const cl=T.bumn?{name:'PT '+pick(BUMN1)+' '+pick(BUMN2)+' (Persero)',kind:'BUMN',sector:pick(SECT)}:{name:coName(),kind:'Badan',sector:pick(['Manufaktur','Distribusi','Jasa','Ritel','Konstruksi','Teknologi','Logistik','Properti'])};
  if(tk==='op'){const gg=pick(['m','f']);cl.name=(gg==='m'?'Pak ':'Bu ')+pick(gg==='m'?NAMES_M:NAMES_F);cl.kind='Orang pribadi';cl.g=gg;}
  const e=entCur();let h=Math.max(0.5,HOURS.kepatuhan-(eff('TEL')>=40?0.5:0)-(jobGrade('it')>=0?0.5:0));if(e&&e.t==='kja')h=Math.max(0.5,h-0.25*aLv(e,'erp'));if(e&&ltEff(e,'hours')>=2)h=Math.max(0.5,h-0.5);
  return{id,type:'kepatuhan',grade:g,stars,title:T.n,client:cl,look:genLook(cl.g),hours:h,due:S.day+ri(2,4),data:{tpl:tk,items,period:MONTHS[(dp(S.day).month+11)%12]}};}
function taskSec(){const e=entCur();if(e)return e.t;if(S&&S.track==='emp'&&S.emp&&S.emp.sec&&BIZ_T[S.emp.sec])return S.emp.sec;return null;}
const _mk35=makeTask;makeTask=function(type){const e=entCur();const sec=taskSec();
  if(type==='kepatuhan'){const gs=taskGrades();const g=pick(gs);const list=(sec&&BIZ_T[sec].tpl)?BIZ_T[sec].tpl:TAX_TPL();const has4=k=>TPL[k]&&COMPL.filter(c=>c.template===k).length>=4;let ok=list.filter(k=>has4(k)&&gI(TPL[k].g)<=gI(g));if(!ok.length)ok=list.filter(has4);
    if(!ok.length)return null;let tk=pick(ok);if((!sec||sec==='kkp')&&isSeason()&&Math.random()<.5)tk=ok.includes('badan')&&dp(S.day).month===3?'badan':ok.includes('op')?'op':tk;return kepTask(tk,g);}
  if(sec&&sec!=='kkp'){const tps=BIZ_T[sec].topics;if(type==='konsultasi'||type==='pendampingan'||type==='litigasi'){const g=pick(taskGrades());const has=tplPool({topics:tps,maxG:gI(g),noEtc:true}).length;
      if(!has||Math.random()<0.35)return makeTask('kepatuhan');const c=genForGrade(g,tps);if(!c||!tps.includes(c.topic))return makeTask('kepatuhan');const id=S.nid++;const ttl=(TOPICS[c.topic]||{n:''}).n+' · '+c.question;
      return{id,type:'konsultasi',grade:g,stars:c.difficulty||ri(1,4),title:ttl.length>64?ttl.slice(0,61)+'…':ttl,client:c.client||{name:coName(),kind:'Badan',sector:''},look:genLook(c.client&&c.client.g),hours:HOURS.konsultasi,due:S.day+ri(1,2),data:{caseId:c.id,gcase:c}};}}
  return _mk35(type);};
const _gen35=genTasks;genTasks=function(){const e=entCur();const made=_gen35();if(e){const extra=Math.floor(aLv(e,'mkt')/2)+(e.t==='ppjk'?Math.floor(aLv(e,'ceisa')/2):0)+(ltEff(e,'tasks')>=2?1:0);
    for(let i=0;i<extra&&S.tasks.filter(t=>!t.done).length<10;i++){const t=makeTask(Math.random()<0.5?'kepatuhan':'konsultasi');if(t){if(Math.random()<0.15*aLv(e,'mkt')/5)t.grade=GRADES[Math.min(4,gI(t.grade)+1)];S.tasks.push(t);made.push(t);}}}
  else if(S.track==='own'){const open=S.tasks.filter(t=>!t.done);while(open.length>4){const x=open.pop();S.tasks.splice(S.tasks.indexOf(x),1);}}
  return made;};
const _taskGrades35=taskGrades;taskGrades=function(){const e=entCur();if(e||S.track!=='own')return _taskGrades35();const top=Math.max(0,Math.min(pGradeI(),Math.floor(S.rep/150)+1));return [GRADES[top]].concat(top>0?[GRADES[top-1]]:[]);};

/* ---------- 5. Autopilot: badan usaha yang tidak kamu datangi hari ini tetap bekerja lewat SDM-nya ---------- */
const AUTO_FEE=[0.35e6,0.8e6,1.8e6,4e6,9e6];
function routineRev(e,share){let rev=0;const dm=Math.min(1.6,0.6+e.rep/400+0.1*aLv(e,'mkt'));const fm=entFeeMult(e)*(1+eff('KAR')/400);
  e.staff.forEach(s=>{if(s.busy)return;const p=clamp(0.35+((s.stats.ANL||20)+(s.stats.TEL||20))/250+hierBonus(e),0.3,0.95);rev+=AUTO_FEE[gI(s.grade)]*p*share;});
  for(const g in e.pool||{})rev+=AUTO_FEE[gI(g)]*0.55*e.pool[g]*share;return Math.round(rev*dm*fm/1e4)*1e4;}
function autoDay(e,worked){return withEnt(e.id,()=>{let done=0,late=0,rev=0;
  for(const t of S.tasks.filter(x=>!x.done)){if(t.due>S.day+1&&!worked)continue;if(worked)continue;const s=e.staff.filter(x=>!x.busy&&gI(x.grade)>=gI(t.grade)).sort((a,b)=>staffChance(b,t)-staffChance(a,t))[0];
    if(s&&(t.type==='kepatuhan'||t.type==='konsultasi')){t.by=s.id;const q=staffResult(t);payout(t,q,true);staffGain(s,q==='best'?12:5);t.done=true;t.q=q;done++;}
    else if(t.due<=S.day){t.done=true;t.q='late';late++;S.rep=Math.max(0,S.rep-1);if(t.data&&t.data.dsp&&S.dsp&&S.dsp[t.data.dsp])S.dsp[t.data.dsp].done=S.dsp[t.data.dsp].done||'lepas';}}
  S.tasks=S.tasks.filter(t=>!t.done);
  const share=worked?(e.office>=3?0.5:0):1;if(share>0){rev=routineRev(e,share);if(rev){S.money+=rev;S.incomeM+=rev;S.yrIncome+=rev;}}
  if(!worked&&Math.random()<0.15+0.03*aLv(e,'mkt'))S.rep+=1;return{done,late,rev};});}
function personalExpire(){return withEnt('me',()=>{let n=0;S.tasks.forEach(t=>{if(!t.done&&t.due<S.day){t.done=true;n++;S.rep=Math.max(0,S.rep-1);}});S.tasks=S.tasks.filter(t=>!t.done);return n;});}

/* ---------- 6. Berangkat kerja: pilih pribadi atau badan usaha ---------- */
const _goWork35=goWork;goWork=function(){if(isSat())return;ENT_VIEW=null;
  if(S.track!=='own'||!entList().length){S.biz.workAt='me';ENT_UI='work';return _goWork35();}
  const row=(id,ic,n,sub,col)=>'<button class="opt" data-wk="'+id+'" style="border-left:4px solid '+col+'"><b>'+ic+'</b>'+esc(n)+'<br><span class="mut">'+sub+'</span></button>';
  const due=ts=>ts.filter(t=>!t.done&&t.due<=S.day+1).length;
  modal('<h3>🏢 Ke mana hari ini?</h3><div class="mut">Klien badan usaha membayar ke kas badan usaha; praktik pribadi masuk rekening pribadimu. Badan usaha yang tidak kamu datangi dijalankan otomatis oleh SDM-nya.</div>'+
    row('me','👤','Praktik pribadi',''+S._p.tasks.filter(t=>!t.done).length+' tugas · fee ke rekening pribadi · reputasi pribadi ★'+S._p.rep,'#9aa6c8')+
    entList().map(e=>row(e.id,BIZ_T[e.t].ic,e.name+' ('+BIZ_T[e.t].ab+')',entLevel(e)+' · '+e.staff.length+(poolN(e)?'+'+poolN(e):'')+' staf · '+e.tasks.filter(t=>!t.done).length+' tugas'+(due(e.tasks)?' · <b style="color:var(--orange)">'+due(e.tasks)+' tenggat dekat</b>':'')+' · kas '+fmtRp(e.money),BIZ_T[e.t].c)).join('')+
    '<button class="btn ghost" id="x" style="width:100%;margin-top:6px">Batal</button>');
  on('#x',closeModal);on('[data-wk]',el=>{S.biz.workAt=el.dataset.wk;closeModal();ENT_UI='work';S.biz.wday=S.day;_goWork35();});};
const _office35=office;office=function(){ENT_UI='work';ENT_VIEW=null;_office35();if(S.track!=='own')return;const e=entCur();const h=document.querySelector('#panel .box h3 span');
  if(h)h.innerHTML=e?'📥 Inbox · '+BIZ_T[e.t].ic+' '+esc(e.name)+' <span class="mut" style="font-size:11px">'+BIZ_T[e.t].ab+'</span>':'📥 Inbox · 👤 Praktik pribadi '+esc(S.name);
  const box=document.querySelector('#panel .box');if(box&&!e&&!document.getElementById('ppnote'))box.insertAdjacentHTML('afterbegin','<div class="mut" id="ppnote" style="margin-bottom:6px">Praktik pribadi: tanpa staf, fee ×0,85 masuk rekening pribadi, reputasi pribadi.</div>');};
const _endWork35=endWork;endWork=function(){const lines=[];const wk=S.biz&&S.biz.workAt;
  if(S.track==='own'&&entList().length){entList().forEach(e=>{const r=autoDay(e,e.id===wk);if(r.done||r.rev||r.late)lines.push(BIZ_T[e.t].ic+' '+e.name+': '+(r.done?r.done+' tugas diselesaikan staf · ':'')+(r.rev?'klien rutin '+fmtRp(r.rev):'')+(r.late?' · '+r.late+' lewat tenggat':''));});if(wk!=='me'){const n=personalExpire();if(n)lines.push('👤 Praktik pribadi: '+n+' permintaan klien lewat tenggat');}}
  _endWork35();S.biz.workAt=S.track==='own'?S.biz.workAt:'me';if(!lines.length)return;const html='<div class="box" style="margin-top:8px"><h3>🤖 Autopilot grup usaha</h3><div class="mut">'+lines.map(esc).join('<br>')+'</div></div>';
  const mb=$('#mbody');if(!$('#modal').classList.contains('hidden')&&mb.querySelector('#ok')){mb.querySelector('#ok').insertAdjacentHTML('beforebegin',html);}else toast('🤖 '+lines[0]);save();};

/* ---------- 7. HUD & lobi ---------- */
const _hud35=hud;hud=function(){_hud35();if(!S||S.track!=='own'||!S.biz)return;const e=entCur();const chips=[...document.querySelectorAll('#hud .chip')];
  const mc=chips.find(c=>c.classList.contains('money'));if(mc&&e){mc.textContent='🏦 '+fmtRp(e.money);mc.title='Kas '+e.name;mc.insertAdjacentHTML('afterend','<span class="chip" title="Rekening pribadi">👛 '+fmtRp(S._p.money)+'</span>');}
  else if(mc){mc.textContent='👛 '+fmtRp(S._p.money);}
  const oc=chips.find(c=>/Owner/.test(c.textContent));if(oc){const g=oc.querySelector('.gb,.grade,span');oc.innerHTML=(g?g.outerHTML+' ':'')+(e?BIZ_T[e.t].ab+' '+esc(e.name):'👤 '+esc(S.biz.name||'Pribadi'));}};
const _lobby35=lobby;lobby=function(){ENT_VIEW=null;ENT_FORCE=undefined;_lobby35();if(!S||S.phase==='kerja')return;const g=document.querySelector('#panel .grid3');if(!g||g.dataset.v35)return;g.dataset.v35='1';
  const alert=entList().some(e=>e.money<0)||(S.proj&&S.proj.st.some(p=>p.ready));
  g.insertAdjacentHTML('beforeend','<button class="hub" data-m5="holding"><b>🏛️</b>Holding'+(alert?' <span class="dot"></span>':'')+'</button><button class="hub" data-m5="proj"><b>🧪</b>Proyek'+((S.proj&&S.proj.st.some(p=>p.ready))?' <span class="dot"></span>':'')+'</button>');
  on('[data-m5]',el=>MENUS[el.dataset.m5]());
  if(S.flags.v35note){S.flags.v35note=0;save();setTimeout(()=>{modal('<h3>🏛️ Versi 3.5: Grup Usaha</h3><p class="mut">Firma pajakmu kini menjadi badan usaha tersendiri (KKP) dengan kas sendiri. 30% saldo lamamu dipindah sebagai modal disetor; sisanya tetap di rekening pribadi.</p><p class="mut">Setiap pagi kamu memilih bekerja di praktik pribadi atau di salah satu badan usaha. Tarik prive (dengan batas) atau setor modal lewat menu <b>Holding</b>. Proyek buku, seminar, dan pengembangan produk ada di menu <b>Proyek</b>.</p><button class="btn gold" id="ok" style="width:100%">Siap</button>');on('#ok',closeModal);},300);}};
