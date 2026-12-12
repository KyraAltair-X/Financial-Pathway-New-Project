/* ===================== v6.0.3 — OECD & UN di Kodeks, mesin soal dinamis, ITR awards & reputasi, toko buku penerbit nyata ===================== */

/* ---------- 0. migrasi save ---------- */
function v603Fields(o){o.flags=o.flags||{};if(!o.flags.v603)o.flags.v603=1;
  o.itr=o.itr||{fr:0,ir:0,aw:[],sl:0,tiers:{},rec:[],hist:[],last:null};const I=o.itr;['fr','ir','sl'].forEach(k=>{if(I[k]==null)I[k]=0;});I.aw=I.aw||[];I.tiers=I.tiers||{};I.rec=I.rec||[];I.hist=I.hist||[];return o;}
(function hook603(){const f=v34Fields;v34Fields=function(o){const r=f(o)||o;v603Fields(r);return r;};})();

/* ---------- 1. Kitab Aturan: kategori OECD & UN, PDF milikmu untuk dokumen UN, sitasi ---------- */
const LIB_ORD603={UU:0,PP:1,PMK:2,PER:3,KMK:4,SE:5,PERMA:6,INTL:7,LAIN:8};
const ST603={berlaku:'#4ade80',diubah:'#f6c445',dicabut:'#ff6b6b',draf:'#a78bfa'};
libList=function(){let L=[...LIB.values()];if(LIB_TAB!=='all')L=L.filter(x=>LIB_TAB==='lain'?['PER','KMK'].includes(x.cat):x.cat===LIB_TAB);if(LIB_Q){const q=LIB_Q.toLowerCase();L=L.filter(x=>(x.n+' '+x.title).toLowerCase().includes(q));}
  return L.sort((a,b)=>((LIB_ORD603[a.cat]!=null?LIB_ORD603[a.cat]:9)-(LIB_ORD603[b.cat]!=null?LIB_ORD603[b.cat]:9))||((b.year||0)-(a.year||0))||a.n.localeCompare(b.n,'id',{numeric:true}));};
libTotalFacts=function(){let n=0;for(const f of FACTS.values())if(f.lib||(f.src&&/(UU |PP |PMK |PER-|KMK |OECD|UN )/.test(f.src)))n++;return n;};
libHTML=function(){const L=libList();
  return '<div class="box" id="lib40"><h3><span>📚 Kitab Aturan</span><span class="mut">'+LIB.size+' dokumen · '+libTotalFacts().toLocaleString('id-ID')+' fakta</span></h3>'+
    '<div class="mut" style="margin-bottom:6px">Ketuk sebuah aturan untuk membuka lembar aturan: <b>📄 Tampilkan PDF</b>, <b>🧠 Latihan soal</b> dari aturan itu, dan status berlakunya. Tab <b>OECD &amp; UN</b> memuat Model Tax Convention dan Transfer Pricing Guidelines.</div>'+
    '<div class="row wrap" style="margin-bottom:6px">'+[['all','Semua'],['UU','UU (SDSN)'],['PP','PP'],['PMK','PMK'],['lain','PER & KMK'],['INTL','OECD & UN']].map(t=>{const n=t[0]==='all'?LIB.size:[...LIB.values()].filter(x=>t[0]==='lain'?['PER','KMK'].includes(x.cat):x.cat===t[0]).length;return '<span class="pill '+(LIB_TAB===t[0]?'on':'')+'" data-lt="'+t[0]+'">'+t[1]+' <b>'+n+'</b></span>';}).join('')+'</div>'+
    '<input id="libq" placeholder="Cari nomor atau judul…" value="'+esc(LIB_Q)+'" style="width:100%;margin-bottom:6px;background:#0a1433;color:var(--ink);border:1px solid #3a56b8;border-radius:8px;padding:6px">'+
    '<div class="mut lcnt6">Menampilkan <b>'+L.length+'</b> dari '+LIB.size+' dokumen'+(LIB_Q||LIB_TAB!=='all'?' (difilter)':'')+' — gulir ke bawah untuk melihat semuanya.</div>'+
    '<div class="lib40 lib60">'+(L.map(x=>{const s=libStatus(x);const nf=libFacts(x);return '<button class="libi" data-lib="'+esc(x.id)+'"><span class="lc">'+esc(x.cat==='INTL'?'OECD/UN':x.cat)+'</span><b>'+esc(x.n)+'</b> <span class="ls" style="--lc:'+(ST603[s]||'#9fb0dd')+'">'+esc(s)+'</span><br><span class="mut">'+esc(x.title)+'</span><span class="lb6"><i>📄 '+(x.byo?'PDF milikmu':'PDF')+'</i>'+(x.reg==='UU-SDSN'?'<i>📖 Pasal</i>':'')+(nf?'<i>🧠 '+nf+' fakta</i>':'')+'</span></button>';}).join('')||'<p class="mut">Tidak ada yang cocok.</p>')+'</div></div>';};
const _libSheet603=libSheet;libSheet=function(id){_libSheet603(id);const x=LIB.get(id);if(!x)return;const mb=$('#mbody');if(!mb)return;const s=libStatus(x);const ls=mb.querySelector('.ls');if(ls&&ST603[s])ls.style.setProperty('--lc',ST603[s]);
  if(x.cite||x.lic||x.byo){const d=document.createElement('div');d.className='cite603';d.innerHTML=(x.cite?'<div><b>Sitasi:</b> '+esc(x.cite)+'</div>':'')+(x.lic?'<div><b>Lisensi:</b> '+esc(x.lic)+'</div>':'')+(x.byo?'<div>📄 PDF tidak dikemas; unduh gratis dari sumber resmi lalu pilih berkasnya sekali.</div>':'')+(x.cat==='INTL'&&!x.byo?'<div class="mut">Soal dari dokumen ini adalah adaptasi untuk latihan; pandangan di dalamnya bukan pandangan resmi OECD atau negara anggotanya.</div>':'');const c=mb.querySelector('.col6');if(c)c.parentNode.insertBefore(d,c);else mb.appendChild(d);}};
const _libOpen603=libOpen;libOpen=function(id){const x=LIB.get(id);if(!x||!x.byo||LIB_BLOB[x.file])return _libOpen603(id);
  (async()=>{let has=false;try{has=!!(await PDFDB.get(x.file));}catch(e){}if(!has&&location.protocol!=='file:'){try{const r=await fetch(LIB_DIR+x.file,{method:'HEAD'});has=r.ok;}catch(e){}}
    if(has)return _libOpen603(id);byoSheet603(x);})();};
function byoSheet603(x){const off=location.protocol==='file:';const m=modal('<h3>📄 '+esc(x.n)+'</h3><div class="mut">'+esc(x.title)+'</div><div class="mut" style="margin:6px 0">PDF ini tidak dikemas di dalam game karena hak ciptanya milik penerbit ('+esc(x.lic||'hak cipta penerbit')+'). Unduh gratis dari situs resminya, lalu pilih berkasnya sekali — game menyimpannya di perangkatmu.</div>'+
  '<div class="col6"><a class="btn gold" href="'+esc(x.ext||'#')+'" target="_blank" rel="noopener">↗ Unduh gratis dari situs resmi</a>'+(off?'<a class="btn ghost" href="'+esc(LIB_DIR+x.file)+'" target="_blank" rel="noopener">📂 Buka dari folder aturan/</a>':'')+
  '<label class="btn">📄 Pilih PDF milikmu (disimpan di perangkat)<input type="file" id="bp603" accept="application/pdf,.pdf" hidden></label><button class="btn ghost" id="bx603">Tutup</button></div>'+
  '<div class="mut" style="font-size:11px;margin-top:6px">Tip offline: taruh berkas bernama <b>'+esc(x.file)+'</b> di folder aturan/ di samping file game.</div>');
  on('#bx603',closeModal,m);const inp=$('#bp603');if(inp)inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;LIB_BLOB[x.file]=URL.createObjectURL(f);try{await PDFDB.put(x.file,f);}catch(e){}closeModal();toast('📚 '+x.n+' tersimpan di perangkat');_libOpen603(x.id);};}

/* ---------- 2. Mesin soal dinamis ----------
   Setiap kali sebuah fakta tampil, game memilih bentuk soal dan menyusun ulang opsinya:
   asli · acak (pengecoh diambil ulang dari fakta sejenis / angka dibangkitkan) · kecuali (3 pernyataan benar + 1 dimutasi)
   · pasangan (istilah–pengertian) · isi (isi pasal dari letaknya) · dasar (dasar hukum dari isinya) + pembingkaian skenario acak. */
const DYN603={on:true,n:0,forms:{}};let DX603=null;
const dR=()=>Math.random();const dPick=a=>a[Math.floor(dR()*a.length)];
const dShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(dR()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const dNorm=s=>String(s==null?'':s).toLowerCase().replace(/[…\s.,;:«»"“”'’()\-–]+/g,' ').trim();
const dClip=(s,n)=>{s=String(s).replace(/\s+/g,' ').trim();return s.length<=n?s:s.slice(0,n-1).replace(/\s+\S*$/,'')+'…';};
const NW603=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
function terbilang603(n){n=Math.floor(n);if(n<12)return NW603[n];if(n<20)return terbilang603(n-10)+' belas';if(n<100)return terbilang603(Math.floor(n/10))+' puluh'+(n%10?' '+terbilang603(n%10):'');if(n<200)return 'seratus'+(n>100?' '+terbilang603(n-100):'');if(n<1000)return terbilang603(Math.floor(n/100))+' ratus'+(n%100?' '+terbilang603(n%100):'');
  if(n<2000)return 'seribu'+(n>1000?' '+terbilang603(n-1000):'');if(n<1e6)return terbilang603(Math.floor(n/1000))+' ribu'+(n%1000?' '+terbilang603(n%1000):'');if(n<1e9)return terbilang603(Math.floor(n/1e6))+' juta'+(n%1e6?' '+terbilang603(n%1e6):'');if(n<1e12)return terbilang603(Math.floor(n/1e9))+' miliar'+(n%1e9?' '+terbilang603(n%1e9):'');return terbilang603(Math.floor(n/1e12))+' triliun'+(n%1e12?' '+terbilang603(n%1e12):'');}
const EN_W603={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,eighteen:18,'twenty-four':24};const EN_N603={};for(const k in EN_W603)EN_N603[EN_W603[k]]=k;
function dNumParse(s){s=String(s||'').trim();
  const e=s.match(/^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|eighteen|twenty-four)\s+(days?|months?|years?|per cent)(.*)$/i);
  if(e){const u=/day/i.test(e[2])?'hari':/month/i.test(e[2])?'bulan':/year/i.test(e[2])?'tahun':'pct';return{v:EN_W603[e[1].toLowerCase()],unit:u,needInt:true,fmt:x=>EN_N603[x]?EN_N603[x]+' '+e[2]+e[3]:null};}
  const m=s.match(/^(Rp\s?)?(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?\s*(%|persen|per cent)?(\s*\(([^)]*)\))?(.*)$/i);if(!m)return null;
  const rp=m[1]||'',dec=m[3]||'',pct=m[4]||'',par=m[6],rest=m[7]||'';let v=+m[2].replace(/\./g,'');if(dec&&!rp)v=+(m[2].replace(/\./g,'')+'.'+dec.slice(1));if(!(v>0))return null;
  const unit=pct?'pct':rp?'rp':/^\s*(hari|days?)/i.test(rest)?'hari':/^\s*(bulan|months?)/i.test(rest)?'bulan':/^\s*(tahun|years?)/i.test(rest)?'tahun':'n';
  const ps=par!=null?((par.match(/\s(rupiah|persen|hari|bulan|tahun)$/)||[''])[0]):'';
  return{v,unit,needInt:par!=null||unit==='rp',fmt:x=>{const isInt=Math.abs(x-Math.round(x))<1e-9;if(par!=null&&!isInt)return null;let num=rp?Math.round(x).toLocaleString('id-ID')+dec:(isInt?String(Math.round(x)):String(+x.toFixed(2)).replace('.',','));
    return rp+num+(pct?(pct==='%'?'%':' '+pct):'')+(par!=null?' ('+terbilang603(Math.round(x))+ps+')':'')+rest;}};}
function dNumCands(P){const v=P.v;const T={pct:[0.5,1,1.5,2,2.5,3,5,7.5,10,11,12,15,20,22,25,30,35,40,50,75,100],hari:[3,5,7,10,14,15,20,21,30,45,60,90,120,180,183,365],bulan:[1,2,3,4,6,9,12,18,24,36,48],tahun:[1,2,3,4,5,6,7,8,10,15,20,30]};
  let c=T[P.unit];if(P.unit==='rp')c=[0.1,0.2,0.25,0.5,2,2.5,4,5,10].map(k=>v*k).filter(x=>x>=1000);if(!c)c=[v-2,v-1,v+1,v+2,v*2,Math.round(v/2),v*3,v+5,v*10].filter(x=>x>0);if(P.needInt)c=c.filter(x=>Math.abs(x-Math.round(x))<1e-9);return [...new Set(c)].filter(x=>x!==v);}
function dNumOpts(a0,orig){const P=dNumParse(a0);if(!P)return null;const near=dNumCands(P).sort((a,b)=>Math.abs(Math.log(a/P.v))-Math.abs(Math.log(b/P.v))).slice(0,7);
  const gen=dShuf(near).map(P.fmt).filter(Boolean);const keep=(orig||[]).filter(x=>x&&dNorm(x)!==dNorm(a0));const out=[];if(keep.length&&dR()<.5)out.push(dPick(keep));
  for(const g of gen){if(out.length>=3)break;if(dNorm(g)!==dNorm(a0)&&!out.some(y=>dNorm(y)===dNorm(g)))out.push(g);}return out.length>=3?[a0].concat(out):null;}
function dynIndex(){if(DX603&&DX603.n===FACTS.size)return DX603;const g={},pairs={},srcs={};const add=(k,f)=>{(g[k]=g[k]||[]).push(f);};
  for(const f of FACTS.values()){if(!f||!f.o||!f.q)continue;const fk=f.fk||'-';add('L|'+(f.lib||'')+'|'+fk,f);add('T|'+f.topic+'|'+fk,f);
    if(fk==='def'||fk==='def2'){const m=f.q.match(/«([^»]{2,400})»/);if(m){const a=m[1],b=f.o[0];const t=a.length<=b.length?a:b,d=a.length<=b.length?b:a;if(t.length>90)continue;const key=f.lib||f.topic;(pairs[key]=pairs[key]||new Map());if(!pairs[key].has(dNorm(t)))pairs[key].set(dNorm(t),{t,d});}}
    if(f.src&&/(Pasal|Article|paragraf|ayat|Glossary|Chapter)/.test(f.src))(srcs[f.topic]=srcs[f.topic]||new Set()).add(f.src);}
  for(const k in srcs)srcs[k]=[...srcs[k]];DX603={n:FACTS.size,g,pairs,srcs};return DX603;}
function dSib(f,fk){const D=dynIndex();const a=(f.lib&&D.g['L|'+f.lib+'|'+fk])||[];return a.length>=6?a:a.concat(D.g['T|'+f.topic+'|'+fk]||[]);}
function dTerm603(f){const m=f.q.match(/«([^»]{2,400})»/);if(!m)return null;const a=m[1],b=f.o[0];return a.length<=b.length?a:b;}
function dLibName(f){if(f.lib){for(const x of LIB.values())if(x.reg===f.lib)return x.n;}return String(f.src||'aturan').split(/\s+(Pasal|Article|paragraf|ayat|angka|Chapter|Glossary)\b/)[0];}
function vAcak(f){const fk=f.fk;const a0=f.o[0],n0=dNorm(a0);
  if(fk==='num'){const o=dNumOpts(a0,f.o.slice(1));return o?{q:f.q,o,form:'acak'}:null;}
  if(fk==='list'){const m=String(f.f||'').match(/memuat daftar:\s*(.+)$/);if(!m)return null;const items=m[1].replace(/\.$/,'').split(/;\s*/).map(x=>x.trim()).filter(x=>x.length>1);if(items.length<3)return null;
    const wr=[...new Set(dSib(f,'list').filter(x=>x.id!==f.id).map(x=>x.o[0]))].filter(w=>!items.some(i=>dNorm(i)===dNorm(w)));const w=wr.length&&dR()<.7?dPick(wr):a0;if(items.some(i=>dNorm(i)===dNorm(w)))return null;return{q:f.q,o:[w].concat(dShuf(items).slice(0,3)),form:'acak'};}
  if(fk!=='def'&&fk!=='def2'&&fk!=='ref')return null;
  const shp=x=>/^(Pasal|Article|Chapter|Bab|paragraf)\b/i.test(String(x))?'loc':'txt';const sh0=shp(a0);
  const c=[...new Set(dSib(f,fk).filter(x=>x.id!==f.id).map(x=>x.o[0]))].filter(x=>{const n=dNorm(x);return n&&shp(x)===sh0&&n!==n0&&!n.startsWith(n0)&&!n0.startsWith(n);});if(c.length<3)return null;
  const pick=dShuf(c).slice(0,3);const keep=f.o.slice(1).filter(Boolean);if(keep.length&&dR()<.5)pick[0]=dPick(keep);if(new Set(pick.map(dNorm)).size<3)return null;return{q:f.q,o:[a0].concat(pick),form:'acak'};}
function dStmt(f){const s=String(f.f||'').replace(/\s+/g,' ').trim();return s.length>=30&&s.length<=230&&s.indexOf('____')<0?s:null;}
function dFalse(f){const fk=f.fk;
  if(fk==='num'){const s=String(f.f||'').replace(/\s+/g,' ').trim();if(s.length>230)return null;const i=s.indexOf(f.o[0]);if(i<0)return null;const opts=dNumOpts(f.o[0],f.o.slice(1));if(!opts)return null;const w=dPick(opts.slice(1));return s.slice(0,i)+w+s.slice(i+f.o[0].length);}
  if(fk==='def'||fk==='def2'){const P=dynIndex().pairs[f.lib||f.topic];const t=dTerm603(f);if(!P||!t)return null;const me=P.get(dNorm(t));if(!me)return null;const ot=dShuf([...P.values()].filter(x=>dNorm(x.d)!==dNorm(me.d)&&dNorm(x.t)!==dNorm(me.t)))[0];if(!ot)return null;return '«'+me.t+'»: '+dClip(ot.d,170);}
  return null;}
function vKecuali(f){const fs=dFalse(f);if(!fs)return null;let tr=[];
  if(f.fk==='num')tr=[...new Set(dShuf(dSib(f,'num').filter(x=>x.id!==f.id)).map(dStmt).filter(Boolean))].slice(0,3);
  else{const P=dynIndex().pairs[f.lib||f.topic];const t=dTerm603(f);if(!P)return null;tr=dShuf([...P.values()].filter(x=>dNorm(x.t)!==dNorm(t))).slice(0,3).map(x=>'«'+x.t+'»: '+dClip(x.d,170));}
  if(tr.length<3)return null;return{q:'Semua pernyataan berikut sesuai dengan '+dLibName(f)+', KECUALI…',o:[fs].concat(tr),form:'kecuali'};}
function vPasangan(f){if(f.fk!=='def'&&f.fk!=='def2')return null;const P=dynIndex().pairs[f.lib||f.topic];if(!P||P.size<4)return null;const t=dTerm603(f);const me=t&&P.get(dNorm(t));if(!me)return null;
  const o3=dShuf([...P.values()].filter(x=>dNorm(x.t)!==dNorm(me.t)&&dNorm(x.d)!==dNorm(me.d))).slice(0,3);if(o3.length<3||new Set(o3.map(x=>dNorm(x.d))).size<3)return null;const L=(a,b)=>'«'+a.t+'» — '+dClip(b.d,140);
  return{q:'Pasangan istilah dan pengertian yang BENAR menurut '+dLibName(f)+' adalah…',o:[L(me,me),L(me,o3[0]),L(o3[1],o3[2]),L(o3[2],me)],form:'pasangan'};}
const REFRX603=/«(.+)»\s*terdapat dalam\s*(.+?)…?$/;
function vIsi(f){if(f.fk!=='ref')return null;const m=f.q.match(REFRX603);if(!m)return null;const law=m[2].replace(/…$/,'').trim();
  const sn=[...new Set(dSib(f,'ref').filter(x=>x.id!==f.id&&dNorm(x.o[0])!==dNorm(f.o[0])).map(x=>{const k=x.q.match(REFRX603);return k&&k[2].replace(/…$/,'').trim()===law?dClip(k[1],170):null;}).filter(Boolean))].filter(x=>dNorm(x)!==dNorm(dClip(m[1],170)));if(sn.length<3)return null;
  return{q:law+' '+f.o[0]+' mengatur…',o:[dClip(m[1],170)].concat(dShuf(sn).slice(0,3)),form:'isi'};}
function vDasar(f){if(/^(OECD|UN)-/.test(f.lib||''))return null;if(!f.src||!/(Pasal|Article|paragraf|ayat|Chapter|Glossary)/.test(f.src))return null;let st=String(f.f||'').replace(/\s+/g,' ').trim();const ci=st.indexOf(':');if(ci>0&&ci<110)st=st.slice(ci+1).trim();
  const head=s=>s.replace(/\s+(Pasal|Article|paragraf|ayat|angka|Chapter|Glossary)\b.*$/i,'').replace(/,$/,'').trim();const H=head(f.src);if(st.length<30||st.length>240||st.indexOf(H)>=0||/\bPasal \d|Article \d/.test(st))return null;
  const clean=s=>s.length<=70&&!/[;(]/.test(s);if(!clean(f.src))return null;const pool=(dynIndex().srcs[f.topic]||[]).filter(s=>s!==f.src&&head(s)!==H&&clean(s));if(pool.length<3)return null;return{q:'Ketentuan berikut: «'+st+'» Dasar hukum/sumbernya adalah…',o:[f.src].concat(dShuf(pool).slice(0,3)),form:'dasar'};}
const PERS603=[['Klien','bertanya saat konsultasi'],['Dosen penguji','bertanya di ujian lisan'],['Partner senior','mengetes pemahamanmu'],['Pemeriksa pajak','meminta dasar argumenmu'],['Rekan satu tim','minta pendapatmu'],['Peserta seminar','bertanya kepadamu'],['Mentor','memberi kuis singkat'],['Juri lomba debat pajak','bertanya']];
const NM603=['Rina','Dimas','Sari','Bayu','Putri','Hendra','Ayu','Fajar','Wulan','Galih','Nadia','Raka','Citra','Yoga','Laras','Teddy','Mega','Arif','Sekar','Bima','Kirana','Damar','Intan','Reza'];
const SECT603=['pabrik tekstil','startup fintech','distributor farmasi','perusahaan tambang','jaringan kafe','eksportir kopi','grup properti','perusahaan logistik','anak usaha multinasional','pengembang game','rumah sakit swasta','produsen baterai'];
function dyWrap603(v){if(dR()<.45)return v;const p=dPick(PERS603);const who=p[0]==='Klien'?'Klien '+dPick(['Bu','Pak','Mbak','Mas','Koh','Cik'])+' '+dPick(NM603)+' dari '+dPick(SECT603):p[0]+' '+dPick(NM603);v.sc=who+' '+p[1]+':';return v;}
function dynFact(f){if(!DYN603.on||!f||!f.o||!f.q||(f.kind&&f.kind!=='fact')||f._dyn)return f;
  try{const fk=f.fk||'-';const W=[['asli',fk==='-'?3:1.2]];if(['def','def2','ref','num','list'].includes(fk))W.push(['acak',4]);if(fk==='num'||fk==='def'||fk==='def2')W.push(['kecuali',2]);if(fk==='def'||fk==='def2')W.push(['pasangan',2]);if(fk==='ref')W.push(['isi',2]);W.push(['dasar',fk==='-'?3:1]);
    while(W.length){const tot=W.reduce((a,b)=>a+b[1],0);let r=dR()*tot,form=W[0][0];for(const w of W){if((r-=w[1])<0){form=w[0];break;}}
      let v=null;if(form==='asli')v={q:f.q,o:f.o.slice(),form};else if(form==='acak')v=vAcak(f);else if(form==='kecuali')v=vKecuali(f);else if(form==='pasangan')v=vPasangan(f);else if(form==='isi')v=vIsi(f);else if(form==='dasar')v=vDasar(f);
      if(v&&v.o&&v.o.length>=3&&v.o.every(Boolean)&&new Set(v.o.map(dNorm)).size===v.o.length){v=dyWrap603(v);DYN603.n++;DYN603.forms[v.form]=(DYN603.forms[v.form]||0)+1;return Object.assign({},f,{q:v.q,o:v.o,sc:v.sc||f.sc,dyn:v.form,_dyn:1});}
      W.splice(W.findIndex(x=>x[0]===form),1);}}catch(e){}return f;}
const _factQ603=factQ;factQ=function(f){return _factQ603(dynFact(f));};
const _v3Quiz603=v3Quiz;v3Quiz=function(cfg,done){if(cfg&&cfg.items)cfg=Object.assign({},cfg,{items:cfg.items.map(x=>x&&(!x.kind||x.kind==='fact')?dynFact(x):x)});return _v3Quiz603(cfg,done);};
/* kasus tetap v1–v3: klien diacak agar tidak identik antarpemain */
const CL603=['Sinar','Karya','Mitra','Nusa','Prima','Cahaya','Bumi','Mega','Abadi','Jaya','Sentosa','Makmur','Teknik','Global','Persada','Samudra','Artha','Lestari','Bahari','Gemilang'];
function d603Client(cl){const nm=String(cl.name||'');const w=nm.split(/\s+/);if(/^(PT|CV|Yayasan|Koperasi|UD|Firma)$/i.test(w[0]))return w[0]+' '+dPick(CL603)+' '+dPick(CL603.filter(x=>x!==w[1]));
  if(cl.kind==='Badan')return 'PT '+dPick(CL603)+' '+dPick(CL603);const hon=/^(Bu|Pak|Ibu|Bapak|Tuan|Nyonya|Mbak|Mas|Koh|Cik|dr\.|Kak)$/i.test(w[0])?w[0]+' ':'';return hon+dPick(NM603);}
const _caseQ603=caseQ;caseQ=function(c){if(!DYN603.on||!c||c.tplId||!c.client||!c.client.name)return _caseQ603(c);const nm=c.client.name,nn=d603Client(c.client);if(!nn||nn===nm)return _caseQ603(c);const rp=s=>typeof s==='string'?s.split(nm).join(nn):s;
  return _caseQ603(Object.assign({},c,{scenario:rp(c.scenario),question:rp(c.question),explanation:rp(c.explanation),client:Object.assign({},c.client,{name:nn}),options:(c.options||[]).map(o=>Object.assign({},o,{text:rp(o.text),feedback:rp(o.feedback)}))}));};

/* ---------- 3. ITR (International Tax Review): penghargaan, peringkat World Tax, reputasi individu & firma ---------- */
const ITR_CAT=[
  {id:'id-tax',g:'Jurisdiction Awards · Indonesia',n:'Indonesia Tax Firm of the Year',who:'firm',k:'tax',sl:70},
  {id:'id-tp',g:'Jurisdiction Awards · Indonesia',n:'Indonesia Transfer Pricing Firm of the Year',who:'firm',k:'tp',sl:70},
  {id:'id-dsp',g:'Jurisdiction Awards · Indonesia',n:'Indonesia Tax Disputes Firm of the Year',who:'firm',k:'dsp',sl:70},
  {id:'ap-tax',g:'Regional Awards · Asia-Pasifik',n:'Asia-Pacific Tax Firm of the Year',who:'firm',k:'tax',sl:150,reg:1},
  {id:'ap-tp',g:'Regional Awards · Asia-Pasifik',n:'Asia-Pacific Transfer Pricing Firm of the Year',who:'firm',k:'tp',sl:150,reg:1},
  {id:'ap-inno',g:'Regional Awards · Asia-Pasifik',n:'Asia-Pacific Tax Innovator of the Year',who:'firm',k:'inno',sl:110,reg:1},
  {id:'ap-pb',g:'Regional Awards · Asia-Pasifik',n:'Asia-Pacific Pro Bono Firm of the Year',who:'firm',k:'pb',sl:90,reg:1},
  {id:'in-tax',g:'Individual Awards · Asia-Pasifik',n:'Tax Practitioner of the Year',who:'me',k:'ind',sl:75},
  {id:'in-tp',g:'Individual Awards · Asia-Pasifik',n:'Transfer Pricing Practitioner of the Year',who:'me',k:'indtp',sl:65},
  {id:'in-dsp',g:'Individual Awards · Asia-Pasifik',n:'Tax Disputes Practitioner of the Year',who:'me',k:'inddsp',sl:65}];
const ITR_PA=[['gen','General corporate tax'],['tc','Tax controversy'],['tp','Transfer pricing']];
const ITR_RIV=['Arunika Tax Partners','Garuda Fiscal Advisory','Samudra & Rekan','Meridian Tax Indonesia','Kencana Transfer Pricing','Nusantara Tax Advisory','Lintas Pajak Consulting'];
function itrSnap(){const c=S.cnt||{};const ce=S.certs||{};return{rep:S.rep||0,inc:S.yrIncome||0,partners:(S.partners||[]).length,apa:c.apa||0,map:c.map||0,court:c.courtWin||0,win:c.win||0,dsp:c.dsp||0,proj:c.proj||0,tasks:(S.tot&&S.tot.tasks)||0,
  certs:Object.keys(ce).filter(k=>ce[k]).length,tpc:(ce.adit||ce.apctp1||ce.apctp2||ce.apcit||ce.llm)?1:0,art:(S.side&&S.side.articles)||0,books:(S.side&&S.side.books)||0,fol:(S.side&&S.side.followers)||0,grp:(S.biz&&S.biz.grp)||0};}
function itrOwnFirm(){return S.track==='own'||!!S.firm;}
function itrFirmName(){return S.firm&&S.firm.name?S.firm.name:S.track==='own'?(S.brand||S.name)+' & Partners':'Nusantara Tax Advisory';}
function itrScores(sn,last){last=last||{};const d=k=>Math.max(0,(sn[k]||0)-(last[k]||0));const I=S.itr;
  const base=sn.rep*0.4+sn.inc/1e8+sn.partners*4+sn.certs*0.8+I.fr*0.3+I.ir*0.1+d('tasks')*0.05;
  return{tax:base+d('proj')*3+d('win')*1.5,tp:base*0.6+(d('apa')+d('map'))*12+sn.tpc*15,dsp:base*0.6+d('court')*8+d('dsp')*3+d('win')*2,inno:base*0.5+sn.grp*0.5+d('art')*1+sn.books*4,pb:base*0.5+sn.fol/2000+d('art')*0.6,
    ind:sn.rep*0.4+sn.certs*4+I.ir*0.5+d('art')*0.6+sn.books*3+d('tasks')*0.04,indtp:(d('apa')+d('map'))*10+sn.tpc*20+sn.certs*2+I.ir*0.3,inddsp:d('court')*9+d('dsp')*2+sn.certs*2+I.ir*0.3};}
function itrTier(x){return x>=140?1:x>=95?2:x>=60?3:x>=35?4:0;}
function itrCeremony(sn,cb){v603Fields(S);const I=S.itr;const y=dp(S.day).year-1;const sc=itrScores(sn,I.last);const own=itrOwnFirm();const firmN=itrFirmName();const res=[];let frG=0,irG=0,repG=0;const hadJur=I.aw.some(a=>a.cat.startsWith('id-'));
  ITR_CAT.forEach(c=>{const s=sc[c.k]||0;if(c.who==='firm'&&!own&&c.reg)return;const slOK=s>=c.sl&&(!c.reg||I.fr>=40||hadJur);if(!slOK)return;
    const p=Math.max(.06,Math.min(.85,(s-c.sl)/(c.sl*.9)+.18));const won=dR()<p;const riv=dPick(ITR_RIV.filter(r=>r!==firmN));res.push({c,won,riv});
    if(c.who==='firm'){if(own){frG+=won?(c.reg?25:15):4;repG+=won?(c.reg?20:12):2;}else irG+=won?4:1;}else{irG+=won?20:5;repG+=won?6:1;}
    if(won)I.aw.push({y,cat:c.id,n:c.n,who:c.who==='firm'?(own?firmN:firmN+' (tim)'):S.name});});
  I.sl+=res.length;const tiers={};let trec=[];
  if(own){ITR_PA.forEach(([k,n])=>{const v=k==='gen'?sc.tax:k==='tc'?sc.dsp:sc.tp;const t=itrTier(v);tiers[k]=t;if(t)frG+=[0,10,6,3,1][t];});I.tiers=tiers;}
  const indBest=Math.max(sc.ind,sc.indtp,sc.inddsp);if(indBest>=90)trec.push('Highly Regarded practitioner (World Tax)');else if(indBest>=55)trec.push('Notable practitioner (World Tax)');
  if(sc.inddsp>=50)trec.push('Tax Controversy Leaders');if((S.km&&S.km.ppn||0)>=60&&sc.ind>=50)trec.push('Indirect Tax Leaders');if(((S.look&&S.look.g)||'m')==='f'&&sc.ind>=60)trec.push('Women in Tax Leaders');
  trec.forEach(r=>{irG+=r.startsWith('Highly')?8:r.startsWith('Notable')?4:6;});I.rec=trec.map(r=>({y,n:r})).concat(I.rec||[]).slice(0,40);
  I.fr+=frG;I.ir+=irG;S.rep+=repG+Math.round(irG/4);if(irG>=20&&S.stats)S.stats.NET=(S.stats.NET||0)+1;I.last=sn;I.hist.unshift({y,res:res.map(r=>({id:r.c.id,won:r.won})),tiers,trec,frG,irG});I.hist=I.hist.slice(0,20);save();
  if(!res.length&&!trec.length&&!Object.values(tiers).some(Boolean)){toast('🏛️ ITR tahun ke-'+y+': belum masuk shortlist — lihat kriterianya di Trofi → ITR');return cb();}
  sceneAward();setChars([{w:'me',ex:res.some(r=>r.won)?'smile':'neutral'}]);
  const grp={};res.forEach(r=>{(grp[r.c.g]=grp[r.c.g]||[]).push(r);});
  const html='<h3>🏛️ ITR Awards · Tahun ke-'+y+'</h3><div class="mut">Shortlist diumumkan pertengahan tahun; gala di London. Peringkat World Tax edisi berikutnya ikut diumumkan.</div>'+
    Object.keys(grp).map(g=>'<div class="msec"><b>'+esc(g)+'</b>'+grp[g].map(r=>'<div class="itr6 '+(r.won?'w':'')+'">'+(r.won?'🏆 ':'🎗️ ')+esc(r.c.n)+'<br><span class="mut">'+(r.won?'Pemenang: <b>'+esc(r.c.who==='firm'?firmN:S.name)+'</b>':'Shortlist · pemenang: '+esc(r.c.who==='firm'?r.riv:dPick(NM603)+' ('+r.riv+')'))+'</span></div>').join('')+'</div>').join('')+
    (own&&Object.values(tiers).some(Boolean)?'<div class="msec"><b>World Tax · '+esc(firmN)+'</b>'+ITR_PA.map(([k,n])=>'<div class="row sp"><span>'+n+'</span><b>'+(tiers[k]?'Tier '+tiers[k]:'—')+'</b></div>').join('')+'</div>':'')+
    (trec.length?'<div class="msec"><b>Pengakuan individu</b>'+trec.map(r=>'<div>⭐ '+esc(r)+'</div>').join('')+'</div>':'')+
    '<div class="mut" style="margin-top:6px">Reputasi firma +'+frG+' · reputasi individu +'+irG+' · reputasi umum +'+(repG+Math.round(irG/4))+'</div><button class="btn gold" id="itok" style="width:100%;margin-top:8px">Lanjut</button>';
  modal(html);on('#itok',()=>{closeModal();checkAch();cb();});}
const _yearEnd603=yearEnd;yearEnd=function(cb){const sn=itrSnap();_yearEnd603(function(){try{itrCeremony(sn,cb);}catch(e){cb&&cb();}});};
MENUS.itr=function(){v603Fields(S);sceneAward();const I=S.itr;const sn=itrSnap();const sc=itrScores(sn,I.last);const own=itrOwnFirm();const bar=(v,c)=>'<div class="bar"><i style="width:'+Math.min(100,v/2)+'%;background:'+c+'"></i></div>';
  P('<div class="box"><h3><span>🏛️ ITR Awards &amp; Reputasi</span><span class="mut">'+I.aw.length+' penghargaan</span></h3>'+
    '<div class="mut">International Tax Review (ITR) setiap tahun memberi penghargaan kepada firma dan individu (Asia-Pacific Tax Awards: Jurisdiction, Regional, Individual) serta menyusun peringkat World Tax. Di game, hasilnya diumumkan saat pergantian tahun.</div>'+
    '<div style="margin:8px 0"><b>Reputasi firma</b> '+Math.round(I.fr)+(own?'':' <span class="mut">(dirikan firma sendiri untuk kategori firma regional & peringkat World Tax)</span>')+bar(I.fr,'linear-gradient(90deg,#60a5fa,#a78bfa)')+'<b>Reputasi individu</b> '+Math.round(I.ir)+bar(I.ir,'linear-gradient(90deg,#f6c445,#fb7185)')+'</div>'+
    (own?'<div class="msec"><b>World Tax · '+esc(itrFirmName())+'</b>'+ITR_PA.map(([k,n])=>'<div class="row sp"><span>'+n+'</span><b>'+(I.tiers[k]?'Tier '+I.tiers[k]:'belum diperingkat')+'</b></div>').join('')+'</div>':'')+
    '<div class="msec"><b>Peluang tahun ini</b>'+ITR_CAT.map(c=>{const s=sc[c.k]||0;const pct=Math.min(100,Math.round(s/c.sl*100));return '<div class="itr6p"><span>'+esc(c.n)+'</span><span class="mut">'+(c.who==='firm'&&!own&&c.reg?'butuh firma sendiri':pct>=100?'✅ layak shortlist':pct+'% menuju shortlist')+'</span></div>';}).join('')+'</div>'+
    '<div class="msec"><b>Cara menaikkan peluang</b><div class="mut">Tax: proyek & kemenangan sengketa · Transfer pricing: APA/MAP + sertifikasi ADIT/APCTP/APCIT/LL.M. · Tax disputes: menang di pengadilan pajak · Innovator: aset usaha, artikel, buku · Pro bono: konten edukasi · Individual: reputasi, sertifikasi, publikasi.</div></div>'+
    '<div class="msec"><b>Lemari penghargaan</b>'+(I.aw.length?I.aw.slice().reverse().map(a=>'<div>🏆 Th-'+a.y+' · '+esc(a.n)+' <span class="mut">— '+esc(a.who)+'</span></div>').join(''):'<div class="mut">Belum ada. Shortlist pertama dihitung saat pergantian tahun.</div>')+(I.rec.length?I.rec.map(r=>'<div>⭐ Th-'+r.y+' · '+esc(r.n)+'</div>').join(''):'')+'</div>'+
    '<div class="mut" style="font-size:11px;margin-top:6px">International Tax Review, World Tax, dan nama kategori penghargaannya milik penerbitnya (Legal Benchmarking Limited). Game ini tidak berafiliasi; hasil penghargaan di dalam game fiktif, sedangkan nama kategori Individual Awards versi game. Firma pesaing fiktif.</div></div>'+
    '<button class="btn ghost" id="bk" style="width:100%">Kembali</button>');on('#bk',()=>MENUS.trophy());};
const _trophy603=MENUS.trophy;MENUS.trophy=function(f){_trophy603(f);const p=$('#panel');if(!p||p.querySelector('#itr603'))return;const b=document.createElement('button');b.className='btn gold';b.id='itr603';b.style.width='100%';b.style.margin='0 0 8px';v603Fields(S);b.innerHTML='🏛️ ITR Awards &amp; Reputasi · '+S.itr.aw.length+' penghargaan';b.onclick=()=>MENUS.itr();p.insertBefore(b,p.firstChild);};
(function trophies603(){[
  {id:'g603-itr-sl',t:'silver',n:'Masuk Shortlist ITR',d:'Masuk shortlist ITR Awards untuk pertama kali.',c:()=>S.itr&&S.itr.sl>=1},
  {id:'g603-itr-id',t:'gold',n:'Indonesia Tax Firm of the Year',d:'Firmamu menang Indonesia Tax Firm of the Year.',c:()=>S.itr&&S.itr.aw.some(a=>a.cat==='id-tax'&&!/\(tim\)/.test(a.who))},
  {id:'g603-itr-tp',t:'gold',n:'Indonesia TP Firm of the Year',d:'Firmamu menang Indonesia Transfer Pricing Firm of the Year.',c:()=>S.itr&&S.itr.aw.some(a=>a.cat==='id-tp'&&!/\(tim\)/.test(a.who))},
  {id:'g603-itr-dsp',t:'gold',n:'Indonesia Tax Disputes Firm of the Year',d:'Firmamu menang Indonesia Tax Disputes Firm of the Year.',c:()=>S.itr&&S.itr.aw.some(a=>a.cat==='id-dsp'&&!/\(tim\)/.test(a.who))},
  {id:'g603-itr-ap',t:'platinum',n:'Juara Asia-Pasifik',d:'Menang salah satu Regional Awards Asia-Pasifik.',c:()=>S.itr&&S.itr.aw.some(a=>a.cat.startsWith('ap-'))},
  {id:'g603-itr-ind',t:'gold',n:'Praktisi Terbaik Asia-Pasifik',d:'Menang salah satu Individual Awards ITR.',c:()=>S.itr&&S.itr.aw.some(a=>a.cat.startsWith('in-'))},
  {id:'g603-itr-t1',t:'gold',n:'World Tax Tier 1',d:'Firmamu masuk Tier 1 salah satu bidang World Tax.',c:()=>S.itr&&Object.values(S.itr.tiers||{}).some(t=>t===1)},
  {id:'g603-itr-hr',t:'silver',n:'Highly Regarded',d:'Diakui sebagai Highly Regarded practitioner di World Tax.',c:()=>S.itr&&(S.itr.rec||[]).some(r=>/Highly/.test(r.n))},
  {id:'g603-itr-ldr',t:'silver',n:'Masuk Leaders Guide',d:'Masuk Tax Controversy, Indirect Tax, atau Women in Tax Leaders.',c:()=>S.itr&&(S.itr.rec||[]).some(r=>/Leaders/.test(r.n))},
  {id:'g603-itr-3',t:'platinum',n:'Triple Crown ITR',d:'Menang tiga Jurisdiction Awards Indonesia dalam satu tahun.',c:()=>S.itr&&S.itr.hist.some(h=>['id-tax','id-tp','id-dsp'].every(k=>h.res.some(r=>r.id===k&&r.won)))},
  {id:'g603-dyn',t:'silver',n:'Tak Ada Soal yang Sama',d:'Jawab 100 soal dinamis (varian acak) — pengecohnya selalu berganti.',c:()=>(S.cnt&&S.cnt.dyn603||0)>=100},
  {id:'g603-intl',t:'gold',n:'Murid OECD & UN',d:'Kumpulkan 50 clue dari OECD Model, OECD TPG, atau dokumen UN.',c:()=>Object.keys(S.clues||{}).filter(id=>{const f=FACTS.get(id);return f&&/^(OECD|UN)-/.test(f.lib||'');}).length>=50},
  {id:'g603-book',t:'silver',n:'Rak Buku Profesional',d:'Miliki 10 buku dari penerbit nyata di Toko Buku Profesi.',c:()=>Object.keys(S.books||{}).filter(id=>{const b=BOOKS.get(id);return b&&b.pub&&b.pub!=='Modul Praktik 本懐';}).length>=10}
].forEach(x=>{if(!TROPHIES.some(y=>y.id===x.id))TROPHIES.push(x);});})();

(function cntDyn603(){const _q=v3Quiz;v3Quiz=function(cfg,done){const n=(cfg&&cfg.items||[]).filter(x=>x&&x._dyn&&x.dyn!=='asli').length;return _q(cfg,function(){if(n){S.cnt=S.cnt||{};S.cnt.dyn603=(S.cnt.dyn603||0)+n;}return done&&done.apply(this,arguments);});};})();

/* ---------- 4. Toko Buku Profesi: penerbit & judul nyata ---------- */
const PUB_IC603={'IBFD':'🌐','Wolters Kluwer':'📕','LexisNexis (Tolley)':'📘','Bloomsbury Professional':'📗','DDTC':'🇮🇩','OECD Publishing':'🏛️','United Nations':'🇺🇳','BPP Learning Media':'🟣','Kaplan Publishing':'🟦','Kaplan Schweser':'🟩','CFA Institute':'💹','GARP':'⚖️','Gleim':'🟧','Wiley':'📙','ICAEW':'🎓','Ikatan Akuntan Indonesia (IAI)':'📒','Salemba Empat':'📓','Institut Akuntan Publik Indonesia (IAPI)':'🔎','Modul Praktik 本懐':'🧩'};
let BK603={pub:'all'};
MENUS.books=function(pub,back){sceneLobby('smile');setMusic('quest');if(pub)BK603.pub=pub;const all=[...BOOKS.values()];const pubOf=b=>b.pub||'Modul Praktik 本懐';const pubs=[...new Set(all.map(pubOf))];
  const L=all.filter(b=>BK603.pub==='all'||pubOf(b)===BK603.pub).sort((a,b)=>pubs.indexOf(pubOf(a))-pubs.indexOf(pubOf(b))||a.p-b.p);
  P('<div class="box"><h3><span>📚 Toko Buku Profesi</span><span class="mut">'+all.length+' judul · '+pubs.length+' penerbit</span></h3><div class="mut">Judul dan penerbit merujuk publikasi nyata untuk ujian sertifikasi dan keilmuan keuangan (IBFD, Wolters Kluwer, LexisNexis, BPP, Kaplan, Wiley, CFA Institute, DDTC, IAI, dll.). Isi bab di game berupa soal latihan, bukan isi bukunya. Harga dalam game fiktif; buku resmi gratis (OECD, UN, DDTC) bisa langsung diambil.</div>'+
    '<div class="row wrap" style="margin:6px 0"><span class="pill '+(BK603.pub==='all'?'on':'')+'" data-pb="all">Semua <b>'+all.length+'</b></span>'+pubs.map(p=>'<span class="pill '+(BK603.pub===p?'on':'')+'" data-pb="'+esc(p)+'">'+(PUB_IC603[p]||'📚')+' '+esc(p)+' <b>'+all.filter(b=>pubOf(b)===p).length+'</b></span>').join('')+'</div>'+
    '<div class="bk603">'+L.map(b=>{const own=!!S.books[b.id];const st=S.books[b.id];return '<div class="bk6"><div class="bkc" style="--bc:'+(b.p?'#3a56b8':'#22c55e')+'"><span>'+(PUB_IC603[pubOf(b)]||'📚')+'</span></div><div class="bki"><b>'+esc(b.n)+'</b><div class="mut">'+esc(pubOf(b))+(b.by?' · '+esc(b.by):'')+'</div><div class="mut">'+(b.ex?'🎯 '+esc(b.ex)+' · ':'')+b.ch.length+' bab · '+stTxt(b.st)+'</div>'+
      (own?'<div style="color:var(--green)">✔ Dimiliki'+(st&&st.done?' · selesai':' · bab '+(st?st.ch:0)+'/'+b.ch.length)+'</div>':'<button class="btn '+(b.p?'gold':'green')+'" data-bb="'+esc(b.id)+'" '+(b.p&&S.money<b.p?'disabled':'')+'>'+(b.p?'🛒 Beli · '+fmtRp(b.p):'⬇️ Ambil gratis')+'</button>')+'</div></div>';}).join('')+'</div>'+
    '<div class="mut" style="font-size:11px;margin-top:6px">Nama penerbit dan judul adalah milik pemegang haknya; game tidak berafiliasi dengan penerbit mana pun. Buku dibaca lewat Malam → Indoor → Baca buku.</div></div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',back||lobby);on('[data-pb]',e=>MENUS.books(e.dataset.pb,back));on('[data-bb]',e=>{const b=BOOKS.get(e.dataset.bb);if(!b||S.books[b.id])return;if(b.p){if(S.money<b.p)return toast('Saldo kurang');S.money-=b.p;SFX.coin();}else SFX.page();S.books[b.id]={ch:0,done:false};S.cnt=S.cnt||{};S.cnt.shop=(S.cnt.shop||0)+1;save();checkAch();toast('📚 '+b.n+' masuk rak bukumu');MENUS.books(null,back);});};
const _shop603=MENUS.shop;MENUS.shop=function(tab,back){_shop603(tab,back);const p=$('#panel');if(!p||p.querySelector('#bks603'))return;const b=document.createElement('button');b.className='btn';b.id='bks603';b.style.width='100%';b.style.margin='0 0 8px';b.innerHTML='📚 Toko Buku Profesi — IBFD, Wolters Kluwer, BPP, Kaplan, CFA Institute, DDTC…';b.onclick=()=>MENUS.books(null,()=>MENUS.shop(tab,back));p.insertBefore(b,p.firstChild);};
(function css603(){const st=document.createElement('style');st.textContent='.cite603{margin:6px 0;padding:6px 8px;border:1px dashed #3a56b8;border-radius:8px;font-size:12px;line-height:1.45}.cite603 div{margin:2px 0}'+
  '.itr6{margin:4px 0;padding:6px 8px;border-radius:8px;background:#0b1430;border:1px solid #2f4699}.itr6.w{border-color:#f6c445;box-shadow:0 0 0 1px #f6c44555 inset}.itr6p{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;padding:2px 0;border-bottom:1px solid #1c2b5c}'+
  '.bk603{display:flex;flex-direction:column;gap:6px}.bk6{display:flex;gap:8px;align-items:flex-start;padding:6px;border:1px solid #2f4699;border-radius:10px;background:#0b1430}.bkc{flex:0 0 42px;height:56px;border-radius:4px 8px 8px 4px;background:linear-gradient(135deg,var(--bc),#0b1430);display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:inset 4px 0 0 #ffffff22}.bki{flex:1;min-width:0}.bki b{display:block}.bki .btn{margin-top:4px;padding:6px 10px}';document.head.appendChild(st);})();
