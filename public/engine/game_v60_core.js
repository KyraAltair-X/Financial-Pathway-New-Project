/* ===================== Ledger & Legacy v6.0 — inti: migrasi, Kitab Aturan (PDF, baca pasal, latihan), cheat "semua maksimal", aset usaha C–SS, tata letak ===================== */
/* ---------- 0. registri & migrasi ---------- */
const LIB_SDSN_OLD=['sdsn-uu-kup','sdsn-uu-pph','sdsn-uu-ppn'];let LIBF=null;
const _br60=buildRegistry;buildRegistry=function(){_br60.apply(this,arguments);try{LIB_SDSN_OLD.forEach(k=>LIB.delete(k));}catch(e){}LIBF=null;};
function v60Fields(o){o.flags=o.flags||{};if(!o.flags.v60){o.flags.v60=1;o.flags.v60from=o.flags.v50?'5.0':(o.flags.v40?'4.0':'lama');}
  o.lit60=o.lit60||{};const L=o.lit60;['gug','bp','sd','apaU','apaB','apaM','mapB','mapM'].forEach(k=>{if(L[k]==null)L[k]=0;});o.lib60=o.lib60||{drill:{},day:-1,n:0};o.prep=o.prep||{};return o;}
(function hook60(){const f=v34Fields;v34Fields=function(o){const r=f(o)||o;v60Fields(r);return r;};})();

/* ---------- 1. KITAB ATURAN: daftar → lembar aturan → Tampilkan PDF / Baca pasal / Latihan ---------- */
const UU60=(()=>{try{return JSON.parse(document.getElementById('uu-teks60').textContent);}catch(e){return null;}})();
const FK_N={def:'definisi',def2:'definisi',num:'angka kunci',ref:'letak pasal',list:'butir daftar'};const FK_X='fakta kurasi';
function libKeys(x){if(x.reg==='UU-SDSN')return ['UU KUP','UU PPh','UU PPN'];return [x.n.replace(/\s*\(.*\)/,'').replace(/^SDSN\s*/,'').trim()];}
/* v6.0 rev: kenali semua penulisan nomor aturan (PMK 253/2008 = PMK 253/PMK.03/2008 = PMK Nomor 253 Tahun 2008) */
function libRx(x){if(libRx.c&&libRx.c.has(x.id))return libRx.c.get(x.id);libRx.c=libRx.c||new Map();let rx=null;const n=x.n.replace(/\s*\(.*\)/,'').trim();
  let m=n.match(/^(PMK|KMK|PP)\s+(\d+)(?:\/[A-Z]+\.?\d*)?\/(\d{4})$/);
  if(m){const t=m[1],N=m[2],Y=m[3];rx=new RegExp('\\b'+t+'\\s+(?:Nomor\\s+)?'+N+'(?:\\/'+t+'\\.?\\d*)?\\/'+Y+'(?!\\d)|\\b'+t+'\\s+(?:Nomor\\s+)?'+N+'\\s+Tahun\\s+'+Y+'(?!\\d)');}
  libRx.c.set(x.id,rx);return rx;}
function libFactsOf(x){if(!LIBF)LIBF=new Map();if(LIBF.has(x.id))return LIBF.get(x.id);const ks=libKeys(x);const L=[];
  const rx=libRx(x);for(const f of FACTS.values()){if(f.lib===x.reg||(f.src&&((rx&&rx.test(f.src))||ks.some(k=>{const i=f.src.indexOf(k);if(i<0)return false;const nx=f.src.charAt(i+k.length);return !/[0-9]/.test(nx);}))))L.push(f);}LIBF.set(x.id,L);return L;}
libFacts=function(x){return libFactsOf(x).length;};
function libTotalFacts(){let n=0;for(const f of FACTS.values())if(f.src&&/(UU |PP |PMK |PER-|KMK )/.test(f.src))n++;return n;}
libHTML=function(){const L=libList();const st={berlaku:'#4ade80',diubah:'#f6c445',dicabut:'#ff6b6b'};
  return '<div class="box" id="lib40"><h3><span>📚 Kitab Aturan</span><span class="mut">'+LIB.size+' peraturan · '+libTotalFacts().toLocaleString('id-ID')+' fakta</span></h3>'+
    '<div class="mut" style="margin-bottom:6px">Ketuk sebuah aturan untuk membuka lembar aturan: <b>📄 Tampilkan PDF</b>, <b>🧠 Latihan soal</b> dari aturan itu, dan status berlakunya.</div>'+
    '<div class="row wrap" style="margin-bottom:6px">'+[['all','Semua'],['UU','UU (SDSN)'],['PP','PP'],['PMK','PMK'],['lain','PER & KMK']].map(t=>{const n=t[0]==='all'?LIB.size:[...LIB.values()].filter(x=>t[0]==='lain'?['PER','KMK'].includes(x.cat):x.cat===t[0]).length;return '<span class="pill '+(LIB_TAB===t[0]?'on':'')+'" data-lt="'+t[0]+'">'+t[1]+' <b>'+n+'</b></span>';}).join('')+'</div>'+
    '<input id="libq" placeholder="Cari nomor atau judul…" value="'+esc(LIB_Q)+'" style="width:100%;margin-bottom:6px;background:#0a1433;color:var(--ink);border:1px solid #3a56b8;border-radius:8px;padding:6px">'+
    '<div class="mut lcnt6">Menampilkan <b>'+L.length+'</b> dari '+LIB.size+' aturan'+(LIB_Q||LIB_TAB!=='all'?' (difilter)':'')+' — gulir ke bawah untuk melihat semuanya.</div>'+
    '<div class="lib40 lib60">'+(L.map(x=>{const s=libStatus(x);const nf=libFacts(x);return '<button class="libi" data-lib="'+esc(x.id)+'"><span class="lc">'+esc(x.cat)+'</span><b>'+esc(x.n)+'</b> <span class="ls" style="--lc:'+(st[s]||'#9fb0dd')+'">'+esc(s)+'</span><br><span class="mut">'+esc(x.title)+'</span><span class="lb6"><i>📄 PDF</i>'+(x.reg==='UU-SDSN'?'<i>📖 Pasal</i>':'')+(nf?'<i>🧠 '+nf+' fakta</i>':'')+'</span></button>';}).join('')||'<p class="mut">Tidak ada yang cocok.</p>')+'</div></div>';};
libBind=function(){on('[data-lt]',e=>{LIB_TAB=e.dataset.lt;libRefresh();});on('[data-lib]',e=>libSheet(e.dataset.lib));const q=$('#libq');if(q)q.oninput=()=>{LIB_Q=q.value;clearTimeout(libBind._t);libBind._t=setTimeout(()=>{libRefresh();const nq=$('#libq');if(nq){nq.focus();nq.setSelectionRange(nq.value.length,nq.value.length);}},250);};};
function libSheet(id){const x=LIB.get(id);if(!x)return;const s=libStatus(x);const r=REGS.get(x.reg);const fs=libFactsOf(x);const by={};fs.forEach(f=>{const k=FK_N[f.fk]||FK_X;by[k]=(by[k]||0)+1;});
  const st={berlaku:'#4ade80',diubah:'#f6c445',dicabut:'#ff6b6b'};const known=fs.filter(f=>S.clues[f.id]).length;
  const m=modal('<h3>📜 '+esc(x.n)+'</h3><div class="mut">'+esc(x.title)+'</div><div style="margin:6px 0"><span class="ls" style="--lc:'+(st[s]||'#9fb0dd')+'">'+esc(s)+'</span>'+(r&&r.notes?' <span class="mut">'+esc(r.notes)+'</span>':'')+'</div>'+(x.note?'<div class="mut">ℹ️ '+esc(x.note)+'</div>':'')+
    '<div class="ls6">'+(fs.length?Object.entries(by).map(([k,v])=>'<span>'+v+' '+esc(k)+'</span>').join('')+'<span>📌 '+known+'/'+fs.length+' sudah jadi clue</span>':'<span>Belum ada fakta dari aturan ini</span>')+'</div>'+
    '<div class="col6"><button class="btn gold" data-x6="pdf">📄 Tampilkan PDF</button>'+(x.reg==='UU-SDSN'&&UU60?'<button class="btn" data-x6="read">📖 Baca pasal (teks UU)</button>':'')+(fs.length>=3?'<button class="btn green" data-x6="drill">🧠 Latihan 5 soal dari aturan ini</button>':'')+
    (x.ext?'<a class="btn ghost" href="'+esc(x.ext)+'" target="_blank" rel="noopener">↗ Unduh dari sumber resmi</a>':'')+'<button class="btn ghost" data-x6="x">Tutup</button></div>');
  on('[data-x6]',el=>{const k=el.dataset.x6;closeModal();if(k==='pdf')libOpen(id);if(k==='read')uuReader(0,null);if(k==='drill')libDrill(id);},m);}
function libDrill(id){const x=LIB.get(id);if(!x)return;const fs=libFactsOf(x);if(fs.length<3)return toast('Fakta aturan ini belum cukup');
  const fresh=shuffle(fs.filter(f=>!S.clues[f.id]));const items=fresh.concat(shuffle(fs.filter(f=>S.clues[f.id]))).slice(0,5);const L6=S.lib60;if(L6.day!==S.day){L6.day=S.day;L6.n=0;}
  setMusic('study');v3Quiz({title:'Latihan · '+x.n,sub:'Soal dari teks '+x.n+' — tanpa penalti',items,penalty:false},(ok,n)=>{L6.n++;L6.drill[id]=(L6.drill[id]||0)+1;if(L6.n<=3)addXP(2*ok);save();
    toast('🧠 '+ok+'/'+n+' benar'+(L6.n<=3?' · XP +'+2*ok:''));MENUS.kodeks();setTimeout(()=>{const el=document.querySelector('[data-lib="'+id+'"]');if(el)el.scrollIntoView({block:'center'});},120);});}
/* SDSN: publikasi DDTC — tidak diunggah ke versi daring; baca teks pasal di dalam game, atau PDF dari perangkat/folder aturan */
const _libOpen60=libOpen;libOpen=function(id){const x=LIB.get(id);if(!x)return;if(x.reg!=='UU-SDSN'||LIB_BLOB[x.file])return _libOpen60(id);
  (async()=>{let has=false;try{has=!!(await PDFDB.get(x.file));}catch(e){}if(!has&&location.protocol!=='file:'){try{const r=await fetch(LIB_DIR+x.file,{method:'HEAD'});has=r.ok;}catch(e){}}
    if(has)return _libOpen60(id);sdsnSheet(x);})();};
function sdsnSheet(x){const off=location.protocol==='file:';const m=modal('<h3>📄 '+esc(x.n)+'</h3><div class="mut">Naskah SDSN adalah publikasi DDTC (hak cipta penerbit) sehingga berkas PDF-nya tidak ikut diunggah ke versi daring game. Isi undang-undangnya tetap bisa dibaca di sini.</div>'+
  '<div class="col6"><button class="btn gold" id="sr6">📖 Baca pasal UU KUP, PPh & PPN di dalam game</button><a class="btn" href="'+esc(x.ext||'https://news.ddtc.co.id/koleksi-buku-ddtc')+'" target="_blank" rel="noopener">↗ Unduh PDF resmi DDTC (gratis)</a>'+
  (off?'<a class="btn ghost" href="'+esc(LIB_DIR+x.file)+'" target="_blank" rel="noopener">📂 Buka dari folder aturan/</a>':'')+'<label class="btn ghost">📄 Pilih PDF SDSN milikmu (disimpan di perangkat)<input type="file" id="sp6" accept="application/pdf,.pdf" hidden></label><button class="btn ghost" id="sx6">Tutup</button></div>');
  on('#sr6',()=>{closeModal();uuReader(0,null);},m);on('#sx6',closeModal,m);const inp=$('#sp6');if(inp)inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;LIB_BLOB[x.file]=URL.createObjectURL(f);try{await PDFDB.put(x.file,f);}catch(e){}closeModal();toast('📚 SDSN tersimpan di perangkat');_libOpen60(x.id);};}
/* pembaca teks pasal (UU KUP/PPh/PPN) */
let UUR={law:0,q:''};
function uuReader(law,q){if(!UU60)return toast('Teks pasal tidak tersedia');UUR.law=law==null?UUR.law:law;if(q!=null)UUR.q=q;const Ld=UU60.laws[UUR.law];const qq=UUR.q.trim().toLowerCase();
  let ps=Ld.ps;if(qq){const mp=qq.match(/^(?:pasal\s*)?(\d+[a-z]?)$/i);ps=mp?ps.filter(p=>p.p.toLowerCase()===mp[1].toLowerCase()):ps.filter(p=>p.a.some(a=>a[1].toLowerCase().includes(qq)));}
  const body=ps.slice(0,qq?40:400).map(p=>'<div class="uu6" id="uu6-'+esc(p.p)+'"><b>Pasal '+esc(p.p)+'</b>'+(p.w?'<div class="uuw">⚠️ '+esc(p.w)+'</div>':'')+p.a.map(a=>'<p>'+(a[0]?'<span class="ay">('+esc(a[0])+')</span> ':'')+esc(a[1]).replace(/\n/g,'<br>')+'</p>').join('')+'</div>').join('')||'<p class="mut">Tidak ditemukan.</p>';
  P('<div class="box"><h3><span>📖 '+esc(Ld.k)+'</span><span class="mut">'+Ld.ps.length+' pasal</span></h3><div class="mut">'+esc(Ld.t)+'</div><div class="row wrap" style="margin:6px 0">'+UU60.laws.map((l,i)=>'<span class="pill '+(i===UUR.law?'on':'')+'" data-uul="'+i+'">'+esc(l.k)+'</span>').join('')+'</div>'+
    '<input id="uuq" placeholder="Nomor pasal (mis. 23) atau kata kunci…" value="'+esc(UUR.q)+'" style="width:100%;background:#0a1433;color:var(--ink);border:1px solid #3a56b8;border-radius:8px;padding:6px"><div class="mut" style="font-size:11px;margin-top:4px">'+esc(UU60.src)+'</div></div>'+
    '<div class="box uubox6">'+body+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali ke Kodeks</button>');
  on('#bk',()=>MENUS.kodeks());on('[data-uul]',el=>uuReader(+el.dataset.uul,''));const qi=$('#uuq');if(qi){qi.oninput=()=>{clearTimeout(uuReader._t);uuReader._t=setTimeout(()=>{uuReader(null,qi.value);const n=$('#uuq');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length);}},300);};}}
/* kodeks: sembunyikan sisa ajakan "sambungkan berkas" kecuali sudah ada PDF tersimpan */
const _kod60=MENUS.kodeks;MENUS.kodeks=function(){const r=_kod60.apply(this,arguments);try{const b=$('#lib40');if(b){b.querySelectorAll('label.btn').forEach(l=>{if(/Pilih|Sambungkan/.test(l.textContent))l.remove();});const s5=b.querySelector('.st50');if(s5&&!PDFDB.names.size)s5.remove();}}catch(e){}return r;};

/* ---------- 2. CHEAT: semua terbuka = semua di kasta tertinggi ---------- */
function maxPeople60(){const capOf=(g,r)=>Math.round(SCAP[g]*(typeof RAR_STAT==='function'?RAR_STAT(r||0):1));
  for(const id in (S.sp||{})){const x=S.sp[id];x.grade='SS';x.lv=5;x.xp=0;delete x.pending;if(x.stats){const c=capOf('SS',charRar(id));for(const k in x.stats)x.stats[k]=Math.max(x.stats[k],c);}}
  for(const id in (S.icd||{})){const x=S.icd[id];x.grade='SS';x.lv=5;x.xp=0;const c=capOf('SS',charRar(id));for(const k in (x.stats||{}))x.stats[k]=Math.max(x.stats[k],c);}
  const lists=[(S._p&&S._p.staff)||[]].concat(entList().map(e=>e.staff||[]));
  lists.forEach(L=>L.forEach(st=>{st.grade='SS';st.lv=5;st.xp=0;const c=capOf('SS',st.sp?charRar(st.sp):0);for(const k in (st.stats||{}))st.stats[k]=Math.max(st.stats[k],c);st.salary=Math.round(SSAL.SS*1.4);}));}
function maxAssets60(){entList().forEach(e=>{const T=BIZ_T[e.t];e.assets=e.assets||{};ASSETS.concat(T&&T.asset?[T.asset]:[]).forEach(a=>{e.assets[a.id]=5;});e.office=Math.max(e.office||0,6);});}
function equipBest60(){const w=eqWeights();S.eq=S.eq||{};SLOTS.forEach(([sl])=>{const b=slotBest(sl,w);if(b)S.eq[sl]=b.it.u;});}
const _cheatDo60=cheatDo;cheatDo=function(k,quiet){_cheatDo60.apply(this,arguments);try{
  if(k==='item')equipBest60();if(k==='char'||k==='biz')maxPeople60();if(k==='biz')maxAssets60();
  if(k==='cert'){['frm1','frm2','cfp','dipifr','apcit','apctp1','apctp2','aat','aca','cia'].forEach(c=>{if(CERT_NAME[c])S.certs[c]=true;});}
}catch(e){console.warn('cheat60 '+k,e);}};

/* ---------- 3. ASET USAHA: grade C → SS ---------- */
const AG60=['—','C','B','A','S','SS'];
holdAset=function(e){const T=BIZ_T[e.t];const list=ASSETS.concat([Object.assign({ic:'⭐'},T.asset)]);const maxL=Math.min(5,e.office+2);
  const dtx=d=>String(d||'').replace(/per 2 level/g,'per 2 tingkat grade').replace(/per level/g,'per tingkat grade');
  return '<div class="box"><h3>🛠️ Aset usaha <span class="mut">grade maks. '+AG60[maxL]+' (naik bersama kantor)</span></h3><div class="mut" style="margin-bottom:4px">Setiap aset dibeli mulai <b>grade C</b>, lalu ditingkatkan bertahap sampai <b>SS</b>. Efek berlaku per tingkat grade.</div>'+
    list.map(a=>{const lv=aLv(e,a.id);const c=assetCost(e,lv);return '<div class="item"><div class="row sp"><b>'+a.ic+' '+esc(a.n)+' '+(lv?gBadge(AG60[lv]):'<span class="mut">belum dimiliki</span>')+'</b>'+
      (lv>=5?'<span class="mut">grade tertinggi</span>':lv>=maxL?'<span class="mut">naikkan kantor dulu</span>':'<button class="btn sm" data-as="'+a.id+'" '+(e.money>=c?'':'disabled')+'>'+(lv?'Naik ke '+AG60[lv+1]:'Beli · grade C')+' '+fmtRp(c)+'</button>')+'</div><div class="mut">'+esc(dtx(a.d))+' · perawatan '+fmtRp(3e6*(1+e.office))+'/tingkat/bln</div></div>';}).join('')+'</div>';};
const _hold60=MENUS.holding;MENUS.holding=function(id,tab){const r=_hold60.apply(this,arguments);try{const e=id&&S.biz&&S.biz.ents?Object.values(S.biz.ents).find(x=>x.id===id):null;
  document.querySelectorAll('[data-as]').forEach(el=>{el.onclick=ev=>{ev.stopPropagation();const en=e||entCur();if(!en)return;const aid=el.dataset.as;const lv=aLv(en,aid);const c=assetCost(en,lv);if(en.money<c)return;en.money-=c;en.assets[aid]=lv+1;log(en.name+': aset '+aid+' grade '+AG60[lv+1]);save();floater('Grade '+AG60[lv+1]+'!','#ffe27a');MENUS.holding(en.id,'aset');};});}catch(err){}return r;};

/* ---------- 4. tata letak: kotak kredibilitas & fokus tidak terpotong; lembar aturan ---------- */
(function css60(){const st=document.createElement('style');st.textContent=
 '.bt-pt{flex-wrap:wrap;row-gap:6px}.bt-pt .stats{flex:1 1 150px;min-width:150px;max-width:100%;box-sizing:border-box;overflow:visible}.bt-pt .stats .row{gap:6px;flex-wrap:nowrap;white-space:nowrap}.bt-pt .stats .row span{overflow:hidden;text-overflow:ellipsis}'+
 'body.ts1 .bt-pt .stats,body.ts2 .bt-pt .stats{flex-basis:100%}'+
 '.libi .lb6{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}.libi .lb6 i{font-style:normal;font-size:10.5px;padding:1px 7px;border-radius:9px;background:#13245a;border:1px solid #3a56b8;color:#cfe0ff}'+
 '.lib40.lib60{max-height:none!important;overflow:visible!important}.ls{display:inline-block;font-size:11px;font-weight:800;color:var(--lc);border:1px solid var(--lc);border-radius:8px;padding:1px 7px;margin-right:4px;text-transform:uppercase;letter-spacing:.3px}.lcnt6{margin:0 0 6px;font-size:12px}#lib40 .pill b{opacity:.75;font-weight:800;margin-left:2px}'+
 '.st6{display:inline-block;font-size:11px;font-weight:800;padding:1px 8px;border-radius:9px;border:1.5px solid var(--lc);color:var(--lc);margin-right:4px}.ls6{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}.ls6 span{font-size:11px;padding:2px 8px;border-radius:9px;background:#0f1d4a;border:1px solid #2f4699;color:#dbe6ff}'+
 '.col6{display:flex;flex-direction:column;gap:6px;margin-top:8px}.col6 .btn{width:100%;text-align:center;box-sizing:border-box}'+
 '.uubox6{max-height:62vh;overflow:auto;-webkit-overflow-scrolling:touch}.uu6{padding:6px 2px;border-bottom:1px solid #22336f}.uu6 b{color:#ffd765}.uu6 p{margin:4px 0;font-size:13px;line-height:1.5}.uu6 .ay{color:#9fc1ff;font-weight:800}.uuw{font-size:11.5px;color:#ffcf6b;margin:3px 0}';
 document.head.appendChild(st);})();
/* pdf.js: utamakan salinan yang ikut dikemas (lib/), baru CDN — PDF aturan dibuka langsung tanpa unggah */
const _pdfjsLoad60=pdfjsLoad;let PDFJS_LOCAL=null;pdfjsLoad=function(){if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);if(location.protocol==='file:')return _pdfjsLoad60();
  if(!PDFJS_LOCAL)PDFJS_LOCAL=(async()=>{const base=new URL('lib/',location.href).href;const L=await import(base+'pdf.min.mjs');try{L.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';}catch(e){}const W=Object.assign({},L,{getDocument:o=>L.getDocument(Object.assign({wasmUrl:base+'wasm/',standardFontDataUrl:base+'standard_fonts/',useSystemFonts:true},o))});window.pdfjsLib=W;return W;})().catch(e=>{PDFJS_LOCAL=null;return _pdfjsLoad60();});
  return PDFJS_LOCAL;};
