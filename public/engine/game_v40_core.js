/* ===================== Ledger & Legacy v4.0 — inti: registri baru, stat bergrade C–SS, bonus tonggak, suara dialog, Kitab Aturan, menu ke-15 ===================== */
let LIB=new Map(),FURN=new Map(),FCAT={},SIM=null;
const _buildReg40=buildRegistry;buildRegistry=function(){_buildReg40.apply(this,arguments);LIB=new Map();FURN=new Map();FCAT={};
  for(const p of [CORE40,CORE50,CORE60,...(S&&S.packs||[])].filter(Boolean)){(p.library||[]).forEach(x=>LIB.set(x.id,x));(p.furniture||[]).forEach(x=>FURN.set(x.id,x));Object.assign(FCAT,p.furnCats||{});}};

/* ---------- 1. STAT: grade C–SS, tiap grade berskala 0–100 ---------- */
const SG=['C','B','A','S','SS'],SG_C={C:'#a6afbd',B:'#4ade80',A:'#4f9dff',S:'#c084fc',SS:'#ffb020'},SG_BAND=20;
function sgOf(v,frac){v=Math.max(0,v||0);const gi=Math.min(4,Math.floor(v/SG_BAND));const lo=gi*SG_BAND;const p=v>=100?100:Math.min(99.9,((v-lo)+(frac||0))/SG_BAND*100);return{g:SG[gi],gi,p:Math.floor(p),c:SG_C[SG[gi]]};}
function sgLabel(v,frac){const x=sgOf(v,frac);return x.g+'·'+x.p;}
function sgBadge(v,frac){const x=sgOf(v,frac);return '<span class="sgb" style="--sc:'+x.c+'">'+x.g+'<i>'+x.p+'</i></span>';}
/* biaya naik 1 poin: makin tinggi makin mahal → grade A–SS butuh karier panjang */
function statNeed40(v){return Math.round(20+2.2*v+(v>=40?1.2*(v-40):0)+(v>=60?1.5*(v-60):0)+(v>=80?2*(v-80):0));}
statGain=function(k,pts,quiet){if(!S||!S.stats||S.stats[k]==null||!(pts>0))return 0;S.sxp=S.sxp||{};pts*=(1+0.1*tr('xp'))*(typeof furnStatMult==='function'?furnStatMult(k):1);let x=(S.sxp[k]||0)+pts;let up=0;
  while(x>=statNeed40(S.stats[k])){x-=statNeed40(S.stats[k]);S.stats[k]++;up++;}S.sxp[k]=Math.round(x*100)/100;
  if(up){const before=sgOf(S.stats[k]-up).g,after=sgOf(S.stats[k]).g;STQ[k]=(STQ[k]||0)+up;if(!quiet)floater(k+' ▲ '+sgLabel(S.stats[k]),'#7cf0c0');
    if(before!==after){setTimeout(()=>{try{cutin(k+' → GRADE '+after+'!',SG_C[after]);if(typeof confetti==='function')confetti();}catch(e){}},300);log('📈 '+STAT_INFO[k][0]+' naik ke grade '+after);}
    clearTimeout(STT);STT=setTimeout(()=>{const t=Object.entries(STQ).map(([a,u])=>STAT_INFO[a][2]+' '+STAT_INFO[a][0]+' '+sgLabel(S.stats[a],(S.sxp[a]||0)/statNeed40(S.stats[a]))).join(' · ');STQ={};if(t)toast('📈 Stat naik: '+t);},650);}return up;};
function statBonus(k,raw,why){if(!S.stats||S.stats[k]==null)return;let left=raw;while(left>0){const step=Math.min(1,left);statGain(k,step*statNeed40(S.stats[k])/(1+0.1*tr('xp'))/(typeof furnStatMult==='function'?furnStatMult(k):1),true);left-=step;}}
statChip=function(k,txt){return '<span class="tag" title="'+k+'">'+k+' '+sgLabel(eff(k))+' → '+txt+'</span>';};
function radar40(vals){const n=STAT8.length,W=320,H=330,cx=W/2,cy=H/2,R=Math.min(W,H)/2-50;const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];};
  let g='<defs><radialGradient id="rg40" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#ffe27a" stop-opacity=".8"/><stop offset="1" stop-color="#ff7a59" stop-opacity=".35"/></radialGradient></defs>';
  g+='<polygon points="'+STAT8.map((k,i)=>pt(i,R+14).join(',')).join(' ')+'" fill="#0f1d4c" stroke="#3a56b8" stroke-width="2"/>';
  for(let ring=5;ring>=1;ring--){const r=R*ring/5,gk=SG[ring-1];g+='<polygon points="'+STAT8.map((k,i)=>pt(i,r).join(',')).join(' ')+'" fill="'+SG_C[gk]+'" fill-opacity="'+(ring%2?.07:.03)+'" stroke="'+SG_C[gk]+'" stroke-opacity=".55" stroke-width="1.1"/>';
    const [lx,ly]=pt(0,r);g+='<text x="'+(lx+4)+'" y="'+(ly+3)+'" font-size="9.5" font-weight="900" fill="'+SG_C[gk]+'">'+gk+'</text>';}
  STAT8.forEach((k,i)=>{const [x,y]=pt(i,R);g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(159,176,221,.3)"/>';});
  const pv=STAT8.map((k,i)=>pt(i,R*Math.max(0.04,Math.min(1,(vals[k]||0)/100))));
  g+='<polygon class="rd40" points="'+pv.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="url(#rg40)" stroke="#ffd65a" stroke-width="2.5" stroke-linejoin="round"/>';
  pv.forEach((p,i)=>{const x=sgOf(vals[STAT8[i]]);g+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4" fill="'+x.c+'" stroke="#fff6cc" stroke-width="1.5"/>';});
  STAT8.forEach((k,i)=>{const [lx,ly]=pt(i,R+30);const x=sgOf(vals[k]);g+='<text x="'+lx.toFixed(1)+'" y="'+(ly-3).toFixed(1)+'" text-anchor="middle" font-size="12.5" font-weight="800" fill="#eef3ff">'+k+'</text><text x="'+lx.toFixed(1)+'" y="'+(ly+11).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="900" fill="'+x.c+'">'+x.g+' '+x.p+'</text>';});
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:'+W+'px;display:block;margin:0 auto" role="img" aria-label="Radar delapan stat bergrade C sampai SS">'+g+'</svg>';}
MENUS.stat=function(){sceneLobby('smile');const v={};STAT8.forEach(k=>v[k]=eff(k));
  P('<div class="box"><h3><span>📊 Status · '+esc(S.name)+'</span><span class="mut">Lv '+S.level+'</span></h3>'+radar40(v)+'<div class="mut" style="text-align:center">Setiap stat bergrade <b>C → B → A → S → SS</b>; tiap grade berskala 0–100. Grade A–SS umumnya diraih setelah karier, sertifikasi, gelar, dan reputasi panjang.</div></div>'+
    '<div class="box">'+STAT8.map(k=>{const i=STAT_INFO[k],base=S.stats[k],e=v[k],need=statNeed40(base),x=(S.sxp||{})[k]||0,sg=sgOf(e,e===base?x/need:0);const nx=SG[Math.min(4,sg.gi+1)];
      return '<div class="st40"><div class="row sp"><span><b>'+i[2]+' '+k+'</b> '+esc(i[0])+'</span>'+sgBadge(e,e===base?x/need:0)+'</div><div class="bar sgbar" style="--sc:'+sg.c+'"><i style="width:'+sg.p+'%"></i></div>'+
        '<div class="mut" style="font-size:11px">'+(e!==base?'Dasar '+sgLabel(base,x/need)+' + perlengkapan/perabot · ':'')+(sg.g==='SS'&&sg.p>=100?'Puncak!':'Menuju '+(sg.p>=99?nx:sg.g+' berikutnya')+' · progres poin '+Math.round(x)+'/'+need)+'<br>'+esc(i[1])+'<br>Naik lewat: '+esc(STAT_SRC[k])+'</div></div>';}).join('')+
    '<div class="mut" style="margin-top:6px">🎖️ Bonus besar: lulus sertifikasi/ujian izin, menyelesaikan gelar akademis, memenangkan sengketa & sidang, dan menjadi saksi ahli.</div></div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');on('#bk',lobby);};

/* ---------- 2. bonus tonggak: sertifikasi, gelar, sengketa, saksi ahli ---------- */
const MS_CERT={ukpA:['ANL','TEL','INT'],ukpB:['ANL','TEL','INT'],ukpC:['ANL','INT','NET'],asosiasi:['INT','KOM'],kuasa:['KOM','INT','ANL'],kuasabc:['KOM','INT','ANL'],upa:['KOM','INT'],advokat:['KOM','KAR','INT'],usp:['ANL','TEL'],ahlikpb:['TEL','ANL'],izinab:['TEL','INT'],izinap:['TEL','INT','KPM'],izinpp:['ANL','INT']};
const MS_DEG=['sh','s2','s3','llm','jd','phd','pnl'];
const MS_CNT={dspWin:{KOM:.5,ANL:.4,INT:.3},courtWin:{KOM:1.2,KAR:1,ANL:.8,INT:.8},ahli:{INT:2,KOM:1.5,ANL:1.5,KAR:1},map:{NET:1,ANL:1,KOM:.8},apa:{NET:1,ANL:1,KOM:.8},flawless:{TEL:.8,ANL:.5}};
function msSnap(o){o.flags=o.flags||{};o.flags.ms40={certs:Object.keys(o.certs||{}).filter(c=>o.certs[c]),cnt:Object.fromEntries(Object.keys(MS_CNT).map(k=>[k,(o.cnt||{})[k]||0]))};}
function msPoll(){if(!S||!S.flags||!S.flags.ms40)return;const M=S.flags.ms40;const got=[];
  Object.keys(S.certs||{}).filter(c=>S.certs[c]&&!M.certs.includes(c)).forEach(c=>{M.certs.push(c);const g=gI(CERT_GRADE[c]||'C');let ks=MS_CERT[c];const pr=PROGRAMS.find(p=>p.id===c);if(!ks&&pr)ks=Object.keys(pr.eff||{});if(!ks||!ks.length)ks=['ANL','INT'];
    const amt=(2+g)*(MS_DEG.includes(c)?1.5:1);ks.forEach(k=>statBonus(k,amt));got.push('🎓 '+(CERT_NAME[c]||c)+': '+ks.map(k=>k+' +'+Math.round(amt*5)).join(', '));});
  for(const k in MS_CNT){const now=(S.cnt||{})[k]||0,was=M.cnt[k]||0;if(now>was){const d=now-was;M.cnt[k]=now;const o=MS_CNT[k];for(const s in o)statBonus(s,o[s]*d);got.push({dspWin:'⚔️ Sengketa dimenangkan',courtWin:'⚖️ Putusan dikabulkan',ahli:'🧑‍⚖️ Keterangan ahli',map:'🌐 MAP selesai',apa:'🤝 APA selesai',flawless:'✨ Tanpa goresan'}[k]+': '+Object.entries(o).map(([s,v])=>s+' +'+Math.round(v*d*5)).join(', '));}}
  if(got.length){S.flags.msMsg=(S.flags.msMsg||[]).concat(got).slice(-6);clearTimeout(msPoll._t);msPoll._t=setTimeout(()=>{const m=S.flags.msMsg;S.flags.msMsg=null;if(m&&m.length)toast('🎖️ Bonus stat tonggak — '+m.map(x=>typeof x==='string'?x:'').join(' · '));},900);}}

/* ---------- 3. save, migrasi v4.0 ---------- */
function v40Fields(o){o.flags=o.flags||{};o.settings=o.settings||{};const s=o.settings;if(s.voice==null)s.voice=false;if(s.vrate==null)s.vrate=1.05;if(s.vvol==null)s.vvol=1;if(s.walk==null)s.walk=true;
  if(!o.home40){o.home40={inv:[],place:{}};let u=(o.nid||1000);['bed','desk','lamp'].forEach(c=>{o.home40.inv.push({u:u,id:'fn_'+c+'_0'});o.home40.place[c]=u;u++;});o.nid=u;}if(!o.home40.inv)o.home40.inv=[];if(!o.home40.place)o.home40.place={};
  if(!o.flags.v40){const old=(o.day||0)>0;o.flags.v40=1;o.flags.v40from=old?(o.flags.v35from?'3.5':o.flags.v35?'3.5':'3.x'):'new';
    if(old&&o.stats){for(const k in o.stats){const v=o.stats[k];if(v>25)o.stats[k]=25+Math.round((v-25)*0.6);}o.sxp={};o.flags.v40rescale=1;}msSnap(o);}
  if(!o.flags.ms40)msSnap(o);return o;}
(function hook40(){const f=v34Fields;v34Fields=function(o){const r=f(o)||o;v40Fields(r);return r;};})();
const _save40=save;save=function(){try{if(typeof fixStudy40==='function')fixStudy40();msPoll();}catch(e){}if(SIM)return;_save40();};

/* ---------- 4. SUARA DIALOG (Text-to-Speech) ---------- */
const VOICE={ok:typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined',list:[]};
function voiceLoad(){if(!VOICE.ok)return;try{VOICE.list=speechSynthesis.getVoices()||[];}catch(e){VOICE.list=[];}}
if(VOICE.ok){voiceLoad();try{speechSynthesis.addEventListener('voiceschanged',voiceLoad);}catch(e){}}
function idVoices(){return VOICE.list.filter(v=>/^(id|in)([-_]|$)/i.test(v.lang)||/indones/i.test(v.name));}
function voiceGender(w){if(w==='me')return S.g||'m';if(w==='narr')return 'n';const look=(NPC[w]&&NPC[w].look)||(typeof lookOf==='function'?lookOf(w):null)||{};return look.g||'m';}
function hs40(s){let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h;}
function voicePick(g){const L=idVoices();if(!L.length)return null;const fem=L.filter(v=>/female|wanita|gadis|damayanti|google bahasa indonesia|ardi?/i.test(v.name)&&!/andika|male\b/i.test(v.name));const mal=L.filter(v=>/male|pria|andika|ardi/i.test(v.name)&&!/female/i.test(v.name));
  if(g==='f'&&fem.length)return fem[0];if(g==='m'&&mal.length)return mal[0];return L[0];}
function voiceClean(t){return String(t||'').replace(/<[^>]+>/g,' ').replace(/[*_#•→✅❌⚖️📨📄🎓⚔️🎖️]/gu,' ').replace(/\bRp\s?([\d.]+)/g,'$1 rupiah').replace(/\s+/g,' ').trim();}
function voiceStop(){if(VOICE.ok)try{speechSynthesis.cancel();}catch(e){}}
function voiceLine(L){if(!VOICE.ok||!S||!S.settings||!S.settings.voice||!L||!L.t)return;voiceStop();const g=voiceGender(L.w);const u=new SpeechSynthesisUtterance(voiceClean(L.t));u.lang='id-ID';const v=voicePick(g);if(v)u.voice=v;
  const h=(hs40(L.w||'n')%100)/100;u.pitch=g==='f'?1.12+h*0.25:g==='n'?1:0.78+h*0.2;u.rate=(S.settings.vrate||1.05)*(g==='n'?0.95:1);u.volume=S.settings.vvol==null?1:S.settings.vvol;try{speechSynthesis.speak(u);}catch(e){}}
const _say40v=say;say=function(lines,done){lines=(lines||[]).filter(Boolean).map(L=>Object.assign({},L,{fx:()=>{if(L.fx)L.fx();voiceLine(L);}}));return _say40v(lines,function(){voiceStop();done&&done.apply(this,arguments);});};

/* ---------- 5. KODEKS: Kitab Aturan (PDF peraturan) + pengaturan suara ---------- */
const LIB_DIR='aturan/';let LIB_BLOB={},LIB_TAB='all',LIB_Q='';
function libStatus(x){const r=REGS.get(x.reg);return r?r.status:'berlaku';}
function libFacts(x){const key=x.n.replace(/\s*\(.*\)/,'').replace(/^SDSN\s*/,'').trim();let n=0;for(const f of FACTS.values())if(f.src&&f.src.indexOf(key)>=0)n++;return n;}
function libURL(x){return LIB_BLOB[x.file]||(LIB_DIR+x.file);}
function libList(){let L=[...LIB.values()];if(LIB_TAB!=='all')L=L.filter(x=>LIB_TAB==='lain'?['PER','KMK'].includes(x.cat):x.cat===LIB_TAB);if(LIB_Q){const q=LIB_Q.toLowerCase();L=L.filter(x=>(x.n+' '+x.title).toLowerCase().includes(q));}
  const ord={UU:0,PP:1,PMK:2,PER:3,KMK:4};return L.sort((a,b)=>(ord[a.cat]-ord[b.cat])||(b.year-a.year)||a.n.localeCompare(b.n,'id',{numeric:true}));}
function libHTML(){const L=libList();const st={berlaku:'#4ade80',diubah:'#f6c445',dicabut:'#ff6b6b'};const linked=Object.keys(LIB_BLOB).length;
  return '<div class="box" id="lib40"><h3><span>📚 Kitab Aturan</span><span class="mut">'+LIB.size+' peraturan</span></h3><div class="mut" style="margin-bottom:6px">Naskah peraturan yang kamu unggah. Ketuk untuk membuka PDF. Versi offline membaca folder <b>aturan/</b> di samping file game'+(linked?' · '+linked+' berkas tersambung':'')+'.</div>'+
    '<div class="row wrap" style="margin-bottom:6px">'+[['all','Semua'],['UU','UU (SDSN)'],['PP','PP'],['PMK','PMK'],['lain','PER & KMK']].map(t=>'<span class="pill '+(LIB_TAB===t[0]?'on':'')+'" data-lt="'+t[0]+'">'+t[1]+'</span>').join('')+'</div>'+
    '<input id="libq" placeholder="Cari nomor atau judul…" value="'+esc(LIB_Q)+'" style="width:100%;margin-bottom:6px;background:#0a1433;color:var(--ink);border:1px solid #3a56b8;border-radius:8px;padding:6px">'+
    '<div class="lib40">'+(L.map(x=>{const s=libStatus(x);const nf=libFacts(x);return '<button class="libi" data-lib="'+esc(x.id)+'"><span class="lc">'+esc(x.cat)+'</span><b>'+esc(x.n)+'</b> <span class="ls" style="--lc:'+(st[s]||'#9fb0dd')+'">'+esc(s)+'</span><br><span class="mut">'+esc(x.title)+'</span>'+(nf?'<br><span class="mut" style="font-size:10.5px">🧠 '+nf+' fakta/clue merujuk aturan ini</span>':'')+'</button>';}).join('')||'<p class="mut">Tidak ada yang cocok.</p>')+'</div>'+
    '<label class="btn sm ghost" style="display:inline-block;margin-top:6px">📂 Sambungkan berkas PDF / folder aturan<input type="file" id="libf" accept="application/pdf,.pdf" multiple webkitdirectory hidden></label> <label class="btn sm ghost" style="display:inline-block;margin-top:6px">📄 Pilih PDF satu per satu<input type="file" id="libf2" accept="application/pdf,.pdf" multiple hidden></label></div>';}
function libOpen(id){const x=LIB.get(id);if(!x)return;const url=libURL(x);const s=libStatus(x);const r=REGS.get(x.reg);
  const m=modal('<h3>📜 '+esc(x.n)+'</h3><div class="mut">'+esc(x.title)+'<br>Status: <b>'+esc(s)+'</b>'+(r&&r.notes?' · '+esc(r.notes):'')+(x.note?'<br>Catatan: '+esc(x.note):'')+'</div>'+
    '<div class="pdfv"><iframe src="'+esc(url)+'#view=FitH" title="'+esc(x.n)+'"></iframe><div class="pdfmiss mut" id="pdfm" style="display:none">Berkas <b>'+esc(x.file)+'</b> belum tersedia di sini. Taruh folder <b>aturan/</b> (dari paket Kitab Aturan) di samping file game, atau ketuk <b>Sambungkan berkas PDF</b> di Kodeks.</div></div>'+
    '<div class="row wrap" style="margin-top:8px"><a class="btn sm" href="'+esc(url)+'" target="_blank" rel="noopener">↗ Buka di tab baru</a><a class="btn sm ghost" href="'+esc(url)+'" download="'+esc(x.file)+'">⬇ Unduh</a><button class="btn sm ghost" id="x">Tutup</button></div>');
  on('#x',closeModal,m);if(!LIB_BLOB[x.file]&&location.protocol!=='file:'){try{fetch(url,{method:'HEAD'}).then(r=>{if(!r.ok){const el=$('#pdfm');if(el)el.style.display='block';const fr=document.querySelector('.pdfv iframe');if(fr)fr.style.display='none';}}).catch(()=>{});}catch(e){}}}
function libBind(){on('[data-lt]',e=>{LIB_TAB=e.dataset.lt;libRefresh();});on('[data-lib]',e=>libOpen(e.dataset.lib));const q=$('#libq');if(q)q.oninput=()=>{LIB_Q=q.value;clearTimeout(libBind._t);libBind._t=setTimeout(()=>{libRefresh();const nq=$('#libq');if(nq){nq.focus();nq.setSelectionRange(nq.value.length,nq.value.length);}},250);};
  const pickF=inp=>{if(!inp)return;inp.onchange=()=>{let n=0;[...inp.files].forEach(f=>{const nm=f.name.toLowerCase();for(const x of LIB.values())if(x.file===nm){LIB_BLOB[x.file]=URL.createObjectURL(f);n++;}});toast(n?'📚 '+n+' PDF tersambung untuk sesi ini':'Nama berkas tidak cocok dengan katalog (gunakan folder aturan/ dari paket)');libRefresh();};};pickF($('#libf'));pickF($('#libf2'));}
function libRefresh(){const el=$('#lib40');if(!el)return;el.outerHTML=libHTML();libBind();}
function voiceHTML(){const L=idVoices();return '<div class="box"><h3>🔊 Suara dialog</h3>'+(VOICE.ok?'<label class="row"><input type="checkbox" id="vo" '+(S.settings.voice?'checked':'')+'> Bacakan setiap dialog (Text-to-Speech)</label><div class="mut" style="margin:4px 0">'+(L.length?'Suara Indonesia di perangkat: '+L.map(v=>esc(v.name)).slice(0,4).join(', '):'Belum ada suara Bahasa Indonesia terpasang di perangkat; browser memakai suara bawaan. Pasang paket suara Indonesia di pengaturan perangkat untuk hasil terbaik.')+'</div>'+
    '<div class="row" style="margin-top:4px"><span class="mut" style="width:70px">Kecepatan</span><input type="range" id="vr" min="70" max="150" value="'+Math.round((S.settings.vrate||1.05)*100)+'" style="flex:1"></div><div class="row"><span class="mut" style="width:70px">Volume</span><input type="range" id="vv" min="0" max="100" value="'+Math.round((S.settings.vvol==null?1:S.settings.vvol)*100)+'" style="flex:1"></div><button class="btn sm ghost" id="vt">▶ Uji suara</button>':'<div class="mut">Perangkat/browser ini tidak mendukung Text-to-Speech.</div>')+
    '<label class="row" style="margin-top:8px"><input type="checkbox" id="wk" '+(S.settings.walk!==false?'checked':'')+'> Animasi pulang ke rumah saat kembali ke menu utama</label></div>';}
const _kod40=MENUS.kodeks;MENUS.kodeks=function(){_kod40.apply(this,arguments);const p=$('#panel');if(!p)return;
  [...p.querySelectorAll('.box')].forEach(b=>{const h=b.querySelector('h3');if(h&&/^Kitab aturan$/i.test(h.textContent.trim())){b.outerHTML='<details class="box"><summary><b>📒 Catatan materi (ringkasan kodeks)</b></summary>'+b.innerHTML.replace(/<h3>[^<]*<\/h3>/,'')+'</details>';}});
  const first=p.querySelector('.box');if(first)first.insertAdjacentHTML('beforebegin',libHTML());const bk=$('#panel #bk');if(bk)bk.insertAdjacentHTML('beforebegin',voiceHTML());libBind();
  const vo=$('#vo');if(vo)vo.onchange=()=>{S.settings.voice=vo.checked;save();if(vo.checked)voiceLine({w:'ratna',t:'Suara dialog aktif. Selamat bermain!'});else voiceStop();};
  const vr=$('#vr');if(vr)vr.oninput=()=>{S.settings.vrate=vr.value/100;save();};const vv=$('#vv');if(vv)vv.oninput=()=>{S.settings.vvol=vv.value/100;save();};
  on('#vt',()=>{const was=S.settings.voice;S.settings.voice=true;voiceLine({w:'ratna',t:'Halo, '+S.name+'. Ini contoh suara dialog Phantasy: The Financial Pathways.'});setTimeout(()=>{voiceLine({w:'hartono',t:'Dan ini suara rekan kerjamu.'});S.settings.voice=was;},2600);}); // AIS-A0c: nama baru
  const wk=$('#wk');if(wk)wk.onchange=()=>{S.settings.walk=wk.checked;save();};};

/* ---------- 6. menu ke-15 (Simulasi) di lobi ---------- */
const _lobby40c=lobby;lobby=function(){const r=_lobby40c.apply(this,arguments);try{const g=document.querySelector('#panel .grid3');if(g&&!g.querySelector('[data-m40]')){g.insertAdjacentHTML('beforeend','<button class="hub" data-m40="sim"><b>🎮</b>Simulasi'+(S.flags.simSeen?'':' <span class="dot"></span>')+'</button>');on('[data-m40]',()=>MENUS.sim&&MENUS.sim());}}catch(e){}return r;};

/* ---------- 7. CSS ---------- */
(function css40(){const st=document.createElement('style');st.textContent=
 '.sgb{display:inline-flex;align-items:baseline;gap:2px;padding:1px 7px;border-radius:9px;background:color-mix(in srgb,var(--sc) 22%,#0b1638);border:1.5px solid var(--sc);color:var(--sc);font-weight:900;font-size:13px}.sgb i{font-style:normal;font-size:10.5px;color:#eef3ff;opacity:.85}'+
 '.sgbar i{background:linear-gradient(90deg,color-mix(in srgb,var(--sc) 55%,#fff),var(--sc))!important}.st40{padding:7px 0;border-bottom:1px dashed #2a3f86}'+
 '.rd40{animation:rd40 .9s cubic-bezier(.2,1.2,.4,1) both;transform-origin:50% 50%}@keyframes rd40{from{transform:scale(.2);opacity:0}}'+
 '.lib40{display:grid;gap:6px;max-height:52vh;overflow:auto}.libi{text-align:left;background:#0d1a45;border:1px solid #2f4699;border-radius:10px;padding:7px 9px;color:var(--ink);cursor:pointer}.libi:hover{border-color:#ffd765}'+
 '.libi .lc{display:inline-block;min-width:34px;text-align:center;font-size:10px;font-weight:900;background:#1f3a8a;border-radius:6px;padding:1px 4px;margin-right:6px}.libi .ls{font-size:10px;font-weight:800;color:var(--lc);border:1px solid var(--lc);border-radius:8px;padding:0 5px;margin-left:4px}'+
 '.pdfv{position:relative;margin-top:8px;background:#fff;border-radius:8px;overflow:hidden}.pdfv iframe{width:100%;height:62vh;border:0;display:block}.pdfmiss{padding:14px;background:#0d1a45}';
 document.head.appendChild(st);})();
/* ---------- 8. validasi patch v4.0: sengketa kepabeanan, perabot, katalog Kitab Aturan ---------- */
const _val40=v31ValidatePack;v31ValidatePack=function(p,E){const n0=E.length;_val40(p,E);const BCST=['inpbc','auditbc','kbrbc','banding'];
  (p.disputes||[]).forEach((d,i)=>{if(!d)return;const w='disputes['+i+'] ('+d.id+')';if(d.dom&&!['pajak','bc'].includes(d.dom))E.push(w+' dom harus "pajak" atau "bc"');
    if(d.dom==='bc'){const k=E.indexOf(w+' st tidak dikenal',n0);if(k>=0&&(d.st||[]).every(s=>BCST.includes(s)))E.splice(k,1);if(d.topic!=='kepabeanan')E.push(w+' sengketa kepabeanan wajib topic "kepabeanan"');if((d.st||[]).some(x=>!BCST.includes(x)))E.push(w+' tahap kepabeanan hanya inpbc/auditbc/kbrbc/banding');}else if((d.st||[]).some(x=>['inpbc','auditbc','kbrbc'].includes(x)))E.push(w+' tahap inpbc/auditbc/kbrbc hanya untuk dom "bc"');});
  const FC=Object.assign({},FCAT,p.furnCats||{});
  (p.furniture||[]).forEach((f,i)=>{const w='furniture['+i+'] ('+(f&&f.id)+')';if(!f||!/^fn_[a-z0-9_]{2,40}$/.test(f.id||''))return E.push('furniture['+i+'] id harus diawali "fn_"');if(!FC[f.cat])E.push(w+' cat tidak dikenal');if(!FR.includes(f.r))E.push(w+' r harus common…mythic');if(FR.indexOf(f.r)>=3&&f.p>0)E.push(w+' Epic ke atas wajib p = 0 (hanya dari event/quest/chain/trofi)');if(!f.n)E.push(w+' n wajib');});
  (p.library||[]).forEach((x,i)=>{if(!x||!x.id||!/^[a-z0-9-]+\.pdf$/.test(x.file||''))E.push('library['+i+'] file harus nama PDF huruf kecil (mis. pmk-72-2023.pdf)');if(x&&!['UU','PP','PMK','PER','KMK','SE','PERMA','LAIN'].includes(x.cat))E.push('library['+i+'] cat tidak dikenal');});
  if((p.furniture||p.library||p.furnCats||(p.disputes||[]).some(d=>d&&d.dom==='bc'))&&p.manifest&&cmpVer(p.manifest.minEngineVersion||'0.0.0','4.0.0')<0)E.push('manifest.minEngineVersion harus 4.0.0 bila memakai furniture/library/sengketa kepabeanan');};
