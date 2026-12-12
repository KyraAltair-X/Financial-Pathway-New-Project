/* ===================== v5.0 — Proyek jangka pendek bergrade (C–SS) & akreditasi badan usaha (grade C–SS) ===================== */
/* ---------- 1. Katalog proyek pribadi: setiap jenis punya grade minimum; grade proyek ≤ grade pribadi ---------- */
(function pj50(){const A=(k,o)=>{if(!PJ_S[k])PJ_S[k]=o;else Object.assign(PJ_S[k],o);};
  A('konten',{n:'Konten edukasi pajak (video pendek/carousel)',ic:'📱',kind:'prod',base:1,st:['KOM','KAR'],inc:0.25e6,mo:6,xp:6,fol:400,minG:0});
  A('artikel',{minG:0});
  A('relawan',{n:'Relawan asistensi SPT (tax center kampus)',ic:'🙋',kind:'jasa',base:1,st:['KOM','TEL'],fee:0.6e6,hrs:2,xp:8,minG:0});
  A('ebook',{minG:1});A('webinar',{minG:1});
  A('asisten',{n:'Asisten pengajar kelas Brevet',ic:'🧑‍🏫',kind:'jasa',base:2,st:['KOM','ANL'],fee:2e6,hrs:3,xp:12,minG:1});
  A('kursus',{minG:2});A('seminar',{minG:2});A('iht',{minG:2});
  A('buku',{minG:3});
  A('jurnal',{n:'Artikel jurnal ilmiah perpajakan',ic:'🔬',kind:'prod',base:6,st:['ANL','INT','KOM'],inc:0.3e6,mo:36,xp:45,fol:600,minG:3});
  A('konferensi',{n:'Pembicara konferensi pajak internasional',ic:'🌐',kind:'jasa',base:4,st:['KOM','NET','KAR'],fee:9e6,hrs:6,xp:40,minG:3});
  A('bukuteks',{n:'Buku teks perpajakan perguruan tinggi',ic:'🎓',kind:'prod',base:10,st:['ANL','TEL','KOM','INT'],inc:1.2e6,mo:48,xp:70,fol:2500,minG:4});
  A('masterclass',{n:'Masterclass eksekutif (direksi & C-level)',ic:'👔',kind:'jasa',base:5,st:['KOM','KAR','NET'],fee:22e6,hrs:8,xp:60,minG:4});
  A('kajian',{n:'Kajian kebijakan fiskal (policy paper) untuk asosiasi',ic:'🏛️',kind:'jasa',base:6,st:['ANL','INT','NET'],fee:30e6,hrs:10,xp:80,minG:4});
  Object.assign(PJ_TOP,{konten:'Edukasi singkat',relawan:'Pendampingan SPT warga',asisten:'Kelas Brevet',jurnal:'Riset',konferensi:'Panel internasional',bukuteks:'Buku ajar',masterclass:'Masterclass',kajian:'Rekomendasi kebijakan'});})();
const PJ_ORD=['konten','artikel','relawan','ebook','webinar','asisten','kursus','seminar','iht','buku','jurnal','konferensi','bukuteks','masterclass','kajian'];
const pjMin=k=>(PJ_S[k]&&PJ_S[k].minG)||0;
maxProjG=function(){return pGradeI();};
function pjStart50(k,g){const P=PJ_S[k];if(!P||g<pjMin(k)||g>pGradeI())return toast('🔒 Proyek ini butuh grade pribadi '+GRADES[Math.max(pjMin(k),g)]);if(S.proj.st.length>=2)return toast('Maksimal 2 proyek jangka pendek');
  S.proj.st.push({k,g,prog:0,need:pjNeed(k,g),topic:PJ_TOP[k]+': '+pjTopic(),dur:P.kind==='jasa'?pjDur(k,g):0,day:S.day,to:S.flags.pjTo||'me'});save();toast(P.ic+' Proyek '+P.n+' grade '+GRADES[g]+' dimulai');MENUS.proj('st');}
function pjListHTML(){const pg=pGradeI();let h='<div class="mut" style="margin:4px 0">Grade pribadimu '+gBadge(GRADES[pg])+': jenis proyek terbuka bertahap C→SS, dan grade proyek maksimal sama dengan grade pribadimu.</div>';
  GRADES.forEach((G,gi)=>{const ks=PJ_ORD.filter(k=>PJ_S[k]&&pjMin(k)===gi);if(!ks.length)return;const lock=gi>pg;
    h+='<div class="mut" style="margin:8px 0 2px;font-weight:800;color:'+(lock?'#7d8bb5':'#ffd65a')+'">'+gBadge(G)+' Proyek grade '+G+(lock?' — 🔒 terbuka saat grade pribadi '+G:'')+'</div>';
    ks.forEach(k=>{const P=PJ_S[k];h+='<div class="item" style="'+(lock?'opacity:.55':'')+'"><div class="row sp"><b>'+P.ic+' '+esc(P.n)+'</b><span class="mut">'+(P.kind==='prod'?'produk':'jasa')+'</span></div><div class="mut">Stat: '+P.st.join(', ')+' · '+(P.kind==='prod'?'pasif ±'+fmtRp(P.inc)+'×grade/bln':'honor ±'+fmtRp(P.fee)+'×grade')+'</div><div class="row wrap" style="margin-top:4px">'+
      GRADES.map((g2,j)=>j<gi?'':'<button class="btn sm" data-ps5="'+k+':'+j+'" '+(j>pg?'disabled title="Grade pribadi belum cukup"':'')+'>'+(j>pg?'🔒 ':'')+g2+' · '+pjNeed(k,j)+' slot</button>').join('')+'</div></div>';});});return h;}
/* ---------- 2. Grade badan usaha (akreditasi C–SS) ---------- */
const ACC={rep:[0,60,200,500,1200],tasks:[0,30,150,450,1000],hc:[0,2,5,10,18],office:[0,1,2,3,5],mo:[0,2,6,12,24],lt:[0,0,1,2,3],fee:[0,25e6,150e6,750e6,4e9],qn:[0,4,5,6,6],qok:[0,3,4,5,5],feeX:[0,0.12,0.25,0.4,0.6]};
const ACC_TOP={kkp:['kup_pp','pph_badan','ppn','pph_potput'],kja:['akuntansi','bisnis'],kap:['akuntansi','bisnis','etika'],kjpp:['penilaian','pbb_p5l'],ppjk:['kepabeanan']};
function entLtDone(e){let n=0;for(const id in (e.lpj||{}))if(e.lpj[id].L>=0)n++;return n;}
function entLeadG(e){let g=pGradeI();if(e.lead){const L=leadInfo(e.lead);if(L)g=Math.max(g,gI(L.grade));}return g;}
function entReq(e,g){const mo=Math.floor((S.day-(e.since||0))/DPM);return [
  ['⭐','Reputasi badan usaha',Math.round(e.rep),ACC.rep[g],'Selesaikan tugas klien dengan tepat, proyek jangka panjang, dan pemasaran.'],
  ['📑','Tugas klien diselesaikan',(e.cnt&&e.cnt.tasks)||0,ACC.tasks[g],'Kerjakan/delegasikan tugas di badan usaha ini.'],
  ['👥','SDM (staf + tim)',headcount(e),ACC.hc[g],'Rekrut di tab SDM.'],
  ['🏢','Tingkat kantor',e.office||0,ACC.office[g],'Tingkatkan kantor di tab Aset & kantor.'],
  ['📅','Umur badan usaha (bulan)',mo,ACC.mo[g],'Bertahan dan terus beroperasi.'],
  ['🧪','Proyek jangka panjang selesai',entLtDone(e),ACC.lt[g],'Selesaikan proyek di tab Proyek.'],
  ['🎓','Grade pimpinan (kamu/pemimpin)',entLeadG(e),g,'Naikkan grade pribadi atau angkat pemimpin bergrade tinggi.']];}
function entAutoG(e){let g=0;for(let k=1;k<=4;k++){if(entReq(e,k).every(r=>r[2]>=r[3]))g=k;else break;}return g;}
function entG(e){if(!e)return 0;if(e.g50==null)e.g50=entAutoG(e);return e.g50;}
function entAccOK(e){const g=entG(e);if(g>=4||(e.accCool||0)>S.day)return false;return entReq(e,g+1).every(r=>r[2]>=r[3]);}
const _efm50=entFeeMult;entFeeMult=function(e,t){return _efm50.apply(this,arguments)*(1+ACC.feeX[entG(e)]);};
const _tg50=taskGrades;taskGrades=function(){const out=_tg50.apply(this,arguments);try{const e=entCur();if(!e||S.track!=='own')return out;const cap=Math.min(4,entG(e)+1);const f=out.filter(g=>gI(g)<=cap);return f.length?f:[GRADES[cap]];}catch(x){return out;}};
function accApply(e){const g=entG(e)+1;if(g>4||!entAccOK(e))return;const fee=ACC.fee[g];if(e.money<fee)return toast('Kas '+e.name+' kurang ('+fmtRp(fee)+')');
  const items=shuffle(factPool({topics:ACC_TOP[e.t],cap:g})).slice(0,ACC.qn[g]);
  const m=modal('<h3>🏅 Asesmen akreditasi grade '+GRADES[g]+'</h3><div class="mut">'+esc(e.name)+' · biaya asesmen '+fmtRp(fee)+' (dari kas badan usaha, tidak kembali bila gagal). Tim asesor menguji '+(items.length||ACC.qn[g])+' pertanyaan teknis; lulus bila benar ≥ '+ACC.qok[g]+'. Gagal → boleh mengajukan lagi 1 bulan kemudian.</div><button class="btn gold" id="ag5" style="width:100%;margin-top:8px">Mulai asesmen</button><button class="btn ghost" id="ax5" style="width:100%">Batal</button>');
  on('#ax5',closeModal,m);on('#ag5',()=>{closeModal();e.money-=fee;save();const done=(ok,n)=>{const pass=ok>=Math.min(ACC.qok[g],n);
      if(pass){e.g50=g;S.cnt.acc=(S.cnt.acc||0)+1;log('Akreditasi '+e.name+' naik ke grade '+GRADES[g]);SFX.quest();cutin(BIZ_T[e.t].ab+' GRADE '+GRADES[g]+'!','#ffe27a');}else{e.accCool=S.day+DPM;}save();
      modal('<h3>'+(pass?'🏅 Akreditasi berhasil':'Belum lulus asesmen')+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+ok+'/'+n+'</div>'+(pass?'<p>'+esc(e.name)+' kini '+gBadge(GRADES[g])+'. Fee +'+Math.round(ACC.feeX[g]*100)+'%, klien sampai grade '+GRADES[Math.min(4,g+1)]+', proyek jangka panjang sampai grade '+GRADES[g]+'.</p>':'<p class="mut">Perkuat penguasaan topik '+ACC_TOP[e.t].map(t=>TOPICS[t]?TOPICS[t].n:t).join(', ')+' lalu ajukan lagi bulan depan.</p>')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();MENUS.holding(e.id,'akr');});};
    if(!items.length)return done(ACC.qok[g],ACC.qn[g]);v3Quiz({title:'Asesmen akreditasi '+BIZ_T[e.t].ab+' grade '+GRADES[g],items,penalty:false},(ok,n)=>done(ok,n));},m);}
function holdAkr(e){const g=entG(e);const nx=g<4?entReq(e,g+1):null;const cd=(e.accCool||0)>S.day;
  const eff=k=>'<div class="statline"><span>'+gBadge(GRADES[k])+' '+['Rintisan terakreditasi','Terpercaya','Unggul','Prima','Elite (setara jaringan global)'][k]+'</span><span class="mut">fee +'+Math.round(ACC.feeX[k]*100)+'% · klien ≤ '+GRADES[Math.min(4,k+1)]+' · proyek ≤ '+GRADES[k]+'</span></div>';
  return '<div class="box"><h3><span>🏅 Akreditasi badan usaha</span>'+gBadge(GRADES[g])+'</h3><div class="mut">Grade badan usaha naik seperti grade pemain: penuhi semua syarat, bayar asesmen dari kas, lalu lulus uji asesor. Grade menentukan fee, grade klien yang mau datang, dan grade proyek jangka panjang yang boleh dijalankan.</div></div>'+
   (nx?'<div class="box"><h3><span>Syarat naik ke '+GRADES[g+1]+'</span><span class="mut">biaya asesmen '+fmtRp(ACC.fee[g+1])+'</span></h3>'+nx.map(r=>{const ok=r[2]>=r[3];const pct=Math.min(100,r[3]?r[2]/r[3]*100:100);return '<div class="item"><div class="row sp"><span>'+r[0]+' '+esc(r[1])+'</span><b style="color:'+(ok?'var(--green)':'#ffb020')+'">'+(r[1].startsWith('Grade')?GRADES[r[2]]+' / '+GRADES[r[3]]:r[2].toLocaleString('id-ID')+' / '+r[3].toLocaleString('id-ID'))+(ok?' ✔':'')+'</b></div><div class="bar" style="margin-top:3px"><i style="width:'+pct+'%"></i></div>'+(ok?'':'<div class="mut" style="font-size:11px">'+esc(r[4])+'</div>')+'</div>';}).join('')+
     '<button class="btn gold" id="aa5" style="width:100%;margin-top:6px" '+(entAccOK(e)&&e.money>=ACC.fee[g+1]?'':'disabled')+'>🏅 Ajukan akreditasi grade '+GRADES[g+1]+(cd?' (bisa lagi '+(e.accCool-S.day)+' hari)':'')+'</button></div>':'<div class="box"><b class="r-myth-t">✦ Grade SS — puncak akreditasi</b></div>')+
   '<div class="box"><h3>Tangga grade</h3>'+[0,1,2,3,4].map(eff).join('')+'</div>';}
if(!HTABS.some(x=>x[0]==='akr'))HTABS.splice(1,0,['akr','🏅 Akreditasi']);
const _hold50=MENUS.holding;MENUS.holding=function(id,tab){const tb=tab||(id?S.flags.htab:null);
  if(id&&S.biz&&S.biz.ents[id]&&tb==='akr'){const e=S.biz.ents[id];ENT_UI='menu';ENT_VIEW=id;ENT_LAST=id;S.flags.htab='akr';sceneLobby('smile');hud();setBg(ownRoom(e.office));setChars([]);const T=BIZ_T[e.t];
    P('<div class="box"><h3><span>'+T.ic+' '+esc(e.name)+'</span><span class="mut">'+T.ab+' · '+entLevel(e)+' · '+gBadge(GRADES[entG(e)])+'</span></h3><div class="row wrap">'+HTABS.map(x=>'<span class="pill '+(x[0]==='akr'?'on':'')+'" data-ht="'+x[0]+'">'+x[1]+'</span>').join('')+'</div></div>'+holdAkr(e)+'<div class="row"><button class="btn ghost" id="hbk" style="flex:1">⬅ Grup</button><button class="btn ghost" id="bk" style="flex:1">Lobi</button></div>');
    on('#bk',lobby);on('#hbk',()=>MENUS.holding());on('[data-ht]',el=>MENUS.holding(e.id,el.dataset.ht));on('#aa5',()=>accApply(e));return;}
  const r=_hold50.apply(this,arguments);try{const p=$('#panel');if(!p)return r;
    if(id&&S.biz&&S.biz.ents[id]){const e=S.biz.ents[id];const m=p.querySelector('.box h3 .mut');if(m&&!m.querySelector('.gbadge'))m.insertAdjacentHTML('beforeend',' · '+gBadge(GRADES[entG(e)]));
      if(entAccOK(e)){const b=p.querySelector('.box');if(b&&!p.querySelector('#acn5'))b.insertAdjacentHTML('afterend','<div class="box" id="acn5" style="border-color:#c9a227"><b>🏅 '+esc(e.name)+' memenuhi syarat naik ke grade '+GRADES[entG(e)+1]+'.</b> <button class="btn sm gold" data-ht="akr">Buka Akreditasi</button></div>');on('#acn5 [data-ht]',()=>MENUS.holding(e.id,'akr'));}}
    else p.querySelectorAll('[data-he]').forEach(b=>{const e=S.biz.ents[b.dataset.he];const mt=b.querySelector('.mut');if(e&&mt&&!mt.querySelector('.gbadge'))mt.insertAdjacentHTML('beforeend',' · '+gBadge(GRADES[entG(e)])+(entAccOK(e)?' 🏅':''));});}catch(x){console.warn(x);}return r;};
/* ---------- 3. Menu proyek: daftar baru (pribadi) & gerbang grade badan usaha (jangka panjang) ---------- */
const _ltStart50=ltStart;ltStart=function(e,d){const old=maxProjG;maxProjG=()=>entG(e);try{return _ltStart50.apply(this,arguments);}finally{maxProjG=old;}};
const _proj50=MENUS.proj;MENUS.proj=function(tab,eid){const tb=tab||S.flags.ptab||'st';let e=null;
  if(tb==='lt'){const es=entList();e=(eid&&S.biz.ents[eid])||es[0]||null;}
  const old=maxProjG;if(e)maxProjG=()=>entG(e);let r;try{r=_proj50.apply(this,arguments);}finally{maxProjG=old;}
  try{const p=$('#panel');if(!p)return r;
    if(tb==='st'){const nb=[...p.querySelectorAll('.box')].find(b=>/Mulai proyek baru/.test((b.querySelector('h3')||{}).textContent||''));
      if(nb){nb.querySelectorAll(':scope > .item').forEach(x=>x.remove());nb.insertAdjacentHTML('beforeend',pjListHTML());on('[data-ps5]',el=>{const [k,g]=el.dataset.ps5.split(':');pjStart50(k,+g);});}
      const ib=[...p.querySelectorAll('.box')].find(b=>/Proyek jangka pendek/.test((b.querySelector('h3')||{}).textContent||''));const intro=ib&&ib.querySelector(':scope > .mut');if(intro)intro.innerHTML=intro.innerHTML.replace(/Grade-mu [A-Z]+: proyek sampai grade <b>[A-Z]+<\/b>\./,'Jenis proyek terbuka bertahap sesuai grade pribadimu (C→SS).');}
    if(tb==='lt'&&e){const items=[...p.querySelectorAll('.item')];(PJ_L[e.t]||[]).forEach((d,i)=>{const it=items[i];if(!it)return;it.querySelectorAll('.mut').forEach(m=>{if(/Butuh grade pemain/.test(m.textContent))m.innerHTML='🔒 Butuh '+BIZ_T[e.t].ab+' grade '+d.g+' (akreditasi di Holding)';});});
      const ib=p.querySelectorAll('.box')[1];if(ib&&!p.querySelector('#ltg5'))ib.insertAdjacentHTML('beforeend','<div class="mut" id="ltg5" style="margin-top:4px">Grade proyek jangka panjang dibatasi grade akreditasi '+esc(e.name)+' '+gBadge(GRADES[entG(e)])+'.</div>');}}catch(x){console.warn('proj50',x);}return r;};
/* ---------- 4. Trofi ---------- */
(function tro50p(){if(typeof TROPHIES==='undefined')return;[{id:'p5-acc',t:'silver',n:'Terakreditasi',d:'Naikkan grade satu badan usaha lewat akreditasi.',c:()=>(S.cnt.acc||0)>=1},
  {id:'p5-accS',t:'gold',n:'Firma Prima',d:'Satu badan usaha mencapai grade S.',c:()=>S.track==='own'&&entList().some(e=>entG(e)>=3)},
  {id:'p5-accSS',t:'platinum',n:'Lima Bintang Elite',d:'Satu badan usaha mencapai grade SS.',c:()=>S.track==='own'&&entList().some(e=>entG(e)>=4)},
  {id:'p5-ssproj',t:'gold',n:'Suara Kebijakan',d:'Selesaikan proyek pribadi grade SS.',c:()=>((S.proj&&S.proj.hist)||[]).some(x=>x.g>=4)||((S.proj&&S.proj.items)||[]).some(x=>x.g>=4)}].forEach(x=>{if(!TROPHIES.some(y=>y.id===x.id))TROPHIES.push(x);});})();
