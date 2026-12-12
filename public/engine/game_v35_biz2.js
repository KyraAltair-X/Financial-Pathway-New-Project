/* ===================== TaxPro Story v3.5 — Holding: pendirian, kas, prive, aset, SDM, cabang, bulanan ===================== */
/* ---------- 8. Sengketa ikut badan usaha asalnya ---------- */
const _dQ35=dQueue;dQueue=function(D,stage,delay,note){if(D&&!D.ent){const e=entCur();D.ent=e?e.id:'me';}_dQ35(D,stage,delay,note);const q=S.dspQ[S.dspQ.length-1];if(q&&q.id===D.id&&!q.ent)q.ent=D.ent;};
dFlush=function(){if(!S.dspQ||!S.dspQ.length)return;const keep=[];const def=S.biz&&S.biz.ents.kkp?'kkp':'me';
  S.dspQ.forEach(q=>{const D=S.dsp[q.id];if(!D)return;if(q.day<=S.day){const id=q.ent||D.ent||def;withEnt(S.biz&&S.biz.ents[id]?id:'me',()=>S.tasks.push(dTask(D)));if(q.note)log('📨 '+q.note);}else keep.push(q);});S.dspQ=keep;};

/* ---------- 9. Pendirian badan usaha ---------- */
function canFound(t){const T=BIZ_T[t];if(S.biz.ents[t])return{ok:false,why:'Sudah berdiri'};if(!T.req())return{ok:false,why:T.reqT()};if(S._p.money<T.min)return{ok:false,why:'Modal minimal '+fmtRp(T.min)+' dari rekening pribadi'};return{ok:true};}
function foundEntity(t,name0){const T=BIZ_T[t];const c=canFound(t);if(!c.ok)return toast('🔒 '+c.why);const emp=S.track==='emp';const pm=S._p.money;
  const opts=[T.min,T.min*3,Math.round(pm*0.25/1e6)*1e6,Math.round(pm*0.5/1e6)*1e6].filter((v,i,a)=>v>=T.min&&v<=pm&&a.indexOf(v)===i).sort((a,b)=>a-b);
  const defName=(S._p.brand||S.name.toUpperCase())+T.suf;
  const m=modal('<h3>'+T.ic+' Dirikan '+esc(T.n)+'</h3><div class="mut">Dasar: '+esc(T.basis)+'. Bentuk: '+({firma:'persekutuan/firma',persekutuan:'persekutuan perdata atau perseorangan',pt:'Perseroan Terbatas'})[T.form]+'.'+(emp?'<br><b style="color:var(--orange)">Kamu akan mengundurkan diri dari Nusantara Tax Advisory.</b> Gaji berhenti; tim kantor tetap di kantor lama.':'')+'</div>'+
    '<input class="txt" id="nm" maxlength="28" value="'+esc(name0||defName)+'" style="margin-top:8px"><div class="mut" style="margin-top:8px">Modal disetor dari rekening pribadi (saldo '+fmtRp(pm)+'):</div><div class="row wrap" style="margin-top:4px">'+opts.map((v,i)=>'<button class="btn sm '+(i===0?'gold':'')+'" data-cap="'+v+'">'+fmtRp(v)+'</button>').join('')+'</div><button class="btn ghost" id="x" style="width:100%;margin-top:8px">Batal</button>');
  on('#x',closeModal,m);on('[data-cap]',el=>{const cap=+el.dataset.cap;const nm=($('#nm').value||'').trim().toUpperCase()||defName;if(nm.length<2)return toast('Isi nama');closeModal();doFound(t,nm,cap);},m);}
function doFound(t,nm,cap){const T=BIZ_T[t];const emp=S.track==='emp';
  if(emp){S.track='own';S._p.staff=[];S._p.tasks=[];S.flags.soloDay=S.day;S._p.brand=S._p.brand||nm.replace(/ (TAX|ACCOUNTING|DAN REKAN.*|LOGISTIK)$/,'');}
  if(!S._p.brand)S._p.brand=nm;if(!S.biz.name)S.biz.name=S._p.brand+' Group';
  const e=newEnt(t,nm,S.day);e.money=cap;S._p.money-=cap;S.biz.ents[t]=e;S.biz.workAt=t;
  withEnt(t,()=>{if(t==='kkp'||BIZ_SP_JOIN(t))spJoinAll35(t);});log('Mendirikan '+T.ab+' '+nm+' (modal '+fmtRp(cap)+')');S.cnt=S.cnt||{};S.cnt.found=(S.cnt.found||0)+1;save();hud();
  ENT_VIEW=t;setBg(withEnt(t,()=>ownRoom(0)));ENT_VIEW=null;setChars([{w:'me',ex:'smile'}]);
  say([{w:'me',ex:'talk',t:(emp?'Mulai hari ini aku berdiri sendiri. ':'')+nm+'… '+T.ab+' ini akan tumbuh jadi pemain besar.'},
    emp?{w:'ratna',ex:'smile',t:'Aku bangga padamu, '+S.name+'. Ingat: integritas lebih mahal dari fee apa pun.'}:null,
    {w:'narr',t:T.n+' berdiri dengan modal '+fmtRp(cap)+'. Kas badan usaha terpisah dari rekening pribadimu: pendapatan klien masuk kas, gaji & sewa dibayar dari kas. Tarik prive lewat menu Holding.',fx:()=>{cutin(T.ab+' BERDIRI!','#ffe27a');animBurst&&animBurst('gold');}}],()=>MENUS.holding(t));}
function BIZ_SP_JOIN(t){return true;}
function spJoinAll35(t){for(const id in S.sp){const d=SPECIALS.get(id);if(!d)continue;const fit=spFits(d,t);if(!fit||entList().some(e=>e.staff.some(s=>s.sp===id)))continue;if(S.staff.length>=staffCap()){S.sp[id].pending=t;continue;}
  const st=genStaff(S.sp[id].grade,false);st.name=d.n;st.g=d.look.g;st.look=d.look;st.sp=id;st.trait=d.trait;st.salary=SSAL[st.grade];S.staff.push(st);S.sp[id].pending=false;}}
function spFits(d,t){const j=d.job;if(d.biz)return d.biz.includes(t);if(TAX_ROLES.includes(j))return t==='kkp';return false;}
spJoinAll=function(){const e=entCur();if(e)spJoinAll35(e.t);};
goSolo=function(brand){foundEntity('kkp',brand);};
canGoSolo=function(){return S.track==='emp'&&izinKP().ok;};

/* ---------- 10. Prive / dividen & setor modal ---------- */
function opex(e){return withEnt(e.id,()=>Math.round((e.staff.reduce((a,s)=>a+s.salary,0)+poolSal(e))*financeMult()+OWN_OFF[e.office].rent+assetUpkeep(e)));}
function poolSal(e){let s=0;for(const g in e.pool||{})s+=e.pool[g]*SSAL[g]*0.8;return s;}
function assetUpkeep(e){let s=0;for(const k in e.assets||{})s+=e.assets[k]*3e6*(1+e.office);return s;}
function priveCap(e){const mi=Math.floor(S.day/DPM);if(e.pv.m!==mi){e.pv={m:mi,out:0};}const reserve=opex(e)*3;return Math.max(0,Math.floor((Math.min(e.money-reserve,e.money*0.4)-e.pv.out)/1e5)*1e5);}
function doPrive(e,amt){amt=Math.min(amt,priveCap(e));if(amt<=0)return toast('Batas prive bulan ini habis (sisakan cadangan 3× biaya bulanan)');
  e.money-=amt;e.pv.out+=amt;let net=amt,tax=0;if(BIZ_T[e.t].form==='pt'){tax=Math.round(amt*0.1);net=amt-tax;}S._p.money+=net;log((tax?'Dividen ':'Prive ')+e.name+' '+fmtRp(amt));save();hud();
  toast(tax?'💸 Dividen '+fmtRp(amt)+' · PPh final 10% '+fmtRp(tax)+' · diterima '+fmtRp(net):'💸 Prive '+fmtRp(amt)+' masuk rekening pribadi');}
function doSetor(e,amt){if(S._p.money<amt)return toast('Saldo pribadi kurang');S._p.money-=amt;e.money+=amt;log('Setor modal ke '+e.name+' '+fmtRp(amt));save();hud();toast('🏦 Setor modal '+fmtRp(amt));}

/* ---------- 11. MENU HOLDING ---------- */
const HTABS=[['ikh','📊 Ikhtisar'],['aset','🏢 Aset & kantor'],['sdm','👥 SDM'],['cab','🌏 Cabang'],['prj','🧪 Proyek']];
MENUS.holding=function(id,tab){ENT_UI='menu';if(!S.biz)return lobby();sceneLobby('smile');if(!id){ENT_VIEW=null;return holdingHome();}
  const e=S.biz.ents[id];if(!e)return holdingHome();ENT_VIEW=id;ENT_LAST=id;tab=tab||S.flags.htab||'ikh';S.flags.htab=tab;
  hud();setBg(ownRoom(e.office));setChars(e.lead?[{look:leadInfo(e.lead)&&leadInfo(e.lead).look,pos:'right',ex:'smile'}]:[]);
  const T=BIZ_T[e.t];const head='<div class="box"><h3><span>'+T.ic+' '+esc(e.name)+'</span><span class="mut">'+T.ab+' · '+entLevel(e)+'</span></h3><div class="row wrap">'+HTABS.map(x=>'<span class="pill '+(tab===x[0]?'on':'')+'" data-ht="'+x[0]+'">'+x[1]+'</span>').join('')+'</div></div>';
  if(tab==='sdm')return holdSDM(e,head);const body=tab==='aset'?holdAset(e):tab==='cab'?holdCab(e):tab==='prj'?'':holdIkh(e);
  if(tab==='prj'){ENT_VIEW=null;return MENUS.proj('lt',id);}
  P(head+body+'<div class="row"><button class="btn ghost" id="hbk" style="flex:1">⬅ Grup</button><button class="btn ghost" id="bk" style="flex:1">Lobi</button></div>');bindHold(e,tab);};
function holdingHome(){const es=entList();const tot=es.reduce((a,e)=>a+e.money,0);const hc=es.reduce((a,e)=>a+headcount(e),0);
  P('<div class="box"><h3><span>🏛️ '+esc(S.biz.name||'Grup Usaha')+'</span><span class="mut">reputasi grup ★'+Math.round(S.biz.grp||0)+'</span></h3><div class="mut">👛 Rekening pribadi <b>'+fmtRp(S._p.money)+'</b> · ★ pribadi '+S._p.rep+'<br>🏦 Total kas badan usaha <b>'+fmtRp(tot)+'</b> · '+es.length+' badan usaha · '+hc+' SDM · '+allPartners().length+' partner</div>'+
   '<div class="mut" style="margin-top:6px">Kas setiap badan usaha terpisah. Pendapatan badan usaha dipakai untuk pengembangan (kantor, aset, SDM, proyek jangka panjang); pindahkan ke rekening pribadi lewat prive/dividen dengan batas.</div></div>'+
   (es.length?es.map(e=>{const T=BIZ_T[e.t];return '<button class="opt" data-he="'+e.id+'" style="border-left:4px solid '+T.c+'"><b>'+T.ic+'</b>'+esc(e.name)+' <span class="mut">'+T.ab+' · '+entLevel(e)+'</span><br><span class="mut">Kas '+fmtRp(e.money)+(e.money<0?' ⚠️':'')+' · ★'+e.rep+' · '+e.staff.length+(poolN(e)?'+'+poolN(e):'')+' SDM · partner '+e.partners.length+(e.branches.length?' · '+e.branches.length+' cabang':'')+(e.last?' · laba bln lalu '+fmtRp(e.last.net):'')+'</span></button>';}).join(''):'<div class="box mut">Belum ada badan usaha. Penuhi syarat profesi di bawah, lalu dirikan.</div>')+
   '<div class="box"><h3>➕ Dirikan badan usaha</h3>'+BIZ_ORD.map(t=>{const T=BIZ_T[t];const has=!!S.biz.ents[t];const c=has?{ok:false,why:'Sudah berdiri'}:canFound(t);return '<div class="item"><div class="row sp"><b>'+T.ic+' '+esc(T.n)+' ('+T.ab+')</b>'+(has?'<span style="color:var(--green)">● berdiri</span>':'<button class="btn sm '+(c.ok?'gold':'')+'" data-fd="'+t+'" '+(c.ok?'':'disabled')+'>Dirikan</button>')+'</div><div class="mut">'+esc(T.basis)+' · modal min. '+fmtRp(T.min)+(has?'':'<br>'+(c.ok?'✅ Syarat terpenuhi':'🔒 '+esc(c.why)))+'</div></div>';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-he]',el=>MENUS.holding(el.dataset.he));on('[data-fd]',el=>foundEntity(el.dataset.fd));}
function holdIkh(e){const T=BIZ_T[e.t];const cap=priveCap(e);const L=e.lead?leadInfo(e.lead):null;const pt=T.form==='pt';
  const leads=leadCands(e);
  return '<div class="box"><h3><span>🏦 Kas & reputasi</span><b>'+fmtRp(e.money)+'</b></h3><div class="mut">★ reputasi '+T.ab+' '+e.rep+' · berdiri '+dateLabelOf(e.since)+' · '+e.cnt.tasks+' pekerjaan ('+e.cnt.best+' tepat)'+(typeof recog==='function'?'<br>📣 Pengakuan pasar <b>'+recog(e)+'/'+recTh(e)+'</b> · prospek '+Math.floor(e.leads||0)+(recog(e)<recTh(e)?' — <span style="color:var(--orange)">klien belum datang sendiri; cari lewat tab 📣 Klien</span>':''):'')+'<br>Biaya bulanan ±'+fmtRp(opex(e))+' (gaji, sewa, perawatan aset) · fee ×'+entFeeMult(e).toFixed(2)+' · bonus akurasi staf +'+Math.round((0.02*aLv(e,'it')+hierBonus(e))*100)+'%'+
   (e.last?'<br>Bulan lalu: pendapatan '+fmtRp(e.last.inc)+' · biaya '+fmtRp(e.last.cost)+' · <b>'+(e.last.net>=0?'laba ':'rugi ')+fmtRp(e.last.net)+'</b>':'')+'</div>'+
   '<div class="row wrap" style="margin-top:8px"><button class="btn sm gold" data-pv="1" '+(cap>0?'':'disabled')+'>'+(pt?'Bagi dividen':'Tarik prive')+' (maks '+fmtRp(cap)+')</button><button class="btn sm" data-st5="1">Setor modal</button></div>'+
   '<div class="mut" style="margin-top:4px">'+(pt?'PPJK berbentuk PT: uang keluar ke pemegang saham berupa dividen, dipotong PPh final 10% (dividen dalam negeri untuk WP OP dikecualikan hanya bila diinvestasikan kembali di Indonesia sesuai PP 55/2022).':'Prive bukan biaya usaha. Batas: 40% kas dan wajib menyisakan cadangan 3× biaya bulanan.')+'</div></div>'+
   '<div class="box"><h3>🧑‍💼 Pimpinan '+T.ab+'</h3><div class="mut">'+(L?'<div class="row"><div style="width:44px;height:54px">'+portrait(L.look,'smile')+'</div><div><b>'+esc(L.n)+'</b> '+gBadge(L.grade,L.lv)+(L.rar!=null?' '+rarTag(L.rar):'')+'<br>Bonus fee & otomatisasi +'+Math.round(leadBonus(e)*100)+'%</div></div>':'Belum ada. Tunjuk partner atau Bintang Firma untuk memimpin badan usaha ini; stat & rarity-nya menaikkan fee dan hasil autopilot.')+'</div>'+
   (leads.length?'<div class="row wrap" style="margin-top:6px">'+leads.map(c=>'<button class="btn sm '+(e.lead===c.id?'green':'ghost')+'" data-ld="'+c.id+'">'+esc(c.n.split(/[ ,]/)[0])+' '+gBadge(c.grade,c.lv)+'</button>').join('')+'</div>':'')+'</div>'+
   '<div class="box"><h3>🤝 Partner ('+e.partners.length+'/'+withEnt(e.id,()=>maxPartners())+')</h3><div class="mut">'+(e.partners.length?e.partners.map(id=>esc((ICS.get(id)||{n:id}).n)).join(', '):'Belum ada partner.')+'<br>Ajak Karakter Penting berafinitas ≥50 yang profesinya cocok (menu Relasi).'+(e.t==='kkp'?' Firma pajak wajib ≥2 Konsultan Pajak & ≥2/3 rekannya Konsultan Pajak (PMK 55/2026 Pasal 16).':e.t==='kap'?' KAP persekutuan: ≥2/3 rekan wajib Akuntan Publik (UU 5/2011 Pasal 13).':'')+'</div></div>';}
function dateLabelOf(d){const p=dp(d||0);return MONTHS[p.month]+' '+p.year;}
function leadCands(e){const out=[];e.partners.forEach(id=>{const x=S.icd[id];const d=ICS.get(id);if(x&&d)out.push({id,n:d.n,grade:x.grade,lv:x.lv});});
  e.staff.filter(s=>s.sp).forEach(s=>{const x=S.sp[s.sp],d=SPECIALS.get(s.sp);if(x&&d)out.push({id:s.sp,n:d.n,grade:x.grade,lv:x.lv});});return out;}
function holdAset(e){const T=BIZ_T[e.t];const list=ASSETS.concat([Object.assign({ic:'⭐'},T.asset)]);const maxL=Math.min(5,e.office+2);
  return '<div class="box"><h3>🏢 Kantor '+T.ab+'</h3>'+OWN_OFF.map((o,i)=>'<div class="item"><div class="row sp"><b>'+esc(o.n)+'</b>'+(e.office===i?'<span style="color:var(--green)">● dipakai</span>':e.office>i?'<span class="mut">terlampaui</span>':'<button class="btn sm" data-of="'+i+'" '+(e.money>=o.move?'':'disabled')+'>Pindah</button>')+'</div><div class="mut">'+fmtRp(o.move)+' · sewa '+fmtRp(o.rent)+'/bln · kapasitas '+o.cap+' SDM · '+ENT_LV[i]+' · hierarki '+[2,3,4,5,6,7,7][i]+' jenjang'+(i>=3?' · SDM otomatis':'')+(i>=4?' · cabang luar negeri':'')+'</div></div>').join('')+'</div>'+
   '<div class="box"><h3>🛠️ Aset usaha <span class="mut">level maks. '+maxL+' (naik bersama kantor)</span></h3>'+list.map(a=>{const lv=aLv(e,a.id);const c=assetCost(e,lv);return '<div class="item"><div class="row sp"><b>'+a.ic+' '+esc(a.n)+' <span class="mut">Lv '+lv+'</span></b>'+(lv>=maxL?'<span class="mut">maks</span>':'<button class="btn sm" data-as="'+a.id+'" '+(e.money>=c?'':'disabled')+'>'+(lv?'Upgrade':'Beli')+' '+fmtRp(c)+'</button>')+'</div><div class="mut">'+esc(a.d)+' · perawatan '+fmtRp(3e6*(1+e.office))+'/lvl/bln</div></div>';}).join('')+'</div>';}
function holdCab(e){if(e.office<4)return '<div class="box"><h3>🌏 Cabang luar negeri</h3><div class="mut">🔒 Terbuka setelah '+BIZ_T[e.t].ab+' pindah ke Tower sendiri (taraf Top Nasional). Cabang dikelola otomatis: rekrutmen, pengembangan SDM, dan upgrade kantor cabang memakai laba cabang itu sendiri.</div></div>';
  const mx=[0,0,0,0,2,6,12][e.office];const cost=brCost(e);const free=BR_C.filter(c=>!e.branches.some(b=>b.cc===c.id));const cands=brLeadCands(e);
  return '<div class="box"><h3><span>🌏 Cabang ('+e.branches.length+'/'+mx+')</span></h3><div class="mut">Setiap cabang tumbuh otomatis (Lv 1–5). Tunjuk partner atau Bintang Firma untuk menangani kasus lintas negara di cabang itu: fee dan laporan kasus bulanan bertambah.</div></div>'+
   e.branches.map((b,i)=>{const L=b.lead?leadInfo(b.lead):null;return '<div class="item"><div class="row sp"><b>'+b.f+' '+esc(b.n)+' <span class="mut">Lv '+b.lv+' · '+b.hc+' SDM</span></b><span class="mut">laba bln lalu '+fmtRp(b.last||0)+'</span></div><div class="mut">Akumulasi untuk upgrade '+fmtRp(b.acc||0)+'/'+fmtRp(brUp(b))+' · '+(L?'Dipimpin '+esc(L.n.split(/[ ,]/)[0]):'Belum ada pimpinan')+(b.log&&b.log.length?'<br>📁 '+esc(b.log[0]):'')+'</div>'+
    (cands.length?'<div class="row wrap" style="margin-top:4px">'+cands.map(c=>'<button class="btn sm '+(b.lead===c.id?'green':'ghost')+'" data-bl="'+i+':'+c.id+'">'+esc(c.n.split(/[ ,]/)[0])+'</button>').join('')+'</div>':'')+'</div>';}).join('')+
   (e.branches.length<mx&&free.length?'<div class="box"><h3>Buka cabang baru · '+fmtRp(cost)+'</h3><div class="row wrap">'+free.map(c=>'<button class="btn sm" data-bo="'+c.id+'" '+(e.money>=cost?'':'disabled')+'>'+c.f+' '+esc(c.n)+'</button>').join('')+'</div></div>':'');}
const BR_C=[{id:'sg',f:'🇸🇬',n:'Singapura'},{id:'my',f:'🇲🇾',n:'Malaysia'},{id:'hk',f:'🇭🇰',n:'Hong Kong'},{id:'jp',f:'🇯🇵',n:'Jepang'},{id:'au',f:'🇦🇺',n:'Australia'},{id:'ae',f:'🇦🇪',n:'Uni Emirat Arab'},{id:'nl',f:'🇳🇱',n:'Belanda'},{id:'gb',f:'🇬🇧',n:'Inggris'},{id:'us',f:'🇺🇸',n:'Amerika Serikat'},{id:'de',f:'🇩🇪',n:'Jerman'},{id:'cn',f:'🇨🇳',n:'Tiongkok'},{id:'ch',f:'🇨🇭',n:'Swiss'}];
const brCost=e=>Math.round(25e9*(1+0.35*e.branches.length)*(e.t==='kap'?1.3:e.t==='kja'?0.6:1));
const brUp=b=>b.lv*12e9;
function brLeadCands(e){const used=new Set();entList().forEach(x=>x.branches.forEach(b=>{if(b.lead)used.add(b.lead);}));return leadCands(e);}
function bindHold(e,tab){on('#bk',lobby);on('#hbk',()=>MENUS.holding());on('[data-ht]',el=>MENUS.holding(e.id,el.dataset.ht));
  on('[data-pv]',()=>{const cap=priveCap(e);const m=modal('<h3>'+(BIZ_T[e.t].form==='pt'?'Bagi dividen':'Tarik prive')+'</h3><div class="mut">Maksimal bulan ini '+fmtRp(cap)+'</div><div class="grid2" style="margin-top:8px">'+[0.25,0.5,1].map(f=>'<button class="btn sm" data-pa="'+Math.floor(cap*f/1e5)*1e5+'">'+Math.round(f*100)+'% · '+fmtRp(Math.floor(cap*f/1e5)*1e5)+'</button>').join('')+'</div><button class="btn ghost" id="x" style="width:100%;margin-top:8px">Batal</button>');
    on('#x',closeModal,m);on('[data-pa]',el=>{closeModal();doPrive(e,+el.dataset.pa);MENUS.holding(e.id,'ikh');},m);});
  on('[data-st5]',()=>{const pm=S._p.money;const m=modal('<h3>Setor modal ke '+esc(e.name)+'</h3><div class="mut">Saldo pribadi '+fmtRp(pm)+'</div><div class="grid2" style="margin-top:8px">'+[0.1,0.25,0.5,1].map(f=>'<button class="btn sm" data-sa="'+Math.floor(pm*f/1e5)*1e5+'" '+(pm*f>=1e5?'':'disabled')+'>'+Math.round(f*100)+'% · '+fmtRp(Math.floor(pm*f/1e5)*1e5)+'</button>').join('')+'</div><button class="btn ghost" id="x" style="width:100%;margin-top:8px">Batal</button>');
    on('#x',closeModal,m);on('[data-sa]',el=>{closeModal();doSetor(e,+el.dataset.sa);MENUS.holding(e.id,'ikh');},m);});
  on('[data-ld]',el=>{e.lead=e.lead===el.dataset.ld?null:el.dataset.ld;save();toast(e.lead?'🧑‍💼 Pimpinan baru ditunjuk':'Pimpinan dikosongkan');MENUS.holding(e.id,'ikh');});
  on('[data-of]',el=>{const i=+el.dataset.of;const o=OWN_OFF[i];if(i>=2&&!e.firm&&e.t!=='ppjk')return toast('Bentuk persekutuan bersama minimal 1 partner dulu untuk kantor sebesar ini');if(e.money<o.move)return;e.money-=o.move;e.office=i;log(e.name+' pindah kantor: '+o.n);save();hud();cutin('KANTOR BARU!','#ffe27a',()=>MENUS.holding(e.id,'aset'));});
  on('[data-as]',el=>{const id=el.dataset.as;const lv=aLv(e,id);const c=assetCost(e,lv);if(e.money<c)return;e.money-=c;e.assets[id]=lv+1;log(e.name+': aset '+id+' Lv '+(lv+1));save();floater('Lv '+(lv+1)+'!','#ffe27a');MENUS.holding(e.id,'aset');});
  on('[data-bo]',el=>{const c=BR_C.find(x=>x.id===el.dataset.bo);const cost=brCost(e);if(e.money<cost)return;e.money-=cost;e.branches.push({cc:c.id,f:c.f,n:c.n,lv:1,hc:20,acc:0,lead:null,log:[],last:0});S.biz.grp+=5;log(e.name+' membuka cabang '+c.n);save();cutin(c.f+' CABANG BARU!','#ffe27a',()=>MENUS.holding(e.id,'cab'));});
  on('[data-bl]',el=>{const [i,id]=el.dataset.bl.split(':');const b=e.branches[+i];entList().forEach(x=>x.branches.forEach(bb=>{if(bb!==b&&bb.lead===id)bb.lead=null;}));b.lead=b.lead===id?null:id;save();MENUS.holding(e.id,'cab');});}

/* ---------- 12. SDM berjenjang (org chart) + SDM otomatis ---------- */
function holdSDM(e,head){ENT_VIEW=e.id;_hr35();const p=$('#panel');const T=BIZ_T[e.t];const d=entDepth(e);const rows=[];
  for(let k=d-1;k>=0;k--){const st=e.staff.filter(s=>staffPos(e,s)===k);rows.push({n:T.pos[Math.round(k*(T.pos.length-1)/Math.max(1,d-1))],list:st});}
  const pool=e.pool||{};const pn=poolN(e);const autoF=e.office>=3;
  const org='<div class="box"><h3><span>🧭 Struktur organisasi</span><span class="mut">'+d+' jenjang · '+headcount(e)+' SDM</span></h3><div class="org">'+
   '<div class="orow top"><span class="onode me">👑 '+esc(S.name)+'<br><small>Pemilik / Managing Partner</small></span></div>'+
   (e.partners.length?'<div class="orow"><span class="onode pt">🤝 '+e.partners.map(id=>esc((ICS.get(id)||{n:id}).n.split(/[ ,]/)[0])).join(' · ')+'<br><small>Partner</small></span></div>':'')+
   rows.map((r,i)=>'<div class="orow" style="--w:'+(40+i*60/d)+'%"><span class="onode"><b>'+esc(r.n)+'</b> · '+r.list.length+'<br><small>'+(r.list.slice(0,5).map(s=>esc(s.name.split(' ')[0])).join(', ')||'—')+(r.list.length>5?' +'+(r.list.length-5):'')+'</small></span></div>').join('')+
   (pn?'<div class="orow"><span class="onode pool">👥 Tim operasional otomatis: '+GRADES.filter(g=>pool[g]).map(g=>g+' '+pool[g]).join(' · ')+'</span></div>':'')+'</div>'+
   '<div class="mut" style="margin-top:6px">Jenjang tumbuh bersama kantor. Setiap jenjang supervisi (≥4) yang terisi menambah akurasi seluruh tim +2% (kini +'+Math.round(hierBonus(e)*100)+'%).</div>'+
   '<div class="row sp" style="margin-top:6px"><span>🤖 SDM otomatis '+(autoF?'<b style="color:var(--green)">wajib aktif</b> (skala '+entLevel(e)+')':'')+'</span>'+(autoF?'':'<button class="btn sm '+(e.auto?'green':'ghost')+'" id="au5">'+(e.auto?'AKTIF':'NONAKTIF')+'</button>')+'</div><div class="mut">Otomatis tiap akhir bulan: rekrut sampai 60–80% kapasitas, pelatihan rutin, naik grade staf ★5, dan tim operasional (kapasitas >40) tanpa perlu kamu kelola satu per satu.</div></div>';
  const first=p.querySelector('.box');if(first){first.insertAdjacentHTML('beforebegin',head);first.insertAdjacentHTML('afterend',org);}
  const bk=p.querySelector('#bk');if(bk){bk.insertAdjacentHTML('beforebegin','<button class="btn ghost" id="hbk" style="width:100%;margin-bottom:6px">⬅ Grup</button>');bk.onclick=()=>{SFX.blip();lobby();};}
  on('#hbk',()=>MENUS.holding());on('[data-ht]',el=>MENUS.holding(e.id,el.dataset.ht));on('#au5',()=>{e.auto=!e.auto;save();MENUS.holding(e.id,'sdm');});}
const _hr35=MENUS.hr;
MENUS.hr=function(){if(S.track==='own'&&S.biz&&entList().length){const id=ENT_VIEW||ENT_LAST||entList()[0].id;return MENUS.holding(id,'sdm');}ENT_VIEW=null;return _hr35();};
const NAMED_CAP=40;
function autoHR(e,lines){return withEnt(e.id,()=>{if(!(e.office>=3||e.auto))return;const cap=OWN_OFF[e.office].cap;const named=Math.min(NAMED_CAP,staffCap());let hired=0,tr=0,up=0,cost=0;const budget=Math.max(0,e.money-opex(e)*2);
  const hc=2e6*(1+e.office);while(e.staff.length<Math.round(named*0.7)&&cost+hc<budget*0.3&&hired<6){const g=rollGrade();const st=genStaff(g,false);e.staff.push(st);hired++;cost+=hc;}
  e.staff.forEach(s=>{const c=SSAL[s.grade]*0.2;if(cost+c<budget*0.5){cost+=c;staffGain(s,30);tr++;}if(s.lv>=5&&s.grade!=='SS'){const ng=GRADES[gI(s.grade)+1];const c2=SSAL[ng]*3;if(cost+c2<budget*0.6){cost+=c2;s.grade=ng;s.lv=1;s.xp=0;s.salary=SSAL[ng];for(const k in s.stats)s.stats[k]=Math.max(s.stats[k],SRANGE[ng][0]);up++;}}});
  if(cap>NAMED_CAP){e.pool=e.pool||{};const tgt=Math.round((cap-NAMED_CAP)*0.6);const cur=poolN(e);if(cur<tgt){const add=Math.max(1,Math.round((tgt-cur)*0.15));for(let i=0;i<add;i++){const g=GRADES[Math.min(3,gI(rollGrade()))];e.pool[g]=(e.pool[g]||0)+1;}hired+=add;}
    if(Math.random()<0.5){const gs=GRADES.filter(g=>e.pool[g]>0&&g!=='SS');if(gs.length){const g=pick(gs);const k=Math.max(1,Math.round(e.pool[g]*0.05));e.pool[g]-=k;const ng=GRADES[gI(g)+1];e.pool[ng]=(e.pool[ng]||0)+k;up+=k;}}}
  e.money-=cost;if(hired||tr||up)lines.push(['🤖 SDM otomatis: +'+hired+' rekrut · '+tr+' pelatihan · '+up+' naik grade',-cost]);});}

/* ---------- 13. Cabang: dijalankan otomatis ---------- */
const BR_CASES=['penentuan BUT agen tergantung','restrukturisasi rantai pasok','MAP atas koreksi TP','klaim P3B dividen','due diligence akuisisi','konsolidasi laporan grup','penilaian aset properti regional','audit anak usaha','dokumen ekspor-impor & preferensi tarif','pajak minimum global grup'];
function branchMonth(e,lines){let net=0;e.branches.forEach(b=>{const L=b.lead?leadInfo(b.lead):null;const lm=1+(L?0.15+0.05*gI(L.grade)+(L.rar||0)*0.03:0);const rev=Math.round(2e9*b.lv*lm*rnd(0.8,1.2)*(1+e.rep/2000));const cst=Math.round(1.2e9*b.lv);b.last=rev-cst;net+=b.last;b.acc=(b.acc||0)+Math.max(0,b.last)*0.4;
  if(b.lv<5&&b.acc>=brUp(b)){b.acc-=brUp(b);b.lv++;b.hc=20*b.lv+ri(0,9);lines.push(['🌏 Cabang '+b.n+' naik ke Lv '+b.lv+' (otomatis)',0]);}
  b.log=b.log||[];if(L){const n=ri(1,3);for(let i=0;i<n;i++){const q=Math.random()<0.55+0.05*gI(L.grade)?'tepat':'cukup';b.log.unshift(L.n.split(/[ ,]/)[0]+': '+pick(BR_CASES)+' → '+q);if(ICS.has(b.lead))icGain(b.lead,8);else spGain(b.lead,8);}b.log.length=Math.min(b.log.length,4);e.rep+=1;}});
  if(e.branches.length){const keep=Math.round(net*0.6);e.money+=keep;e.incomeM+=Math.max(0,keep);lines.push(['🌏 Laba '+e.branches.length+' cabang (60% ditarik ke pusat)',keep]);}}

/* ---------- 14. Akhir bulan & akhir tahun per badan usaha ---------- */
const _monthEnd35=monthEnd;monthEnd=function(cb){if(S.track!=='own'||!entList().length)return _monthEnd35(cb);ENT_VIEW=null;const sec=[];
  const pl=[];withEnt('me',()=>{const gl=[];for(const id in S.icd){const x=S.icd[id];if(!x.met)continue;icGain(id,20);if(x.aff>=40){const d=rollLoot(x.aff>=80?'mid':'low');addItem(d.id);gl.push(['🎁 Kiriman '+ICS.get(id).n.split(' ')[0]+': '+d.n+' ('+RAR_N[d.r]+')',0]);}}
    if(S.incomeM)pl.push(['Pendapatan praktik pribadi',S.incomeM]);
    const h=HOMES[S.home];const hc=h.rent!=null?h.rent:Math.round(h.p*0.005);S.money-=hc;pl.push([h.rent!=null?'Sewa '+h.n:'Perawatan rumah',-hc]);
    if(S.vehicle>=0){const vc=Math.round(VEH[S.vehicle].p*0.01);S.money-=vc;pl.push(['Perawatan kendaraan',-vc]);}
    const ads=Math.round(S.side.followers*150);if(ads){S.money+=ads;pl.push(['Iklan konten ('+S.side.followers.toLocaleString('id-ID')+' pengikut)',ads]);}
    if(S.side.books){const roy=Math.round(S.side.books*1e6*GMULT[pGradeI()]);S.money+=roy;pl.push(['Royalti '+S.side.books+' buku',roy]);}
    projMonth(pl);
    if(S.flags.intM){pl.push(['Bunga/kupon bersih (sudah dipotong PPh final)',Math.round(S.flags.intM)]);S.flags.intM=0;}
    if(S.flags.riskHit){pl.push(['Konsekuensi saran berisiko (pemeriksaan/komplain)',-S.flags.riskHit]);S.flags.riskHit=0;}
    S.incomeM=0;S.bonusM=0;pl.push(...gl);});
  sec.push({n:'👤 Pribadi',bal:S._p.money,lines:pl});
  entList().forEach(e=>withEnt(e.id,()=>{const L=[];const inc=S.incomeM;L.push(['Pendapatan klien',inc]);
    const sal=Math.round((e.staff.reduce((a,s)=>a+s.salary,0)+poolSal(e))*financeMult());const rent=Math.round(OWN_OFF[e.office].rent*(S.certs.cpma?0.95:1)*financeMult());const up=assetUpkeep(e);
    let spSal=0;for(const id in S.sp){const d=SPECIALS.get(id);if(!d||spFits(d,e.t)||TAX_ROLES.includes(d.job))continue;if((S.sp[id].home||entList()[0].id)!==e.id)continue;spSal+=Math.round(SSAL[S.sp[id].grade]*0.35*(1+0.1*(S.sp[id].lv-1)));spGain(id,30);}spSal=Math.round(spSal*financeMult());
    S.money-=sal+rent+up+spSal;L.push(['Gaji SDM ('+headcount(e)+')',-sal]);L.push(['Sewa/perawatan kantor',-rent]);if(up)L.push(['Perawatan aset usaha',-up]);if(spSal)L.push(['Gaji Bintang Firma (pendukung)',-spSal]);
    if(S.commM){L.push(['Komisi partner (sudah dipotong dari fee)',-S.commM]);}
    branchMonth(e,L);ltMonth(e,L);autoHR(e,L);
    if(e.money<0){const need=-e.money;const take=Math.min(need,Math.max(0,S._p.money));if(take>0){S._p.money-=take;e.money+=take;L.push(['⚠️ Talangan otomatis dari rekening pribadi',take]);}if(e.money<0){e.rep=Math.max(0,e.rep-5);L.push(['⚠️ Kas negatif: reputasi −5',0]);}}
    const cost=sal+rent+up+spSal;e.last={inc,cost,net:inc-cost};S.incomeM=0;S.commM=0;sec.push({n:BIZ_T[e.t].ic+' '+e.name,bal:e.money,lines:L,sub:entLevel(e)+' · '+headcount(e)+' SDM'});}));
  S.mflags={};checkAch();save();sceneOffice('neutral');
  modal('<h3>📊 Laporan bulanan · '+MONTHS[(dp(S.day).month+11)%12]+'</h3>'+sec.map(s=>'<div class="msec"><div class="row sp"><b>'+esc(s.n)+'</b><span class="mut">saldo '+fmtRp(s.bal)+'</span></div>'+(s.sub?'<div class="mut">'+esc(s.sub)+'</div>':'')+s.lines.map(l=>'<div class="statline"><span>'+esc(l[0])+'</span><b style="color:'+(l[1]<0?'var(--red)':'var(--green)')+'">'+(l[1]?fmtRp(l[1]):'')+'</b></div>').join('')+'</div>').join('')+'<button class="btn gold" id="ok" style="width:100%;margin-top:10px">Lanjut</button>');
  on('#ok',()=>{closeModal();cb();});};
const _yearEnd35=yearEnd;yearEnd=function(cb){if(S.track!=='own'||!entList().length)return _yearEnd35(cb);ENT_VIEW=null;S.age++;let html='<h3>🏆 Anugerah Profesi Tahun '+(dp(S.day).year-1)+'</h3>';
  entList().forEach(e=>withEnt(e.id,()=>{const T=BIZ_T[e.t];const my=Math.round(S.rep+S.yrIncome/2e7+S.yrBest*1.5+e.branches.length*20);S.rivals.forEach(r=>r.s=Math.round(r.s*(r.g+rnd(-.08,.1))));
    const rows=[...S.rivals.map(r=>({n:r.n,s:r.s})),{n:e.name,s:my,me:1}].sort((a,b)=>b.s-a.s);const rk=rows.findIndex(r=>r.me)+1;if(rk===1){S.trophies++;S.rep+=20;S.biz.grp+=10;}else if(rk===2)S.rep+=8;
    html+='<div class="msec"><b>'+T.ic+' Kategori '+esc(T.n)+'</b><table class="rk">'+rows.map((r,i)=>'<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.n)+'</td><td style="text-align:right">'+r.s+'</td></tr>').join('')+'</table><div class="mut">'+(rk===1?'🏆 '+esc(e.name)+' terbaik! Reputasi +20':rk===2?'🥈 Peringkat 2 · Reputasi +8':'Peringkat '+rk)+'</div></div>';S.yrIncome=0;S.yrBest=0;}));
  S.kpiYear=0;S._p.yrIncome=0;S._p.yrBest=0;save();sceneAward();setChars([{w:'me',ex:'smile'}]);modal(html+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();cb();});};

/* ---------- 15. Partner per badan usaha ---------- */
function icBiz(id){const d=ICS.get(id);if(!d)return[];if(d.biz)return d.biz;return KP_IC[id]===0?['kkp','kja']:['kkp'];}
const _mkP35=makePartner;
makePartner=function(id){if(S.track!=='own')return toast('Dirikan badan usaha dulu');const d=ICS.get(id);if(!d)return;
  const es=entList().filter(e=>icBiz(id).includes(e.t)&&!e.partners.includes(id)&&withEnt(e.id,()=>e.partners.length<maxPartners()));
  if(!es.length)return toast(allPartners().includes(id)?d.n.split(' ')[0]+' sudah menjadi partner':'Belum ada badan usaha yang cocok untuk profesi '+d.n.split(' ')[0]+' (atau kapasitas partner penuh)');
  const go=e=>{if(e.t==='kkp'){ENT_FORCE=e.id;try{_mkP35(id);}finally{ENT_FORCE=undefined;}return;}joinPartner(e,id);};
  if(es.length===1)return go(es[0]);const m=modal('<h3>Ajak '+esc(d.n.split(' ')[0])+' ke badan usaha mana?</h3>'+es.map(e=>'<button class="opt" data-pe="'+e.id+'"><b>'+BIZ_T[e.t].ic+'</b>'+esc(e.name)+'</button>').join('')+'<button class="btn ghost" id="x" style="width:100%">Batal</button>');
  on('#x',closeModal,m);on('[data-pe]',el=>{closeModal();go(S.biz.ents[el.dataset.pe]);},m);};
function joinPartner(e,id){const d=ICS.get(id);if(e.t==='kap'){const ap=1+e.partners.concat([id]).filter(p=>icBiz(p).includes('kap')&&(ICS.get(p).ap)).length;const rek=2+e.partners.length;if(ap*3<2*rek)return modal('<h3>Komposisi rekan KAP</h3><p class="mut">UU 5/2011 Pasal 13: paling sedikit 2/3 rekan KAP persekutuan harus Akuntan Publik.</p><button class="btn gold" id="ok" style="width:100%">Mengerti</button>'),on('#ok',closeModal);}
  if(!e.firm){e.firm={since:S.day,name:e.name};}e.partners.push(id);log(d.n+' menjadi partner '+e.name);save();
  setBg(withEnt(e.id,()=>ownRoom(e.office)));say([{w:id,ex:'smile',t:(d.lines.r50||'Aku siap jadi partner.')},{w:'me',ex:'smile',t:'Selamat datang di '+e.name+'.'},{w:'narr',t:'Partner membawa klien bernilai tinggi dan bisa memimpin badan usaha atau cabang. Komisi '+Math.round(d.comm*100)+'% dari fee proyek yang mereka bawa.',fx:()=>cutin('PARTNER BARU!','#ffe27a')}],()=>{SFX.quest();checkAch();MENUS.holding(e.id,'ikh');});}

/* ---------- 16. Karier: ringkasan grup, trofi grup ---------- */
const _car35=MENUS.car;MENUS.car=function(){_car35();const boxes=[...document.querySelectorAll('#panel .box')];const h=b=>(b.querySelector('h3')||{}).textContent||'';
  const so=boxes.find(b=>/Buka praktik sendiri/.test(h(b)));if(so){const hh=so.querySelector('h3');if(hh)hh.textContent='🚀 Buka praktik sendiri (KKP)';const m=so.querySelector('.mut');if(m)m.innerHTML+='<br>Profesi lain (KJA, KAP, KJPP, PPJK) bisa didirikan dari menu <b>Holding</b> begitu izinnya kamu pegang.';}
  const fb=boxes.find(b=>/Firma & partner/.test(h(b)));if(fb&&S.track==='own'){fb.innerHTML='<h3>🏛️ Grup usaha</h3><div class="mut">'+entList().map(e=>BIZ_T[e.t].ic+' <b>'+esc(e.name)+'</b> · '+entLevel(e)+' · partner '+e.partners.length+': '+(e.partners.map(id=>esc((ICS.get(id)||{n:id}).n.split(' ')[0])).join(', ')||'—')).join('<br>')+'</div><button class="btn sm gold" id="gH" style="margin-top:6px">Buka Holding</button>';on('#gH',()=>MENUS.holding());}};
(function tro35(){const f=id=>TROPHIES.find(x=>x.id===id);const a=f('t-firm2');if(a)a.c=()=>entList().some(e=>e.partners.length>=2);const b=f('t-rich');if(b){b.d='Kekayaan grup (rekening pribadi + kas badan usaha) Rp10 miliar.';b.c=()=>grpWealth()>=1e10;}
  const c=f('h-sultan');if(c){c.d='Kekayaan grup Rp1 triliun.';c.c=()=>grpWealth()>=1e12;}const d=f('p-global');if(d)d.c=()=>S.track==='own'&&maxOffice()>=6;
  const N=[{id:'g-holding',t:'silver',n:'Pengusaha Jasa',d:'Dirikan dua badan usaha berbeda.',c:()=>entList().length>=2},
   {id:'g-five',t:'platinum',n:'Holding Lengkap',d:'Miliki KKP, KJA, KAP, KJPP, dan PPJK sekaligus.',c:()=>entList().length>=5},
   {id:'g-branch',t:'gold',n:'Lintas Benua',d:'Buka cabang di tiga negara.',c:()=>entList().reduce((a,e)=>a+e.branches.length,0)>=3},
   {id:'g-org',t:'gold',n:'Organisasi Matang',d:'Satu badan usaha dengan 7 jenjang SDM terisi.',c:()=>entList().some(e=>new Set(e.staff.map(s=>staffPos(e,s))).size>=7)}];
  N.forEach(x=>{if(!f(x.id))TROPHIES.push(x);});})();
