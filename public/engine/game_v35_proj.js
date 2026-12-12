/* ===================== TaxPro Story v3.5 — MENU PROYEK: jangka pendek (pribadi) & jangka panjang (badan usaha) ===================== */
const CR=['common','uncommon','rare','epic','unique','legendary','mythic'];
const CR_M=[1,1.5,2.2,3.5,5,7,11];
const rarTag=r=>'<span class="rtag'+(CR[r]==='mythic'?' r-myth':'')+'" style="--rc:'+RAR_C[CR[r]]+'">'+RAR_N[CR[r]]+'</span>';
const PG_MUL=[1,1.6,2.4,3.4,4.6];
function maxProjG(){const p=pGradeI();return p<=1?1:Math.min(4,p+1);}
function statScore(keys){return keys.reduce((a,k)=>a+eff(k),0)/keys.length;}
function rarWeights(score){const s=clamp(score/100,0,1.6);return [42-26*s,28-8*s,17+7*s,8+9*s,4.5+6*s,2.2+4*s,0.6+2.4*s].map(x=>Math.max(0.3,x));}
function procRar(score){const w=rarWeights(score);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<7;i++){if(r<w[i])return i;r-=w[i];}return 6;}
function oddsTxt(score){const w=rarWeights(score);const t=w.reduce((a,b)=>a+b,0);return CR.map((c,i)=>'<span style="color:'+RAR_C[c]+'">'+(c==='unique'?'Un':c==='uncommon'?'U':RAR_N[c][0])+(c==='mythic'?'y':'')+' '+(w[i]/t*100).toFixed(w[i]/t<0.1?1:0)+'%</span>').join(' · ');}

/* ---------- 1. Jangka pendek: produk & jasa ---------- */
const PJ_S={
 artikel:{n:'Artikel opini pajak',ic:'📰',kind:'prod',base:2,st:['ANL','KOM'],inc:0.5e6,mo:12,xp:10,fol:300},
 ebook:{n:'E-book / modul praktis',ic:'📘',kind:'prod',base:4,st:['ANL','TEL','KOM'],inc:1.4e6,mo:24,xp:20,fol:500},
 buku:{n:'Buku referensi',ic:'📚',kind:'prod',base:7,st:['ANL','TEL','KOM','INT'],inc:3.2e6,mo:36,xp:40,fol:1200},
 kursus:{n:'Kursus daring (video)',ic:'🎬',kind:'prod',base:6,st:['KOM','KAR','TEL'],inc:2.6e6,mo:24,xp:30,fol:900},
 webinar:{n:'Webinar / podcast berbayar',ic:'🎧',kind:'jasa',base:1,st:['KOM','NET'],fee:3e6,hrs:1.5,xp:8},
 seminar:{n:'Seminar publik',ic:'🎤',kind:'jasa',base:2,st:['KOM','KAR'],fee:7e6,hrs:3,xp:15},
 iht:{n:'In-house training korporat',ic:'🏢',kind:'jasa',base:3,st:['KOM','ANL','KAR'],fee:16e6,hrs:6,xp:25}};
const PJ_TOP={artikel:'Perubahan aturan terbaru',ebook:'Panduan praktis',buku:'Referensi lengkap',kursus:'Kelas video',webinar:'Sesi tanya jawab',seminar:'Seminar',iht:'Pelatihan internal'};
function pjNeed(k,g){return Math.round(PJ_S[k].base*PG_MUL[g]*10)/10;}
function pjScore(k){let s=statScore(PJ_S[k].st);const pg=pGradeI();s+=pg*6+(S.certs.s2?4:0)+(S.certs.s3||S.certs.phd?6:0)+((S.side||{}).followers>5e4?5:0);return s;}
function pjDur(k,g){const P=PJ_S[k];return Math.max(1,Math.round(P.hrs*PG_MUL[g]*(1-Math.min(0.45,statScore(P.st)/250))*2)/2);}
function pjWork(p){const P=PJ_S[p.k];const gain=Math.round((1+statScore(P.st)/60)*(SLOTCTX==='lunch'?0.5:1)*10)/10;p.prog=Math.min(p.need,Math.round((p.prog+gain)*10)/10);if(p.prog>=p.need)p.ready=true;return gain;}
function pjTopic(){const t=pick(TOPIC_KEYS.filter(k=>S.km[k]>=20));return t?TOPICS[t].n:TOPICS[pick(['pph_op','ppn','kup_pp'])].n;}
function pjFinish(p){const P=PJ_S[p.k];const r=procRar(pjScore(p.k));const g=p.g;S.proj.st=S.proj.st.filter(x=>x!==p);addXP(P.xp*(1+g));S._p.rep+=1+r;S.biz.grp=(S.biz.grp||0)+[1,1,2,3,4,5,7][r];entList().forEach(e=>e.rep+=r>=3?1:0);
  let html='';if(P.kind==='prod'){const it={id:S.nid++,k:p.k,g,r,n:P.n+' · '+p.topic,inc:Math.round(P.inc*Math.pow(GMULT[g],0.7)*CR_M[r]/1e4)*1e4,left:P.mo+r*3,day:S.day};S.proj.items.push(it);S.side.followers=(S.side.followers||0)+Math.round(P.fol*(1+g)*(1+r*0.5));
      html='<p>'+P.ic+' <b>'+esc(it.n)+'</b> terbit sebagai produk '+gBadge(GRADES[g])+' '+rarTag(r)+'.</p><p class="mut">Pendapatan pasif ±'+fmtRp(it.inc)+'/bulan selama '+it.left+' bulan ke rekening pribadi · pengikut +'+Math.round(P.fol*(1+g)*(1+r*0.5)).toLocaleString('id-ID')+'</p>';}
  else{const fee=Math.round(P.fee*Math.pow(GMULT[g],0.8)*CR_M[r]*(1+eff('KAR')/300)/1e4)*1e4;S._p.money+=fee;S._p.incomeM=(S._p.incomeM||0);S.proj.hist.unshift({k:p.k,g,r,fee,day:S.day});S.proj.hist.length=Math.min(20,S.proj.hist.length);
      html='<p>'+P.ic+' <b>'+esc(P.n)+'</b> '+gBadge(GRADES[g])+' selesai ('+p.dur+' jam). Kepuasan peserta: '+rarTag(r)+'</p><p class="mut">Honor '+fmtRp(fee)+' masuk rekening pribadi.</p>';}
  S.cnt.proj=(S.cnt.proj||0)+1;log('Proyek selesai: '+P.n+' ('+RAR_N[CR[r]]+')');save();hud();
  rarReveal(r,()=>{modal('<h3>🧪 Proyek selesai!</h3>'+html+'<div class="mut">Reputasi grup +'+[1,1,2,3,4,5,7][r]+' · reputasi pribadi +'+(1+r)+'</div><button class="btn gold" id="ok" style="width:100%;margin-top:8px">Mantap</button>');on('#ok',()=>{closeModal();checkTro&&checkTro();MENUS.proj('st');});});}
function projMonth(lines){if(!S.proj)return;let tot=0;S.proj.items.forEach(it=>{if(it.left>0){tot+=it.inc;it.left--;}});S.proj.items=S.proj.items.filter(it=>it.left>0||S.day-it.day<DPY*3);if(tot){S.money+=tot;lines.push(['📚 Pendapatan pasif produk proyek',tot]);}}

/* ---------- 2. Jangka panjang: terikat badan usaha ---------- */
const PJ_L={
 kkp:[{id:'akademi',n:'Tax Academy & kelas Brevet',g:'C',steps:3,cost:60e6,eff:'xp',d:'XP staf +10% per tingkat'},{id:'db',n:'Database Aturan Perpajakan',g:'B',steps:4,cost:180e6,eff:'hint',d:'Tingkat ≥3: +1 petunjuk; fee per tingkat'},
  {id:'app',n:'Aplikasi Perpajakan (SPT & e-Bupot)',g:'A',steps:5,cost:700e6,eff:'hours',d:'Tingkat ≥2: kepatuhan −0,5 jam'},{id:'pjap',n:'PJAP — Penyedia Jasa Aplikasi Perpajakan',g:'S',steps:6,cost:3e9,eff:'inc',inc:60e6,d:'Pendapatan langganan bulanan ke kas'},
  {id:'tpai',n:'Tax Intelligence AI untuk grup multinasional',g:'SS',steps:7,cost:20e9,eff:'fee',d:'Fee +3% per tingkat'}],
 kja:[{id:'sop',n:'SOP & template pembukuan UMKM',g:'C',steps:3,cost:40e6,eff:'hours',d:'Tingkat ≥2: kepatuhan −0,5 jam'},{id:'payroll',n:'Layanan payroll outsourcing',g:'B',steps:4,cost:150e6,eff:'tasks',d:'Tingkat ≥2: +1 klien per hari'},
  {id:'erpc',n:'Software akuntansi cloud',g:'A',steps:5,cost:600e6,eff:'inc',inc:15e6,d:'Pendapatan langganan bulanan'},{id:'kjaai',n:'Otomasi pembukuan berbasis AI',g:'S',steps:6,cost:2.5e9,eff:'succ',d:'Akurasi staf +2% per tingkat'}],
 kap:[{id:'spm',n:'Sistem Pengendalian Mutu (SPM)',g:'B',steps:4,cost:220e6,eff:'succ',d:'Akurasi staf +2% per tingkat'},{id:'esg',n:'Layanan asurans keberlanjutan (ESG)',g:'A',steps:5,cost:800e6,eff:'tasks',d:'Tingkat ≥2: +1 klien per hari'},
  {id:'aap',n:'Audit analytics platform',g:'S',steps:6,cost:3e9,eff:'fee',d:'Fee +3% per tingkat'},{id:'kapacad',n:'Akademi auditor',g:'C',steps:3,cost:80e6,eff:'xp',d:'XP staf +10% per tingkat'}],
 kjpp:[{id:'lapnil',n:'Template & QA laporan penilaian',g:'C',steps:3,cost:50e6,eff:'hours',d:'Tingkat ≥2: kepatuhan −0,5 jam'},{id:'znt',n:'Peta zona nilai tanah digital',g:'A',steps:5,cost:650e6,eff:'inc',inc:18e6,d:'Pendapatan data bulanan'},
  {id:'avm',n:'Automated Valuation Model (AVM)',g:'S',steps:6,cost:2.4e9,eff:'fee',d:'Fee +3% per tingkat'},{id:'pnlacad',n:'Akademi penilai',g:'B',steps:4,cost:120e6,eff:'xp',d:'XP staf +10% per tingkat'}],
 ppjk:[{id:'track',n:'Platform pelacakan kargo',g:'B',steps:4,cost:250e6,eff:'tasks',d:'Tingkat ≥2: +1 klien per hari'},{id:'h2h',n:'Integrasi CEISA host-to-host',g:'A',steps:5,cost:900e6,eff:'hours',d:'Tingkat ≥2: kepatuhan −0,5 jam'},
  {id:'tpb',n:'Kemitraan Tempat Penimbunan Berikat',g:'S',steps:6,cost:4e9,eff:'inc',inc:80e6,d:'Pendapatan jasa logistik bulanan'},{id:'kpbacad',n:'Akademi Ahli Kepabeanan',g:'C',steps:3,cost:60e6,eff:'xp',d:'XP staf +10% per tingkat'}]};
const LT_DAYS=[4,6,9,13,18];
function ltDef(t,id){return (PJ_L[t]||[]).find(x=>x.id===id);}
function ltState(e,id){e.lpj=e.lpj||{};return e.lpj[id]||(e.lpj[id]={L:-1,run:false,step:0,prog:0,need:0,paid:false,pity:0,auto:true,n:0});}
function ltEff(e,key){if(!e||!e.lpj)return 0;let v=0;for(const id in e.lpj){const d=ltDef(e.t,id);const s=e.lpj[id];if(d&&d.eff===key&&s.L>=0)v+=s.L+1;}return v;}
function ltStepCost(e,d){const s=ltState(e,d.id);return Math.round(d.cost/d.steps*(1+0.35*s.n)/1e6)*1e6;}
function ltSpeed(e){const L=e.lead?leadInfo(e.lead):null;return clamp((eff('ANL')+eff('TEL')+eff('KPM'))/3+(L?20+gI(L.grade)*6+(L.rar||0)*5:0)+headcount(e)/8,0,200);}
function ltNeed(e,d){return Math.max(1,Math.round(LT_DAYS[gI(d.g)]*(1-Math.min(0.55,ltSpeed(e)/260))));}
function ltScore(e){const L=e.lead?leadInfo(e.lead):null;return statScore(['ANL','TEL','KAR'])+pGradeI()*6+e.rep/25+(L?(L.rar||0)*6+gI(L.grade)*4:0)+aLv(e,'lib')*2;}
function ltStart(e,d){const s=ltState(e,d.id);if(gI(d.g)>maxProjG())return toast('🔒 Grade-mu belum cukup untuk proyek grade '+d.g);const c=ltStepCost(e,d);if(e.money<c)return toast('Kas '+e.name+' kurang ('+fmtRp(c)+')');
  e.money-=c;s.run=true;s.step=0;s.prog=0;s.need=ltNeed(e,d);s.paid=true;log(e.name+': mulai '+(s.L>=0?'upgrade ':'')+d.n);save();toast('🧪 '+d.n+': tahap 1/'+d.steps+' didanai');}
function ltDaily(){const out=[];entList().forEach(e=>{for(const id in (e.lpj||{})){const s=e.lpj[id],d=ltDef(e.t,id);if(!d||!s.run)continue;
  if(!s.paid){const c=ltStepCost(e,d);if(s.auto&&e.money-c>opex(e)){e.money-=c;s.paid=true;s.need=ltNeed(e,d);s.prog=0;}else continue;}
  s.prog++;if(s.prog<s.need)continue;s.step++;s.paid=false;s.prog=0;
  if(s.step>=d.steps){const roll=procRar(ltScore(e));const prev=s.L;let L=prev;if(roll>prev){L=roll;s.pity=0;}else{s.pity++;if(s.pity>=2&&prev<6){L=prev+1;s.pity=0;}}L=Math.max(0,L);s.L=L;s.run=false;s.step=0;s.n++;
    const gr=[2,3,5,8,11,14,22][L];S.biz.grp=(S.biz.grp||0)+gr;entList().forEach(x=>x.rep+=Math.ceil(gr/2));S._p.rep+=Math.ceil(gr/3);e.cnt.proj=(e.cnt.proj||0)+1;S.cnt.proj=(S.cnt.proj||0)+1;
    out.push({e,d,L,prev});log(e.name+': '+d.n+' → '+RAR_N[CR[L]]);}
  else out.push({e,d,step:s.step});}});
  if(out.length)S.flags.ltNews=out.map(o=>o.L!=null?BIZ_T[o.e.t].ic+' '+o.d.n+' selesai: '+RAR_N[CR[o.L]]+(o.prev>=0&&o.L>o.prev?' (naik dari '+RAR_N[CR[o.prev]]+')':o.prev>=0&&o.L===o.prev?' (tetap — pity +1)':''):BIZ_T[o.e.t].ic+' '+o.d.n+': tahap '+o.step+'/'+o.d.steps+' selesai'+(ltState(o.e,o.d.id).paid?'':' · menunggu dana tahap berikutnya'));
  return out;}
function ltMonth(e,lines){let tot=0;for(const id in (e.lpj||{})){const s=e.lpj[id],d=ltDef(e.t,id);if(!d||s.L<0||d.eff!=='inc')continue;tot+=Math.round(d.inc*CR_M[s.L]*(1+e.rep/1500)/1e5)*1e5;}if(tot){e.money+=tot;e.incomeM+=tot;lines.push(['🧪 Produk proyek jangka panjang',tot]);}}
(function wrapStartLT(){const sd=startDay;startDay=function(resume){if(!resume&&S&&S.biz)try{ltDaily();}catch(err){console.warn(err);}sd(resume);if(!resume&&S&&S.flags.ltNews){const n=S.flags.ltNews;S.flags.ltNews=null;setTimeout(()=>{if($('#modal').classList.contains('hidden'))toast('🧪 '+n[0]+(n.length>1?' (+'+(n.length-1)+' kabar proyek)':''));},500);}};})();

/* ---------- 3. UI ---------- */
MENUS.proj=function(tab,eid){ENT_UI='menu';ENT_VIEW=null;tab=tab||S.flags.ptab||'st';S.flags.ptab=tab;sceneClass('Proyek');setChars([]);const mg=maxProjG();
  const tabs='<div class="row wrap">'+[['st','⚡ Jangka pendek'],['lt','🏗️ Jangka panjang'],['inv','📦 Portofolio']].map(x=>'<span class="pill '+(tab===x[0]?'on':'')+'" data-pt="'+x[0]+'">'+x[1]+'</span>').join('')+'</div>';
  let body='';
  if(tab==='st'){const act=S.proj.st;const slot=slotAvail();
    body='<div class="box"><h3><span>⚡ Proyek jangka pendek</span><span class="mut">'+act.length+'/2 berjalan</span></h3><div class="mut">Produk (artikel, e-book, buku, kursus) menghasilkan pendapatan pasif ke rekening pribadi; jasa (webinar, seminar, in-house training) dibayar sekali. Grade lebih tinggi = lebih lama dan lebih mahal nilainya. Rarity hasil (Common–Mythic) diundi dari stat-mu. Grade-mu '+GRADES[pGradeI()]+': proyek sampai grade <b>'+GRADES[mg]+'</b>.</div></div>'+
     act.map((p,i)=>{const P=PJ_S[p.k];return '<div class="item"><div class="row sp"><b>'+P.ic+' '+esc(P.n)+' · '+esc(p.topic)+'</b>'+gBadge(GRADES[p.g])+'</div><div class="bar" style="margin-top:4px"><i style="width:'+Math.min(100,p.prog/p.need*100)+'%"></i></div><div class="mut">Progres '+p.prog+'/'+p.need+(P.kind==='jasa'?' persiapan · acara '+p.dur+' jam':'')+' · peluang: '+oddsTxt(pjScore(p.k))+'</div><div class="row wrap" style="margin-top:4px">'+
       (p.ready?'<button class="btn sm gold" data-pf="'+i+'">'+(P.kind==='jasa'?'🎤 Laksanakan acara':'🚀 Terbitkan')+'</button>':'<button class="btn sm" data-pw="'+i+'" '+(slot?'':'disabled')+'>Kerjakan (1 slot'+(SLOTCTX==='lunch'?' istirahat':' malam')+')</button>')+'<button class="btn sm ghost" data-px="'+i+'">Batalkan</button></div></div>';}).join('')+
     (act.length<2?'<div class="box"><h3>Mulai proyek baru</h3>'+Object.keys(PJ_S).map(k=>{const P=PJ_S[k];return '<div class="item"><div class="row sp"><b>'+P.ic+' '+esc(P.n)+'</b><span class="mut">'+(P.kind==='prod'?'produk':'jasa')+'</span></div><div class="mut">Stat: '+P.st.join(', ')+' · '+(P.kind==='prod'?'pasif ±'+fmtRp(P.inc)+'×grade/bln':'honor ±'+fmtRp(P.fee)+'×grade')+'</div><div class="row wrap" style="margin-top:4px">'+GRADES.map((g,gi)=>'<button class="btn sm '+(gi>mg?'':'')+'" data-ps="'+k+':'+gi+'" '+(gi>mg?'disabled title="Grade pemain belum cukup"':'')+'>'+(gi>mg?'🔒 ':'')+g+' · '+pjNeed(k,gi)+' slot</button>').join('')+'</div></div>';}).join('')+'</div>':'');}
  if(tab==='lt'){const es=entList();if(!es.length)body='<div class="box mut">Proyek jangka panjang terikat badan usaha. Dirikan KKP/KJA/KAP/KJPP/PPJK dulu di menu Holding.</div>';
    else{const e=S.biz.ents[eid]||es[0];
      body='<div class="box"><div class="row wrap">'+es.map(x=>'<span class="pill '+(x===e?'on':'')+'" data-pe5="'+x.id+'">'+BIZ_T[x.t].ic+' '+BIZ_T[x.t].ab+'</span>').join('')+'</div><div class="mut" style="margin-top:6px">Dana tiap tahap diambil dari kas '+esc(e.name)+' ('+fmtRp(e.money)+'). Kecepatan dipengaruhi stat-mu, pimpinan, dan jumlah SDM (kini ±'+Math.round(ltSpeed(e))+' poin). Tingkat hasil diundi Common–Mythic; ulangi proses (upgrade) untuk mengejar Mythic. Setiap proyek selesai menaikkan reputasi seluruh grup.</div><div class="mut">Peluang tingkat saat ini: '+oddsTxt(ltScore(e))+'</div></div>'+
       (PJ_L[e.t]||[]).map(d=>{const s=ltState(e,d.id);const lock=gI(d.g)>mg;const c=ltStepCost(e,d);
        return '<div class="item"><div class="row sp"><b>'+esc(d.n)+'</b><span>'+gBadge(d.g)+' '+(s.L>=0?rarTag(s.L):'')+'</span></div><div class="mut">'+esc(d.d)+' · '+d.steps+' tahap × ±'+ltNeed(e,d)+' hari · '+fmtRp(c)+'/tahap'+(s.n?' · dikerjakan '+s.n+'×':'')+(s.pity?' · pity '+s.pity+'/2':'')+'</div>'+
         (s.run?'<div class="bar" style="margin-top:4px"><i style="width:'+((s.step+(s.paid?s.prog/Math.max(1,s.need):0))/d.steps*100)+'%"></i></div><div class="mut">Tahap '+(s.step+1)+'/'+d.steps+(s.paid?' · '+s.prog+'/'+s.need+' hari':' · <b style="color:var(--orange)">menunggu dana</b>')+'</div><div class="row wrap" style="margin-top:4px">'+(s.paid?'':'<button class="btn sm gold" data-lf="'+d.id+'" '+(e.money>=c?'':'disabled')+'>Danai tahap '+fmtRp(c)+'</button>')+'<button class="btn sm '+(s.auto?'green':'ghost')+'" data-la="'+d.id+'">Dana otomatis: '+(s.auto?'ON':'OFF')+'</button>'+(slotAvail()&&s.paid?'<button class="btn sm" data-lw="'+d.id+'">Fokus (1 slot) +1 hari</button>':'')+'</div>':
          '<div class="row wrap" style="margin-top:4px">'+(lock?'<span class="mut">🔒 Butuh grade pemain '+(gI(d.g)<=1?d.g:GRADES[gI(d.g)-1])+'+</span>':s.L>=6?'<span class="r-myth-t">✦ Mythic — puncak</span>':'<button class="btn sm '+(s.L>=0?'':'gold')+'" data-ls="'+d.id+'" '+(e.money>=c?'':'disabled')+'>'+(s.L>=0?'⬆ Upgrade':'▶ Mulai')+' '+fmtRp(c)+'</button>')+'</div>')+'</div>';}).join('');eid=e.id;}}
  if(tab==='inv'){const it=S.proj.items.slice().reverse();const h=S.proj.hist;
    body='<div class="box"><h3>📦 Produk pribadi ('+it.length+')</h3>'+(it.length?it.map(x=>'<div class="statline"><span>'+PJ_S[x.k].ic+' '+esc(x.n)+' '+gBadge(GRADES[x.g])+' '+rarTag(x.r)+'</span><span class="mut">'+(x.left>0?fmtRp(x.inc)+'/bln · '+x.left+' bln':'habis masa jual')+'</span></div>').join(''):'<div class="mut">Belum ada produk.</div>')+'</div>'+
     '<div class="box"><h3>🎤 Riwayat jasa</h3>'+(h.length?h.map(x=>'<div class="statline"><span>'+PJ_S[x.k].ic+' '+esc(PJ_S[x.k].n)+' '+gBadge(GRADES[x.g])+' '+rarTag(x.r)+'</span><b>'+fmtRp(x.fee)+'</b></div>').join(''):'<div class="mut">Belum ada.</div>')+'</div>'+
     '<div class="box"><h3>🏗️ Produk badan usaha</h3>'+(entList().map(e=>Object.keys(e.lpj||{}).filter(id=>e.lpj[id].L>=0).map(id=>'<div class="statline"><span>'+BIZ_T[e.t].ic+' '+esc((ltDef(e.t,id)||{n:id}).n)+'</span>'+rarTag(e.lpj[id].L)+'</div>').join('')).join('')||'<div class="mut">Belum ada.</div>')+'</div>';}
  P('<div class="box"><h3><span>🧪 Proyek</span><span class="mut">★ grup '+Math.round(S.biz.grp||0)+'</span></h3>'+tabs+'</div>'+body+'<button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',()=>SLOTCTX==='lunch'?lunchMenu():lobby());on('[data-pt]',el=>MENUS.proj(el.dataset.pt));on('[data-pe5]',el=>MENUS.proj('lt',el.dataset.pe5));
  on('[data-ps]',el=>{const [k,gs]=el.dataset.ps.split(':');const g=+gs;if(g>maxProjG())return;if(S.proj.st.length>=2)return toast('Maksimal 2 proyek jangka pendek');const P=PJ_S[k];S.proj.st.push({k,g,prog:0,need:pjNeed(k,g),topic:PJ_TOP[k]+': '+pjTopic(),dur:P.kind==='jasa'?pjDur(k,g):0,day:S.day,to:S.flags.pjTo||'me'});save();toast(P.ic+' Proyek '+P.n+' grade '+GRADES[g]+' dimulai');MENUS.proj('st');});
  on('[data-pw]',el=>{const p=S.proj.st[+el.dataset.pw];if(!p||!slotAvail())return;takeSlot();const g=pjWork(p);gains(Object.fromEntries(PJ_S[p.k].st.map(k=>[k,0.6])),true);save();floater('+'+g+' progres','#9fe3b0');MENUS.proj('st');});
  on('[data-pf]',el=>{const p=S.proj.st[+el.dataset.pf];if(!p)return;const P=PJ_S[p.k];if(P.kind==='jasa'){if(SLOTCTX==='lunch')return toast('Acara dilaksanakan malam atau akhir pekan');const sl=Math.min(3,Math.max(1,Math.ceil(p.dur/3)));if(!slotAvail()||S.eve<sl)return toast('Acara '+p.dur+' jam butuh '+sl+' slot malam/akhir pekan');for(let i=0;i<sl;i++)takeSlot();eventScene(p,()=>pjFinish(p));}else pjFinish(p);});
  on('[data-px]',el=>{S.proj.st.splice(+el.dataset.px,1);save();MENUS.proj('st');});
  const E=()=>S.biz.ents[eid];
  on('[data-ls]',el=>{const e=E();const d=ltDef(e.t,el.dataset.ls);ltStart(e,d);MENUS.proj('lt',e.id);});
  on('[data-lf]',el=>{const e=E();const d=ltDef(e.t,el.dataset.lf);const s=ltState(e,d.id);const c=ltStepCost(e,d);if(e.money<c)return;e.money-=c;s.paid=true;s.prog=0;s.need=ltNeed(e,d);save();MENUS.proj('lt',e.id);});
  on('[data-la]',el=>{const e=E();const s=ltState(e,el.dataset.la);s.auto=!s.auto;save();MENUS.proj('lt',e.id);});
  on('[data-lw]',el=>{const e=E();const s=ltState(e,el.dataset.lw);if(!slotAvail())return;takeSlot();s.prog=Math.min(s.need-1,s.prog+1);gains({ANL:0.5,KPM:0.5},true);save();floater('+1 hari','#9fe3b0');MENUS.proj('lt',e.id);});};
function eventScene(p,cb){const P=PJ_S[p.k];setBg(room({wall:'#1b2233',floor:'#2a2f3a',props:['curtain','spot'],night:true,sign:P.n.toUpperCase().slice(0,22),brandCol:'#c9a227',signX:200,signW:200,signFs:11}));
  setChars([{w:'me',pos:'center',ex:'talk'}]);crowdFx(true);
  say([{w:'narr',t:P.ic+' '+P.n+' grade '+GRADES[p.g]+' · '+p.dur+' jam. Topik: '+p.topic+'.'},{w:'me',ex:'talk',t:pick(['Selamat pagi semuanya! Hari ini kita bedah aturan terbaru, lengkap dengan contoh hitungannya.','Terima kasih sudah hadir. Kita mulai dari kasus nyata yang paling sering salah.','Siapkan pertanyaan kalian — sesi tanya jawab di akhir akan seru.'])},{w:'narr',t:'Peserta mengangkat tangan… sesi tanya jawab berjalan hangat.'}],()=>{crowdFx(false);cb();});}
