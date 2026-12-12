/* ===================== TaxPro Story v3.5 — perekat: konteks menu, aset pribadi, trofi profesi, validasi patch v3.5 ===================== */
/* ---------- 1. Semua menu lobi berjalan di konteks pribadi (rekening pribadi); Holding & SDM memakai konteks badan usaha ---------- */
(function wrapMenus(){const keep=new Set(['holding','hr','proj']);for(const k of Object.keys(MENUS)){if(keep.has(k))continue;const f=MENUS[k];MENUS[k]=function(){ENT_UI='menu';ENT_VIEW=null;return f.apply(this,arguments);};}
  const lm=lunchMenu;lunchMenu=function(){ENT_UI='menu';ENT_VIEW=null;return lm.apply(this,arguments);};
})();
/* Aset pribadi: kantor kini dikelola per badan usaha di Holding */
const _asset35=MENUS.asset;MENUS.asset=function(){if(S.flags.atab==='off'&&S.track==='own')S.flags.atab='home';_asset35();const off=document.querySelector('#panel [data-t="off"]');
  if(off&&S.track==='own'){off.outerHTML='<span class="pill" id="aOff">🏢 Kantor (Holding)</span>';on('#aOff',()=>MENUS.holding(ENT_LAST||((entList()[0]||{}).id),'aset'));}};
/* ---------- 2. Trofi baru ---------- */
(function tro35b(){const f=id=>TROPHIES.find(x=>x.id===id);const N=[
  {id:'p-ab',t:'silver',n:'Akuntan Berpraktik',d:'Lulus Ujian Akuntan Berpraktik.',c:()=>!!S.certs.izinab},
  {id:'p-ap',t:'gold',n:'Penanda Tangan Opini',d:'Lulus Ujian Akuntan Publik.',c:()=>!!S.certs.izinap},
  {id:'p-pnl',t:'gold',n:'Penilai Publik',d:'Memegang izin Penilai Publik.',c:()=>!!S.certs.izinpp},
  {id:'p-kpb',t:'silver',n:'Ahli Kepabeanan',d:'Lulus Ujian Sertifikasi Ahli Kepabeanan.',c:()=>!!S.certs.ahlikpb},
  {id:'pj-first',t:'silver',n:'Karya Pertama',d:'Selesaikan satu proyek jangka pendek.',c:()=>(S.cnt.proj||0)>=1},
  {id:'pj-epic',t:'gold',n:'Mahakarya',d:'Hasilkan proyek berkualitas Epic atau lebih tinggi.',c:()=>(S.proj&&S.proj.items.some(x=>x.r>=3))||(S.proj&&S.proj.hist.some(x=>x.r>=3))||entList().some(e=>Object.values(e.lpj||{}).some(s=>s.L>=3))},
  {id:'pj-myth',t:'platinum',hidden:true,n:'Legenda Hidup',d:'Bawa proyek jangka panjang ke tingkat Mythic.',c:()=>entList().some(e=>Object.values(e.lpj||{}).some(s=>s.L>=5))},
  {id:'c-myth',t:'gold',n:'Bertemu Legenda',d:'Buka Karakter Penting ber-rarity Mythic.',c:()=>[...ICS.values()].some(d=>(d.rar||0)>=5)},
  {id:'c-hopt',t:'silver',n:'Bahasa Profesi',d:'Gunakan opsi obrolan "Bincang sesama profesi".',c:()=>!!(S.cnt.hopt&&S.cnt.hopt.profesi)}];
  N.forEach(x=>{if(!f(x.id))TROPHIES.splice(TROPHIES.length-1,0,x);});})();
/* ---------- 3. Validasi patch v3.5: karakter ber-rarity & template kerja baru ---------- */
const _val35=v31ValidatePack;v31ValidatePack=function(p,E){_val35(p,E);const UNL=['tro','chain','cert','ent','lv','any','all','met','rep']; // AIS-C3: dukung syarat met & rep
  const vu=(u,w)=>{if(u==null)return;if(typeof u!=='object')return E.push(w+' unlock harus objek');const ks=Object.keys(u);if(!ks.length||ks.some(k=>!UNL.includes(k)))E.push(w+' unlock: kunci yang dikenal '+UNL.join('/'));if(u.any||u.all)[].concat(u.any||[],u.all||[]).forEach((x,i)=>vu(x,w+'.'+i));};
  (p.ics||[]).forEach((x,i)=>{const w='ics['+i+'] '+(x.id||'');if(x.rar!=null&&!(Number.isInteger(x.rar)&&x.rar>=0&&x.rar<=6))E.push(w+' rar 0–6 (v5: 4 = Unique; pack < 5.0.0 memakai 0–5)');if(x.biz&&(!Array.isArray(x.biz)||x.biz.some(b=>!BIZ_T[b])))E.push(w+' biz: '+BIZ_ORD.join('/'));if((x.rar||0)>=3&&x.unlock==null&&!ICS.has(x.id))E.push(w+' karakter Epic+ wajib punya unlock');vu(x.unlock,w);});
  (p.specials||[]).forEach((x,i)=>{const w='specials['+i+'] '+(x.id||'');if(x.rar!=null&&!(Number.isInteger(x.rar)&&x.rar>=0&&x.rar<=6))E.push(w+' rar 0–6 (v5: 4 = Unique; pack < 5.0.0 memakai 0–5)');if(x.job&&!JOBS[x.job])E.push(w+' job tidak dikenal: '+x.job);if(x.biz&&(!Array.isArray(x.biz)||x.biz.some(b=>!BIZ_T[b])))E.push(w+' biz tidak dikenal');vu(x.unlock,w);});
  (p.compliance||[]).forEach((c,i)=>{if(c.template&&TPL[c.template]&&!TPL[c.template].cats.some(k=>k.id===c.c))E.push('compliance['+i+'] kategori '+c.c+' tidak ada di template '+c.template);});};
/* ---------- 4. Laporan kesalahan konteks: kembali ke konteks pribadi bila badan usaha hilang ---------- */
(function guard(){const sd=startDay;startDay=function(resume){if(S&&S.biz){if(S.biz.workAt&&S.biz.workAt!=='me'&&!S.biz.ents[S.biz.workAt])S.biz.workAt='me';if(!resume&&S.phase!=='kerja')S.biz.workAt=S.track==='own'?S.biz.workAt:'me';}ENT_VIEW=null;ENT_FORCE=undefined;sd(resume);};})();
/* ---------- 5. Judul baru: Ledger & Legacy — Pathway of Financial Profession ---------- */
(function titleCSS(){const st=document.createElement('style');st.textContent='#title .ttl-wrap{display:inline-block;padding:6px 14px 8px;border-radius:16px;background:radial-gradient(ellipse at center,#0b1226cc,#0b122600 72%)}'+
 '#title .ttl-crest{font-size:30px;line-height:1;animation:crest 3.2s ease-in-out infinite;filter:drop-shadow(0 0 8px #f6c445)}@keyframes crest{50%{transform:translateY(-4px) rotate(-4deg)}}'+
 '#title h1{font-size:33px;letter-spacing:3px;background:linear-gradient(100deg,#fff6c8 0%,#f6c445 35%,#fff 50%,#f6c445 65%,#e08a00 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;animation:ttlShine 4s linear infinite}#title h1 span{font-size:24px;vertical-align:3px}'+
 '@keyframes ttlShine{to{background-position:-220% 0}}#title .ttl-sub{font-size:13.5px;letter-spacing:4px;text-transform:uppercase;color:#cfe0ff;margin-top:4px}#title .ttl-ver{font-size:11px;color:#ffe9a8;font-weight:600;margin-top:2px}';document.head.appendChild(st);})();
