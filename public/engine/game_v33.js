/* ===================== v3.3 — stat segi 8 & naik otomatis, istirahat siang, penguasaan per ujian, sertifikasi vs akademik ===================== */

/* ---------- 1. STAT: 8 stat, naik otomatis ala Persona ---------- */
const STAT8=['ANL','TEL','KOM','KAR','INT','NET','STA','KPM'];
const STAT_INFO={ANL:['Analisis','petunjuk konsultasi (1/12), firasat sidang (1/15)','🧠'],TEL:['Ketelitian','cek ulang kepatuhan (1+1/20); ≥40: kepatuhan 1,5 jam','🔍'],KOM:['Komunikasi','kesabaran pemeriksa, kredibilitas sidang, afinitas','💬'],
  KAR:['Karisma','fee ×(1+KAR/200), peluang rekrut','✨'],INT:['Integritas','menekan konsekuensi tertunda; syarat saksi ahli','⚖️'],NET:['Jejaring','jumlah klien (owner), peluang rekrut','🤝'],STA:['Stamina','jam kerja (8+1/15), slot malam & istirahat siang','💪'],KPM:['Kepemimpinan','XP staf, peluang delegasi berhasil','🧭']};
const STAT_SRC={ANL:'konsultasi, kelas, belajar mandiri, buku, obrolan',TEL:'kepatuhan, belajar mandiri, mini-game',KOM:'pendampingan, sidang, obrolan, presentasi',KAR:'konsultasi tepat, seminar, lunch meeting',INT:'sidang, ujian profesi, quest etika',NET:'Karakter Penting, networking, seminar, makan siang',STA:'olahraga, istirahat, power nap, kerja harian',KPM:'delegasi, review draf, staf berkembang, mengajar'};
const STAT_RANKS=[[0,'Pemula'],[15,'Terampil'],[30,'Mahir'],[50,'Ahli'],[75,'Master'],[100,'Legenda']];
const statRank=v=>{let r=STAT_RANKS[0];for(const x of STAT_RANKS)if(v>=x[0])r=x;return r;};
const statNeed=v=>5+Math.floor(v/5);
let STQ={},STT=null,SLOTCTX=null;
function statGain(k,pts,quiet){if(!S||!S.stats||S.stats[k]==null||!(pts>0))return 0;S.sxp=S.sxp||{};let x=(S.sxp[k]||0)+pts*(1+0.1*tr('xp'));let up=0;
  while(x>=statNeed(S.stats[k])){x-=statNeed(S.stats[k]);S.stats[k]++;up++;}S.sxp[k]=Math.round(x*100)/100;
  if(up){STQ[k]=(STQ[k]||0)+up;if(!quiet)floater(k+' ▲ '+S.stats[k],'#7cf0c0');clearTimeout(STT);STT=setTimeout(()=>{const t=Object.entries(STQ).map(([a,u])=>STAT_INFO[a][2]+' '+STAT_INFO[a][0]+' +'+u).join(' · ');STQ={};if(t)toast('📈 Stat naik: '+t);},650);}return up;}
function gains(o,quiet){let up=0;for(const k in o)up+=statGain(k,o[k],quiet);return up;}
function radarSVG(vals,o){o=o||{};const n=STAT8.length,W=o.w||300,H=o.h||312,cx=W/2,cy=H/2,R=Math.min(W,H)/2-46;
  const max=o.max||Math.max(40,Math.ceil(Math.max(...STAT8.map(k=>vals[k]||0))/20)*20);const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];};
  let g='<defs><radialGradient id="rgv" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#ffe27a" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a59" stop-opacity=".35"/></radialGradient></defs>';
  g+='<polygon points="'+STAT8.map((k,i)=>pt(i,R+14).join(',')).join(' ')+'" fill="#0f1d4c" stroke="#3a56b8" stroke-width="2" transform="rotate(-3 '+cx+' '+cy+')"/>';
  for(let ring=4;ring>=1;ring--){const r=R*ring/4;g+='<polygon points="'+STAT8.map((k,i)=>pt(i,r).join(',')).join(' ')+'" fill="'+(ring%2?'rgba(79,209,255,.06)':'rgba(255,255,255,.02)')+'" stroke="rgba(159,176,221,.35)" stroke-width="1"/>';}
  STAT8.forEach((k,i)=>{const [x,y]=pt(i,R);g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(159,176,221,.3)"/>';});
  const pv=STAT8.map((k,i)=>pt(i,R*Math.max(0.04,Math.min(1,(vals[k]||0)/max))));
  g+='<polygon points="'+pv.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="url(#rgv)" stroke="#ffd65a" stroke-width="2.5" stroke-linejoin="round"/>';
  pv.forEach(p=>{g+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3.5" fill="#fff6cc" stroke="#f39c12"/>';});
  STAT8.forEach((k,i)=>{const [lx,ly]=pt(i,R+27);g+='<text x="'+lx.toFixed(1)+'" y="'+(ly-2).toFixed(1)+'" text-anchor="middle" font-size="12.5" font-weight="800" fill="#eef3ff">'+k+'</text><text x="'+lx.toFixed(1)+'" y="'+(ly+12).toFixed(1)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f6c445">'+(vals[k]||0)+'</text>';});
  g+='<text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle" font-size="10" fill="rgba(238,243,255,.55)">skala '+max+'</text>';
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:'+W+'px;display:block;margin:0 auto" role="img" aria-label="Diagram radar delapan stat">'+g+'</svg>';}
MENUS.stat=function(){sceneLobby('smile');const v={},b={};STAT8.forEach(k=>{v[k]=eff(k);b[k]=S.stats[k];});
  P('<div class="box"><h3><span>📊 Status · '+esc(S.name)+'</span><span class="mut">Lv '+S.level+'</span></h3>'+radarSVG(v)+'<div class="mut" style="text-align:center">Stat naik otomatis dari kegiatan yang relevan: bekerja, kelas, belajar mandiri, relasi, quest, olahraga, dan istirahat siang.</div></div>'+
    '<div class="box">'+STAT8.map(k=>{const i=STAT_INFO[k],need=statNeed(S.stats[k]),x=(S.sxp||{})[k]||0,rk=statRank(v[k]);
      return '<div style="padding:6px 0;border-bottom:1px dashed #2a3f86"><div class="row sp"><span><b>'+i[2]+' '+k+' '+v[k]+'</b> '+esc(i[0])+(v[k]!==b[k]?' <span class="mut">(dasar '+b[k]+')</span>':'')+'</span><span class="tag">'+rk[1]+'</span></div><div class="bar"><i style="width:'+Math.min(100,x/need*100)+'%"></i></div><div class="mut" style="font-size:11px">'+esc(i[1])+' · ke '+(S.stats[k]+1)+': '+(Math.round(x*10)/10)+'/'+need+'<br>Naik lewat: '+esc(STAT_SRC[k])+'</div></div>';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);};
function addXP(x){S.xp+=x;let up=0;while(S.xp>=xpNeed(S.level)){S.xp-=xpNeed(S.level);S.level++;up++;}if(up)STAT8.forEach(k=>statGain(k,up,true));return up;}
function taskGains(t,q){const qf={best:1,ok:0.7,risky:0.6,wrong:0.3}[q]||0.2;const gm=(0.5+qf)*(1+0.2*gI(t.grade||'C'));
  if(t.by){gains({KPM:2*gm,KOM:0.5},true);return;}
  const B={kepatuhan:{TEL:3,ANL:1,STA:0.5},konsultasi:{ANL:3,KOM:1,KAR:q==='best'?1.5:0.5,STA:0.5},pendampingan:{KOM:3,ANL:1.5,INT:1,STA:0.5},litigasi:{KOM:3,KAR:1.5,ANL:1.5,INT:1.5,STA:0.5}}[t.type]||{ANL:1};
  const o={};for(const k in B)o[k]=B[k]*gm;gains(o);}
function staffGain(st,x){x=Math.round(x*(spActive('jo')?1.5:1)*(1+(S?eff('KPM'):0)/120));st.xp+=x;let up=0;while(st.lv<5&&st.xp>=100*st.lv){st.xp-=100*st.lv;st.lv++;up++;for(const k in st.stats)st.stats[k]=Math.min(SCAP[st.grade],st.stats[k]+ri(1,3));st.salary=Math.round(SSAL[st.grade]*(1+0.1*(st.lv-1)));}
  if(S)statGain('KPM',x/50,true);return up;}
function staffChance(st,t){const k=t.type==='kepatuhan'?'TEL':'ANL';return clamp(0.35+st.stats[k]/100*0.6+0.08*(gI(st.grade)-gI(t.grade))+(t.type==='kepatuhan'&&spActive('maya')?0.1:0)+(S?eff('KPM'):0)/400,0.25,0.97);}
function learnMult(t){let m=1;const L=TOPICS[t].lvl;if(S.certs.brevetAB&&L==='A')m*=1.2;if(S.certs.brevetC&&L==='C')m*=1.2;if(S.certs.ca&&t==='akuntansi')m*=1.3;
  if(S.certs.acca&&(t==='akuntansi'||L==='C'))m*=1.2;if(S.certs.adit&&(L==='C'||t==='adv_global'))m*=1.5;if(S.certs.s2)m*=1.1;if(S.certs.sh&&(t==='kup_pp'||t==='etika'))m*=1.2;if(S.certs.jd&&L==='C')m*=1.1;if(S.certs.phd)m*=1.1;return m*(1+0.1*tr('km'));}
function finishTask(t,q,res){t.done=true;t.q=q;if(t.type==='pendampingan')S.buffs.patience=0;if(t.type==='litigasi')S.buffs.heart=0;if(t.partner)icGain(t.partner,15);CUR_TOPIC=null;
  try{taskGains(t,q);mstTaskHook(t,q);if(typeof questTaskHook==='function')questTaskHook(t,q);S.cnt.tasks=(S.cnt.tasks||0)+1;if(t.type==='litigasi'&&q==='best')S.cnt.win=(S.cnt.win||0)+1;}catch(e){console.warn(e);}checkAch();hud();save();}
(function wrapActs(){
  const rd=reviewDraft;reviewDraft=function(t){rd(t);gains({KPM:1.5,ANL:1},true);};
  const dl=delegate;delegate=function(t){const n=S.tasks.filter(x=>x.by).length;dl(t);if(S.tasks.filter(x=>x.by).length>n)gains({KPM:1.5},true);};
  const vq=v3Quiz;v3Quiz=function(cfg,done){const items=(cfg.items||[]).filter(Boolean);const gen=items.some(it=>it.kind==='gen');vq(cfg,(ok,n,ew)=>{try{S.cnt.quizOK=(S.cnt.quizOK||0)+ok;if(!cfg.noGain&&ok)gains(Object.assign({ANL:ok*1.1},gen?{TEL:ok*0.5}:{}),true);if(cfg.gain)gains(cfg.gain);}catch(e){}done&&done(ok,n,ew);});};
  const rq=runQuiz;runQuiz=function(cfg,done){rq(cfg,(score,order,ans)=>{try{const ok=order.filter((it,k)=>ans[k]===it.q.a).length;if(!cfg.noGain&&ok)gains({ANL:Math.min(12,ok*0.4),TEL:Math.min(6,ok*0.2)},true);}catch(e){}done(score,order,ans);});};
  const rm=runMini;runMini=function(g,done){rm(g,(sc,max,label)=>{try{gains({TEL:2,ANL:1,STA:0.5});if(typeof questMiniHook==='function')questMiniHook(g,sc);}catch(e){}done&&done(sc,max,label);});};
  const hg=hangout;hangout=function(id,lid){const x=icd(id);if(x&&x.hang!==S.day){gains({NET:2,KOM:1.5,KAR:0.5});S.cnt.hang=(S.cnt.hang||0)+1;}return hg(id,lid);};
})();

/* ---------- 2. ISTIRAHAT SIANG (indoor & outdoor) ---------- */
const lunchSlots=()=>1+(eff('STA')>=40?1:0);
function lunchLeft(){if(!S.lunch||S.lunch.day!==S.day)S.lunch={day:S.day,n:0};return Math.max(0,lunchSlots()-S.lunch.n);}
function useLunch(){lunchLeft();S.lunch.n++;S.cnt.lunch=(S.cnt.lunch||0)+1;}
function takeSlot(){if(SLOTCTX==='lunch')useLunch();else useSlot();}
function slotAvail(){return SLOTCTX==='lunch'?lunchLeft()>0:((S.phase==='malam'||S.phase==='libur')&&S.eve>0);}
const lunchBG=()=>room({wall:'#f1e3c8',floor:'#9b7b58',win:'big',desk:'table',deskX:80,deskY:244,props:['plant','frames']});
(function wrapDay(){
  const of=office;office=function(){if(S.phase==='kerja')SLOTCTX=null;of();const bh=$('#bHome');if(!bh||S.phase!=='kerja')return;const left=lunchLeft();
    bh.insertAdjacentHTML('beforebegin','<button class="btn" id="bLunch" style="width:100%;margin:0 0 6px" '+(left>0?'':'disabled')+'>🍱 Istirahat siang'+(left>0?' · '+left+' kegiatan':' · sudah')+'<br><span class="mut" style="font-size:11px">Tidak memakai jam kerja · indoor atau outdoor seperti malam</span></button>');on('#bLunch',lunchMenu);};
  const lb=lobby;lobby=function(){if(S&&S.phase==='kerja'){if(SLOTCTX==='lunch'&&lunchLeft()>0)return lunchMenu();SLOTCTX=null;return office();}SLOTCTX=null;lb();lobbyExtras();};
  const ind=indoor;indoor=function(){SLOTCTX=null;ind();const b=document.querySelector('#panel [data-a="self"]');if(b)b.innerHTML='<b>📝</b>Belajar mandiri<br><span class="mut">Pilih ujian & materi · penguasaan naik menuju syarat ujian</span>';};
})();
function lunchMenu(){if(lunchLeft()<=0){SLOTCTX=null;return office();}SLOTCTX='lunch';setMusic('lobby');setVeh(false);setBg(lunchBG());setChars([]);hud();const dow=dp(S.day).dow;
  const ics=[...ICS.values()].filter(ic=>(S.icd[ic.id]||{}).met&&ic.days.includes(dow));
  P('<div class="box"><h3><span>🍱 Istirahat siang</span><span class="mut">'+lunchLeft()+' kegiatan · '+statChip('STA','≥40: 2 kegiatan')+'</span></h3><div class="mut">Satu jam istirahat. Jam kerjamu ('+S.hours.toFixed(1)+' jam) tidak berkurang.</div>'+
    '<div class="row" style="margin-top:8px"><button class="btn big" id="lIn" style="flex:1">🏢 Indoor<br><span class="mut" style="font-size:11px">pantry, belajar kilat, power nap</span></button><button class="btn gold big" id="lOut" style="flex:1">🍜 Outdoor<br><span style="font-size:11px">makan siang, relasi, quest</span></button></div>'+
    (ics.length?'<div class="mut" style="margin-top:8px">Bisa diajak makan siang hari ini: '+ics.map(ic=>esc(ic.n.split(' ')[0])).join(', ')+'</div>':'<div class="mut" style="margin-top:8px">Karakter Penting yang sudah kamu kenal bisa diajak makan siang pada hari mereka luang.</div>')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali bekerja</button>');
  on('#bk',()=>{SLOTCTX=null;office();});on('#lIn',lunchIndoor);on('#lOut',lunchOutdoor);}
function lunchIndoor(){const unc=Object.keys(S.unclear).filter(id=>FACTS.get(id)).length;
  const A=[['pantry','☕','Ngobrol di pantry','KOM & NET naik · kadang ada permintaan bantuan'],['nap','😴','Power nap 20 menit','+0,5 jam kerja sore ini · STA naik'],['study','📝','Belajar kilat','2 soal belajar mandiri · penguasaan naik'],['news','📰','Baca berita pajak terbaru','2 fakta aturan baru · jadi clue'],['notes','🔁','Review catatan',unc?unc+' fakta perlu direview':'Belum ada catatan',!unc]];
  P('<div class="box"><h3><span>🏢 Istirahat di kantor</span><span class="mut">'+lunchLeft()+' kegiatan</span></h3>'+A.map(a=>'<button class="opt" data-l="'+a[0]+'" '+(a[4]?'disabled style="opacity:.5"':'')+'><b>'+a[1]+'</b>'+esc(a[2])+'<br><span class="mut">'+esc(a[3])+'</span></button>').join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lunchMenu);on('[data-l]',e=>lunchAct(e.dataset.l));}
function lunchOutdoor(){const dow=dp(S.day).dow;const gi=Math.max(0,pGradeRaw());const ics=[...ICS.values()].filter(ic=>(S.icd[ic.id]||{}).met&&ic.days.includes(dow));const cost=3e5*(1+gi);const na=(S.rq&&S.rq.active||[]).length,no=(S.rq&&S.rq.offers||[]).length;
  P('<div class="box"><h3><span>🍜 Makan siang di luar</span><span class="mut">'+lunchLeft()+' kegiatan</span></h3>'+
    (ics.length?ics.map(ic=>{const x=icd(ic.id);return '<button class="opt" data-h="'+ic.id+'" '+(x.lunch===S.day?'disabled style="opacity:.5"':'')+'><b>💞</b>Makan siang dengan '+esc(ic.n.split(' ')[0])+'<br><span class="mut">2 pertanyaan santai · afinitas '+x.aff+'/100</span></button>';}).join(''):'<div class="mut">Belum ada Karakter Penting yang luang siang ini.</div>')+
    '<button class="opt" data-l="client"><b>🤝</b>Lunch meeting calon klien<br><span class="mut">'+fmtRp(cost)+' · NET, KAR, reputasi'+(S.track==='own'?' · peluang klien baru':' · KPI +2')+'</span></button>'+
    '<button class="opt" data-l="quest"><b>📜</b>Cek papan quest<br><span class="mut">'+na+' aktif · '+no+' tawaran</span></button>'+
    '<button class="opt" data-l="shop"><b>🛍️</b>Belanja cepat<br><span class="mut">Tidak memakai kegiatan</span></button></div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lunchMenu);on('[data-h]',e=>lunchHang(e.dataset.h));on('[data-l]',e=>lunchAct(e.dataset.l));}
function lunchAct(a){const gi=Math.max(0,pGradeRaw());
  if(a==='shop')return MENUS.shop('use',()=>{SLOTCTX='lunch';lunchMenu();});
  if(a==='quest')return MENUS.quest();
  if(a==='study')return selfStudyMenu();
  if(lunchLeft()<=0)return lunchMenu();
  if(a==='nap'){useLunch();S.hours+=0.5;gains({STA:2});toast('😴 Segar kembali: +0,5 jam kerja');save();return lunchMenu();}
  if(a==='notes'){useLunch();return reviewNotes();}
  if(a==='client'){const c=3e5*(1+gi);if(S.money<c)return toast('Uang kurang');S.money-=c;useLunch();gains({NET:3,KAR:1.5,KOM:1});S.rep++;let msg='🤝 Reputasi +1';
    if(S.track==='own'&&Math.random()<0.4){const t=makeTask('konsultasi');if(t){t.title='🍜 '+t.title;t.due=S.day+2;S.tasks.push(t);msg+=' · klien baru masuk inbox';}}else if(S.track==='emp'){S.kpi+=2;msg+=' · KPI +2';}
    toast(msg);save();return lunchMenu();}
  if(a==='pantry'){useLunch();const who=S.track==='emp'?(S.rank<4?'ratna':'hartono'):'me';setBg(lunchBG());setChars([{w:who==='me'?'ratna':who,ex:'smile'}]);gains({KOM:2,NET:1});
    const offer=typeof rqMaybeOffer==='function'&&Math.random()<0.35?rqMaybeOffer('pantry',true):null;
    if(offer){save();return phoneOffers(()=>lunchMenu());}
    const f=pick(factPool().filter(x=>!S.clues[x.id]).slice(0,30))||pick(factPool());
    return say([{w:who==='me'?'ratna':who,ex:'talk',t:pick(['Eh, kamu sudah dengar soal ini?','Sambil ngopi, coba jawab ini.','Tadi klien tanya hal menarik, menurutmu bagaimana?'])}],()=>v3Quiz({title:'Obrolan pantry',items:[f].filter(Boolean),penalty:false},()=>{save();lunchMenu();}));}
  if(a==='news'){useLunch();setMusic('study');const fresh=[...FACTS.values()].filter(f=>/^(PMK|PP) (44|55)\/2026|^PP (34\/2017|9\/2022)|^Kode Etik/.test(f.src)&&!S.clues[f.id]);const pool=fresh.length>=2?fresh:factPool();
    return v3Quiz({title:'Berita pajak hari ini',sub:'Aturan terbaru',items:shuffle(pool.slice()).slice(0,2),penalty:false},()=>{save();lunchMenu();});}}
function lunchHang(id){const ic=ICS.get(id),x=icd(id);if(!ic||x.lunch===S.day)return toast('Sudah makan siang bersama hari ini');if(lunchLeft()<=0)return lunchMenu();useLunch();x.lunch=S.day;setBg(lunchBG());setChars([{w:id,ex:'smile'}]);
  say([{w:id,ex:'talk',t:pick(['Pas banget, aku juga lagi cari makan siang.','Warung soto di belakang kantormu enak lho.','Sambil makan, aku punya pertanyaan buatmu.','Siang ini aku traktir es teh. Tapi jawab dulu ya.'])}],()=>{const items=icItems(ic).slice(0,2);
    v3Quiz({title:'Makan siang dengan '+ic.n.split(' ')[0],items},(ok,n,ew)=>{const gain=Math.max(0,Math.round((1+2*ok)*affMult())-2*ew);addAff(id,gain);icGain(id,6);gains({NET:2,KOM:1});addXP(2+ok);save();toast('💞 '+ic.n.split(' ')[0]+' +'+gain);lunchMenu();});});}

/* ---------- 3. PROGRAM: soft skill, sertifikasi profesional, pendidikan akademis, kursus persiapan ---------- */
const KP_IC={raka:1,nadia:1,bima:1,ayu:1,dewi:1,hendra:1,yusuf:0,clara:0};
(function restructurePrograms(){const P=PROGRAMS;const set=(id,o)=>{const p=P.find(x=>x.id===id);if(p){Object.assign(p,o);CERT_NAME[id]=p.n;CERT_GRADE[id]=p.g;}return p;};
  const add=(o,after)=>{if(P.some(x=>x.id===o.id))return;const i=P.findIndex(x=>x.id===after);P.splice(i<0?P.length:i+1,0,o);CERT_GRADE[o.id]=o.g;CERT_NAME[o.id]=o.n;};
  set('speak',{cat:'soft'});set('nego',{cat:'soft',n:'Negotiation Skill',eff:{KAR:4,KOM:2},perk:'Negosiasi & persuasi: fee dan peluang rekrut naik lewat KAR'});
  set('excel',{cat:'soft',hidden:true,n:'Excel & Data Analytics (program lama)'});
  add({id:'write',n:'Business & Legal Writing',g:'C',cost:3.5e6,eff:{TEL:3,KOM:3},perk:'Memo, opini, dan surat keberatan yang rapi: TEL & KOM naik',lect:'dosen_f',cat:'soft'},'nego');
  add({id:'critical',n:'Critical Thinking & Problem Solving',g:'C',cost:4e6,eff:{ANL:4,TEL:2},perk:'Analisis kasus lebih tajam: ANL naik',lect:'dosen_m',cat:'soft'},'write');
  add({id:'eq',n:'Emotional Intelligence & Stress Management',g:'C',cost:3.5e6,eff:{STA:3,KOM:2,INT:1},perk:'Tenang di bawah tekanan: STA, KOM, INT naik',lect:'dosen_f',cat:'soft'},'critical');
  add({id:'client',n:'Client Relationship & Business Development',g:'B',cost:6e6,eff:{NET:4,KAR:3},perk:'Relasi klien yang etis: NET & KAR naik',lect:'dosen_m',cat:'soft'},'eq');
  add({id:'lead',n:'Leadership & People Management',g:'B',cost:7e6,eff:{KPM:5,KOM:2},perk:'Memimpin tim: KPM naik (XP staf & peluang delegasi)',lect:'dosen_f',cat:'soft'},'client');
  ['brevetAB','brevetC','cafb','cpma','ca','cpaid','acca','cgma','adit'].forEach(id=>set(id,{cat:'prof'}));
  set('cfa',{cat:'prof',hidden:true,n:'CFA Charterholder',perk:'Gelar CFA: biaya transaksi investasi −50%'});
  add({id:'cfa1',n:'CFA Level I',g:'A',cost:30e6,eff:{ANL:3},perk:'Etika, kuantitatif, laporan keuangan, dan instrumen investasi',lect:'dosen_m',cat:'prof'},'cgma');
  add({id:'cfa2',n:'CFA Level II',g:'S',cost:35e6,eff:{ANL:3},perk:'Valuasi ekuitas, obligasi, dan derivatif',req:s=>!!s.certs.cfa1,reqT:'Lulus CFA Level I',lect:'dosen_m',cat:'prof'},'cfa1');
  add({id:'cfa3',n:'CFA Level III',g:'S',cost:40e6,eff:{ANL:3,KAR:2},perk:'Manajemen portofolio; lulus = gelar CFA (biaya transaksi investasi −50%)',req:s=>!!s.certs.cfa2,reqT:'Lulus CFA Level II',lect:'dosen_m',cat:'prof'},'cfa2');
  ['s2','llm','s3'].forEach(id=>set(id,{cat:'acad'}));
  add({id:'sh',n:'S1 Sarjana Hukum (S.H.)',g:'B',cost:60e6,eff:{ANL:3,KOM:3,INT:2},perk:'Gelar S.H.: penguasaan KUP & etika ×1,2',lect:'dosen_m',cat:'acad'},'brevetC');
  add({id:'jd',n:'Juris Doctor (J.D.), Amerika Serikat',g:'S',cost:900e6,eff:{ANL:8,KOM:6,KAR:4},perk:'Gelar J.D.: hukum & pajak AS; penguasaan topik internasional ×1,1',lect:'dosen_f',cat:'acad'},'llm');
  add({id:'phd',n:'Ph.D. in Taxation (luar negeri)',g:'SS',cost:1.2e9,eff:{ANL:12,KOM:4,KAR:6},perk:'Gelar Ph.D.: semua topik ×1,1; fee saksi ahli ×2',req:s=>!!(s.certs.s2||s.certs.llm||s.certs.jd),reqT:'S2, LL.M., atau J.D.',lect:'dosen_m',cat:'acad'},'s3');
  add({id:'kukpA',n:'Kursus Persiapan UKP A',g:'C',cost:2.5e6,eff:{ANL:1,TEL:1},perk:'Penguasaan materi UKP A',lect:'dosen_f',cat:'prep',prep:'ukpA'},'s3');
  add({id:'kukpB',n:'Kursus Persiapan UKP B',g:'B',cost:3.5e6,eff:{ANL:1,TEL:1},perk:'Penguasaan materi UKP B',lect:'dosen_m',cat:'prep',prep:'ukpB'},'kukpA');
  add({id:'kukpC',n:'Kursus Persiapan UKP C',g:'A',cost:5e6,eff:{ANL:2},perk:'Penguasaan materi UKP C',lect:'dosen_f',cat:'prep',prep:'ukpC'},'kukpB');
  add({id:'kasos',n:'Kursus Persiapan Ujian Profesi Konsultan Pajak',g:'C',cost:2e6,eff:{INT:1},perk:'Kode Etik, PMK 55/2026, PMK 44/2026',lect:'dosen_m',cat:'prep',prep:'asosiasi'},'kukpC');
  add({id:'kkuasa',n:'Kursus Persiapan Izin Kuasa Hukum',g:'B',cost:3e6,eff:{KOM:1},perk:'Sengketa & hukum acara Pengadilan Pajak',lect:'dosen_f',cat:'prep',prep:'kuasa'},'kasos');
  const ci=CERT_PROGS.indexOf('cfa');if(ci>=0)CERT_PROGS.splice(ci,1);['cfa1','cfa2','cfa3'].forEach(id=>{if(!CERT_PROGS.includes(id))CERT_PROGS.push(id);});
  Object.assign(CERT_TOPICS,{cfa1:['akuntansi'],cfa2:['akuntansi'],cfa3:['akuntansi']});
  Object.assign(PROG_TOPICS,{write:null,critical:null,eq:null,client:null,lead:null,cfa1:['akuntansi'],cfa2:['akuntansi'],cfa3:['akuntansi'],sh:['kup_pp','etika'],jd:['pajak_intl'],phd:['adv_global','kup_pp'],kukpA:LVL_TOPICS.A,kukpB:LVL_TOPICS.B,kukpC:LVL_TOPICS.C,kasos:['etika','kup_pp'],kkuasa:['kup_pp']});
  const ea=EXAMS.find(e=>e.id==='asosiasi');if(ea){ea.n='Ujian Profesi Konsultan Pajak (Asosiasi)';ea.req=s=>!!(s.certs.ukpA||s.certs.ukpB||s.certs.ukpC);ea.reqT='Lulus UKP tingkat apa pun (SKK)';CERT_NAME.asosiasi=ea.n;}
  const ek=EXAMS.find(e=>e.id==='kuasa');if(ek){ek.reqT='UKP B atau C';}
  Object.assign(SUBJ,{hukum:'Ilmu Hukum',uslaw:'Hukum Amerika Serikat',riset:'Riset & Kebijakan Pajak',kodeetik:'Kode Etik Konsultan Pajak',izinkp:'Perizinan Konsultan Pajak',kuasa:'Kuasa Wajib Pajak'});
  const U=L=>LVL_TOPICS[L].map(t=>({k:t,n:TOPICS[t].n,s:'pajak',t:[t]}));
  Object.assign(SYLLABUS,{
    write:[{n:'Memo & opini pajak',s:'soft'},{n:'Surat ke otoritas & keberatan',s:'soft'}],
    critical:[{n:'Struktur masalah (MECE)',s:'soft'},{n:'Bias & kesalahan berpikir',s:'soft'}],
    eq:[{n:'Kesadaran & pengendalian diri',s:'soft'},{n:'Empati & manajemen stres',s:'soft'}],
    client:[{n:'Perikatan & lingkup jasa',s:'soft'},{n:'Pengembangan klien yang etis',s:'soft'}],
    lead:[{n:'Gaya kepemimpinan & delegasi',s:'soft'},{n:'Tim & prioritas',s:'soft'}],
    cfa1:[{n:'Etika & Standar Profesional',s:'invest',t:['etika']},{n:'Metode Kuantitatif & Ekonomi',s:['ekon','mankeu']},{n:'Analisis Laporan Keuangan',s:'akkeu'},{n:'Ekuitas & Pendapatan Tetap',s:'invest'}],
    cfa2:[{n:'Valuasi Ekuitas',s:'invest'},{n:'Pendapatan Tetap & Derivatif',s:'invest'},{n:'Analisis Laporan Keuangan Lanjutan',s:'akkeu'},{n:'Keuangan Korporat',s:'mankeu'}],
    cfa3:[{n:'Manajemen Portofolio',s:'invest'},{n:'Evaluasi Kinerja & GIPS',s:'invest'},{n:'Perilaku & Etika Investor',s:['invest','etika']}],
    sh:[{n:'Pengantar Ilmu Hukum & Peraturan',s:'hukum'},{n:'Hukum Perdata & Bisnis',s:['hukum','hukbis']},{n:'Hukum Pajak & Pidana Pajak',s:'hukum',t:['kup_pp']},{n:'Hukum Acara & Pengadilan Pajak',s:'hukum',t:['kup_pp']}],
    jd:[{n:'Contracts & Torts',s:'uslaw'},{n:'Constitutional Law & Civil Procedure',s:'uslaw'},{n:'Federal Income Taxation',s:'uslaw'},{n:'Corporations & Professional Responsibility',s:'uslaw'}],
    phd:[{n:'Metodologi Riset & Statistik',s:'riset'},{n:'Ekonometrika Kausal',s:'riset'},{n:'Teori Kebijakan Pajak',s:'riset',t:['adv_global']},{n:'Keuangan Publik',s:['riset','ekon']}],
    kukpA:U('A'),kukpB:U('B'),kukpC:U('C'),
    kasos:[{k:'kodeetik',n:'Kode Etik Konsultan Pajak',s:'kodeetik'},{k:'izinkp',n:'Perizinan & kewajiban Konsultan Pajak (PMK 55/2026)',s:'izinkp'},{k:'kuasa',n:'Kuasa Wajib Pajak (PMK 44/2026)',s:'kuasa'},{k:'praktik',n:'Etika praktik & KUP',s:'pajak',t:['etika','kup_pp']}],
    kkuasa:[{k:'sengketa',n:'Keberatan, banding & gugatan',s:'pajak',t:['kup_pp']},{k:'acara',n:'Hukum acara Pengadilan Pajak',s:'hukum'},{k:'etik',n:'Etika kuasa & kode etik',s:'kodeetik',t:['etika']}]});
  delete SYLLABUS.excel;delete SYLLABUS.cfa;
  for(const id in SYLLABUS){const seen=new Set();SYLLABUS[id].forEach(sb=>{if(!sb.k){let k=slug(sb.n),j=2;while(seen.has(k))k=slug(sb.n)+'-'+j++;sb.k=k;}seen.add(sb.k);});}
})();
function slug(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,28)||'m';}
const progCost=id=>(PROGRAMS.find(p=>p.id===id)||{cost:0}).cost;
const PREP_OF={ukpA:'kukpA',ukpB:'kukpB',ukpC:'kukpC',asosiasi:'kasos',kuasa:'kkuasa'};
function isExpert(f){const has=a=>a.some(c=>S.certs[c]);
  if(f.subj==='hukum')return has(['sh','jd','s3']);if(f.subj==='uslaw')return has(['jd']);if(f.subj==='riset')return has(['phd','s3']);if(f.subj==='invest')return has(['cfa','cfa1','cfa2','cfa3'])&&pGradeRaw()>=gI(f.g);
  if(f.topic==='bisnis')return ['cafb','ca','cpaid','acca','cgma','cpma','cfa','cfa1','cfa2','cfa3'].some(c=>S.certs[c]&&gI(CERT_GRADE[c])>=gI(f.g));
  const L=(TOPICS[f.topic]||{}).lvl;if(pGradeRaw()>=gI(f.g))return true;if(S.certs.ukpC)return true;if(S.certs.ukpB&&(L==='A'||L==='B'))return true;if(S.certs.ukpA&&L==='A')return true;if(S.certs.adit&&['pajak_intl','adv_global','pph_badan_intl'].includes(f.topic))return true;return false;}

/* ---------- 4. PENGUASAAN MATERI per ujian & per cakupan ---------- */
const MST_REQ={C:35,B:40,A:45,S:50,SS:55};
const UKP_DEPTH={A:{maxG:2,minG:0},B:{maxG:3,minG:1},C:{maxG:4,minG:2}};
const ASOS_SYL=()=>SYLLABUS.kasos,KUASA_SYL=()=>SYLLABUS.kkuasa;
function trackOf(id){if(/^ukp[ABC]$/.test(id)){const L=id[3];return{id,n:CERT_NAME[id],g:CERT_GRADE[id],cat:'izin',ukp:L,subj:LVL_TOPICS[L].map(t=>({k:t,n:TOPICS[t].n+' ('+L+')',s:'pajak',t:[t]})),passed:!!S.certs[id]};}
  if(id==='asosiasi')return{id,n:CERT_NAME[id],g:CERT_GRADE[id],cat:'izin',subj:ASOS_SYL(),passed:!!S.certs[id]};
  if(id==='kuasa')return{id,n:CERT_NAME[id],g:CERT_GRADE[id],cat:'izin',subj:KUASA_SYL(),passed:!!S.certs[id]};
  const p=PROGRAMS.find(x=>x.id===id);if(!p)return null;if(p.prep)return trackOf(p.prep);const syl=SYLLABUS[id];if(!syl)return null;
  return{id,n:p.n,g:p.g,cat:p.cat||'prof',subj:syl,prog:id,passed:!!S.certs[id]};}
const mKey=(t,k)=>t+':'+k;
const mGet=(t,k)=>((S&&S.mst)||{})[mKey(t,k)]||0;
let MSPILL=false;
function mGain(t,k,d){S.mst=S.mst||{};const key=mKey(t,k);const v=S.mst[key]||0;const nv=d>0?v+d*(1-v/125):v+d;S.mst[key]=Math.round(clamp(nv,0,100)*10)/10;
  if(/^ukp[ABC]$/.test(t)&&!MSPILL&&d>0){MSPILL=true;const sp={A:[['ukpB',0.25]],B:[['ukpA',0.6],['ukpC',0.25]],C:[['ukpB',0.6],['ukpA',0.4]]}[t[3]];sp.forEach(([t2,f])=>{if(LVL_TOPICS[t2[3]].includes(k))mGain(t2,k,d*f);});MSPILL=false;}
  return S.mst[key]-v;}
function mstStatus(id){const tk=trackOf(id);if(!tk)return{ok:true,rows:[],req:0,min:100,avg:100,ready:0};const req=MST_REQ[tk.g]||40;const rows=tk.subj.map(sb=>({k:sb.k,n:sb.n,v:mGet(id,sb.k)}));
  const min=rows.length?Math.min(...rows.map(r=>r.v)):100,avg=rows.length?rows.reduce((a,r)=>a+r.v,0)/rows.length:100;return{ok:rows.every(r=>r.v>=req),rows,req,min,avg,ready:rows.filter(r=>r.v>=req).length};}
const mstOK=id=>mstStatus(id).ok;
function mstLine(id){const st=mstStatus(id);return '<div class="mut" style="margin-top:3px">📊 Penguasaan materi: '+st.ready+'/'+st.rows.length+' siap · terendah '+Math.round(st.min)+' / syarat '+st.req+(st.ok?' <b style="color:var(--green)">✔ siap ujian</b>':'')+'</div><div class="bar"><i style="width:'+Math.min(100,st.min/st.req*100)+'%;'+(st.ok?'background:var(--green)':'')+'"></i></div>';}
function subjPool(tid,sb){const tk=trackOf(tid);
  if(tk&&tk.ukp){const d=UKP_DEPTH[tk.ukp];let tp=tplPool({topics:sb.t,maxG:d.maxG,noEtc:true});const deep=tp.filter(x=>gI(x.g)>=d.minG);if(deep.length>=2)tp=deep;
    let fs=[...FACTS.values()].filter(f=>sb.t.includes(f.topic)&&gI(f.g)<=d.maxG);const tg=fs.filter(f=>(f.tags||[]).includes(tid));if(tg.length>=3)fs=tg.concat(shuffle(fs.filter(f=>!tg.includes(f))).slice(0,12));return{tpls:tp,facts:fs,tv:[]};}
  const pr=tk&&tk.prog?PROGRAMS.find(p=>p.id===tk.prog):null;const maxG=Math.min(4,gI(tk?tk.g:'B')+1);const P=sylPools(sb,maxG,pr);return{tpls:P.tpls,facts:P.facts,tv:P.tv};}
function subjItems(tid,sb,n){const P=subjPool(tid,sb);const out=[];const nt=Math.min(P.tpls.length,Math.ceil(n*0.5));
  for(let i=0;i<nt*4&&out.filter(o=>o.kind==='gen').length<nt;i++){const t=pickTpl(P.tpls.filter(x=>!out.some(o=>o.tpl===x.id)),2)||pick(P.tpls);const c=t&&genCase(t);if(c)out.push(caseItem(c));}
  const fs=shuffle(P.facts.slice());for(const f of fs.filter(x=>!S.clues[x.id]).concat(fs)){if(out.length>=n)break;if(!out.includes(f))out.push(f);}
  for(const t of shuffle(P.tv.slice())){if(out.length>=n)break;const pr=PROGRAMS.find(p=>p.id===t.program)||{id:t.program,g:'C',n:t.program};out.push(tvItem(t,pr));}
  for(let g=0;out.length<n&&P.tpls.length&&g<n*3;g++){const c=genCase(pick(P.tpls));if(c)out.push(caseItem(c));}
  return shuffle(out).slice(0,n);}
function mstTaskHook(t,q){const tp=taskTopic(t);if(!tp)return;const L=['A','A','B','C','C'][gI(t.grade||'C')];if(!LVL_TOPICS[L].includes(tp))return;const qf={best:1,ok:0.7,risky:0.5,wrong:0.2}[q]||0;if(qf>0)mGain('ukp'+L,tp,qf*2.5);}
function enrolledIn(id){return !!(S.study&&(S.study.id===id||((PROGRAMS.find(p=>p.id===S.study.id)||{}).prep===id)));}
function selfStudyMenu(o){o=o||{};const quick=SLOTCTX==='lunch';sceneClass(quick?'Belajar kilat':'Belajar mandiri');setChars([]);
  const groups=[['izin','📜 UKP & izin',['ukpA','ukpB','ukpC','asosiasi','kuasa']],['prof','🏅 Sertifikasi',PROGRAMS.filter(p=>p.cat==='prof'&&!p.hidden).map(p=>p.id)],['acad','🎓 Akademis',PROGRAMS.filter(p=>p.cat==='acad'&&!p.hidden).map(p=>p.id)],['soft','🗣️ Soft skill',PROGRAMS.filter(p=>p.cat==='soft'&&!p.hidden).map(p=>p.id)]];
  const tab=o.tab||S.flags.sstab||'izin';S.flags.sstab=tab;const g=groups.find(x=>x[0]===tab)||groups[0];
  const row=id=>{const tk=trackOf(id);if(!tk)return'';const st=mstStatus(id);
    if(tk.passed)return '<div class="item" style="opacity:.75"><div class="row sp"><b>🔒 '+esc(tk.n)+'</b>'+gBadge(tk.g)+'</div><div class="mut">Sudah lulus — belajar mandiri untuk ujian ini terkunci.</div></div>';
    const avail=(tk.cat!=='acad'&&tk.cat!=='soft')||enrolledIn(id);
    return '<button class="opt" data-tk="'+id+'" '+(avail?'':'disabled style="opacity:.55"')+'><b>'+(st.ok?'✅':'📘')+'</b>'+esc(tk.n)+' '+gBadge(tk.g)+'<br><span class="mut">'+st.ready+'/'+st.rows.length+' materi siap · terendah '+Math.round(st.min)+' / syarat '+st.req+(avail?'':' · daftar programnya dulu')+'</span><div class="bar" style="margin-top:4px"><i style="width:'+Math.min(100,st.min/st.req*100)+'%;'+(st.ok?'background:var(--green)':'')+'"></i></div></button>';};
  P('<div class="box"><h3><span>📝 '+(quick?'Belajar kilat':'Belajar mandiri')+'</span><span class="mut">'+(quick?'2 soal · '+lunchLeft()+' kegiatan':'4 soal · 1 slot · '+S.eve+' slot')+'</span></h3><div class="mut">Pilih ujian, lalu materinya. Setiap materi harus mencapai syarat penguasaan sebelum ujian bisa diikuti. Ujian yang sudah lulus terkunci otomatis.</div><div class="row wrap" style="margin-top:6px">'+groups.map(x=>'<span class="pill '+(g[0]===x[0]?'on':'')+'" data-g="'+x[0]+'">'+x[1]+'</span>').join('')+'</div>'+g[2].map(row).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',()=>quick?lunchMenu():(S.phase==='malam'||S.phase==='libur')?indoor():MENUS.edu());on('[data-g]',e=>selfStudyMenu({tab:e.dataset.g}));on('[data-tk]',e=>selfStudySubj(e.dataset.tk));}
function selfStudySubj(tid){const tk=trackOf(tid);if(!tk)return;const st=mstStatus(tid);const quick=SLOTCTX==='lunch';if(tk.passed)return toast('Sudah lulus');sceneClass(tk.n);
  P('<div class="box"><h3><span>'+esc(tk.n)+'</span>'+gBadge(tk.g)+'</h3><div class="mut">Syarat ujian: setiap materi ≥ '+st.req+'. '+(quick?'Belajar kilat: 2 soal.':'Satu sesi: 4 soal (1 slot malam/akhir pekan).')+(enrolledIn(tid)?' Kelas yang sedang berjalan juga menambah penguasaan.':'')+'</div>'+
    tk.subj.map(sb=>{const v=mGet(tid,sb.k);return '<button class="opt" data-sb="'+esc(sb.k)+'"><b>'+(v>=st.req?'✅':'📖')+'</b>'+esc(sb.n)+'<br><span class="mut">Penguasaan '+Math.round(v)+' / '+st.req+'</span><div class="bar" style="margin-top:4px"><i style="width:'+Math.min(100,v)+'%;'+(v>=st.req?'background:var(--green)':'')+'"></i></div></button>';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',()=>selfStudyMenu({tab:tk.cat==='izin'?'izin':tk.cat}));on('[data-sb]',e=>runSelfStudy(tid,e.dataset.sb));}
function runSelfStudy(tid,k){const tk=trackOf(tid);const sb=tk&&tk.subj.find(x=>x.k===k);if(!sb)return;const quick=SLOTCTX==='lunch';if(!slotAvail())return toast(quick?'Waktu istirahat habis':'Belajar mandiri memakai slot malam/akhir pekan');
  const items=subjItems(tid,sb,quick?2:4);if(!items.length)return toast('Materi ini belum tersedia');takeSlot();setMusic('study');sceneClass('BELAJAR: '+sb.n.toUpperCase());
  v3Quiz({title:(quick?'Belajar kilat · ':'Belajar mandiri · ')+tk.n,sub:sb.n,items,penalty:false},(ok,n)=>{const before=mGet(tid,k);mGain(tid,k,ok*7-(n-ok)*1.5);if(tk.ukp)sb.t.forEach(t=>addKM(t,ok/Math.max(1,n)));
    S.cnt.self=(S.cnt.self||0)+1;if(isSat()){S.cnt.sat=S.cnt.sat&&S.cnt.sat.d===S.day?{d:S.day,n:S.cnt.sat.n+1}:{d:S.day,n:1};}if(typeof questSelfHook==='function')questSelfHook();addXP(4+ok*2);gains({TEL:1},true);save();
    const d=Math.round((mGet(tid,k)-before)*10)/10;const st=mstStatus(tid);
    modal('<h3>📝 '+esc(sb.n)+'</h3><p>Benar '+ok+'/'+n+' · penguasaan '+(d>=0?'+':'')+d+' → <b>'+Math.round(mGet(tid,k))+'</b> / '+st.req+'</p>'+(st.ok?'<p style="color:var(--green)">✅ Semua materi '+esc(tk.n)+' sudah memenuhi syarat ujian.</p>':'<p class="mut">'+st.ready+'/'+st.rows.length+' materi siap.</p>')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');
    on('#ok',()=>{closeModal();if(quick)return lunchMenu();if(S.eve>0)return selfStudySubj(tid);lobby();});});}
function trackExam(tid,n){const tk=trackOf(tid);const out=[],seen=new Set();const add=q=>{if(!q||out.length>=n)return false;const key=(q.sc||'')+'|'+q.q+'|'+q.o.join('/');if(seen.has(key))return false;seen.add(key);out.push(q);return true;};
  const per=tk.subj.map((_,i)=>Math.floor(n/tk.subj.length)+(i<n%tk.subj.length?1:0));
  tk.subj.forEach((sb,i)=>{const P=subjPool(tid,sb);let k=0;const want=per[i];const inc=q=>{if(k<want&&add(q)){k++;return true;}return false;};
    shuffle(P.facts.slice()).slice(0,Math.ceil(want*0.5)).forEach(f=>inc(factQ(f)));const cnt={};let g=0;
    while(k<want&&P.tpls.length&&g++<want*8){const least=Math.min(...P.tpls.map(t=>cnt[t.id]||0));const tp=pick(P.tpls.filter(t=>(cnt[t.id]||0)===least));cnt[tp.id]=(cnt[tp.id]||0)+1;const c=genCase(tp);if(c)inc(genExamQ(c));}
    shuffle(P.facts.slice()).forEach(f=>inc(factQ(f)));});
  for(let i=0;out.length<n&&i<n*4;i++){const sb=pick(tk.subj);const P=subjPool(tid,sb);if(P.tpls.length&&Math.random()<.6){const c=genCase(pick(P.tpls));if(c)add(genExamQ(c));}else if(P.facts.length)add(factQ(pick(P.facts)));}
  return shuffle(out).slice(0,n);}

/* ---------- 5. UJIAN: gerbang penguasaan, UKP langsung B/C, CFA bertingkat ---------- */
function implyUKP(id){S.implied=S.implied||{};if(id==='ukpC'){if(!S.certs.ukpB){S.certs.ukpB=true;S.implied.ukpB='ukpC';}if(!S.certs.ukpA){S.certs.ukpA=true;S.implied.ukpA='ukpC';}}if(id==='ukpB'&&!S.certs.ukpA){S.certs.ukpA=true;S.implied.ukpA='ukpB';}}
function izinKP(){const L=S.certs.ukpC&&!S.implied.ukpC?'C':S.certs.ukpB&&!S.implied.ukpB?'B':S.certs.ukpA&&!S.implied.ukpA?'A':S.certs.ukpC?'C':S.certs.ukpB?'B':S.certs.ukpA?'A':null;
  if(!L)return{ok:false,why:'Belum lulus UKP (Surat Keterangan Kompetensi)'};if(!S.certs.asosiasi)return{ok:false,L,why:'Belum lulus Ujian Profesi Konsultan Pajak (Asosiasi)'};
  const yrs=S.day/DPY;let lv=L;if(lv==='C'&&yrs<2)lv=yrs>=1?'B':'A';else if(lv==='B'&&yrs<1)lv='A';return{ok:true,L:lv,skk:L,yrs};}
function canGoSolo(){return S.track==='emp'&&izinKP().ok;}
function examSpec(ex){if(ex.lvl)return{n:EXAM_N,sec:UKP_SEC,topics:LVL_TOPICS[ex.lvl],maxG:{A:2,B:3,C:4}[ex.lvl],caseFilter:c=>['A','B','C'].includes(c.ukpLevel)};if(ex.id==='asosiasi')return{n:30,sec:72,track:true};return{n:30,sec:90,track:true};}
function examGate(id,req,reqT){if(req&&!req(S)){toast('Syarat: '+reqT);return false;}if(!mstOK(id)){modal('<h3>Penguasaan materi belum cukup</h3>'+mstStatus(id).rows.map(r=>'<div class="row sp mut"><span>'+esc(r.n)+'</span><b style="color:'+(r.v>=mstStatus(id).req?'var(--green)':'var(--orange)')+'">'+Math.round(r.v)+'/'+mstStatus(id).req+'</b></div>').join('')+'<p class="mut">Naikkan lewat Belajar mandiri (Indoor malam / belajar kilat saat istirahat siang) atau kursus.</p><button class="btn gold" id="ok" style="width:100%">Mengerti</button>');on('#ok',closeModal);return false;}return true;}
function takeExam(ex){if(!examGate(ex.id,ex.req,ex.reqT))return;if((S.cool[ex.id]||0)>S.day)return toast('Daftar lagi '+(S.cool[ex.id]-S.day)+' hari lagi');if(S.money<ex.fee){toast('Biaya kurang');return;}S.money-=ex.fee;useSlot();const sp=examSpec(ex);
  const qs=sp.track?trackExam(ex.id,sp.n):buildExam({topics:sp.topics,tag:ex.id,n:sp.n,maxG:sp.maxG,caseFilter:sp.caseFilter});const sec=sp.sec+(S.prep[ex.id]?10:0);sceneClass(ex.n);setMusic('tense');
  say([{w:'narr',t:ex.n+': '+qs.length+' soal, waktu '+Math.round(qs.length*sec/60)+' menit'+(ex.lvl?' (setara 100 soal/3 jam pada UKP sesungguhnya).':'.')+' Pilihan ganda, bisa kembali ke soal sebelumnya.'}],()=>{
    runQuiz({title:ex.n,qs,secPerQ:sec},(score,order,ans)=>{const pass=score>=60;examNote(order,ans);
      if(pass){S.certs[ex.id]=true;if(S.implied&&S.implied[ex.id])delete S.implied[ex.id];implyUKP(ex.id);if(ex.id==='asosiasi')S.stats.INT+=5;if((S.cnt.fails||{})[ex.id])S.cnt.fixed[ex.id]=1;log('Lulus '+ex.n);cutin('LULUS!','#ffe27a');}
      else{S.cool[ex.id]=S.day+DPM;S.cnt.fails[ex.id]=1;}save();checkAch();
      const iz=izinKP();modal('<h3>'+esc(ex.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div><p class="mut">💡 Clue yang membantu: '+order.filter(it=>it.q.clue).length+' soal</p>'+
        (pass?'<p>'+gBadge(ex.g)+' sertifikat diperoleh.'+(ex.lvl&&S.implied&&Object.values(S.implied).includes(ex.id)?' Tingkat di bawahnya ikut tercakup.':'')+(iz.ok&&S.track==='emp'?' <b>Izin Konsultan Pajak tingkat '+iz.L+' terpenuhi — opsi membuka praktik sendiri terbuka</b> (menu Karier).':(ex.lvl&&!S.certs.asosiasi?' Langkah berikutnya menuju Izin Konsultan Pajak: Ujian Profesi Asosiasi.':''))+'</p>':'<p class="mut">Daftar ulang pada periode berikutnya (1 bulan game). Perkuat materi lewat belajar mandiri.</p>')+examReview(order,ans)+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});});}
function certExam(pr){if(!examGate(pr.id,pr.req,pr.reqT))return;const fee=Math.round(pr.cost*0.6);if(S.money<fee)return toast('Biaya kurang');if((S.cool['cert_'+pr.id]||0)>S.day)return toast('Daftar lagi '+(S.cool['cert_'+pr.id]-S.day)+' hari lagi');S.money-=fee;useSlot();const prep=!!S.prep[pr.id];
  const trivia=progTrivia(pr.id).map(t=>{const q={q:t.q,o:t.o,a:t.a,f:{f:t.f}};if(prep||S.notes.some(n=>n.p===pr.id&&n.f===t.f&&n.ok)){q.strike=shuffle(t.o.map((x,k)=>k).filter(k=>k!==t.a)).slice(0,1);q.clue='💡 Materi kursus/kelas';}return q;});
  const tp=CERT_TOPICS[pr.id]||PROG_TOPICS[pr.id];const qs=sylExam(pr,{trivia,maxG:4,cert:true})||buildExam({topics:tp,tag:pr.id,trivia,n:EXAM_N,maxG:4,progPool:progTplPool(pr.id,4),facts:progFacts(pr.id),caseFilter:c=>c.tier>=2});
  sceneClass('UJIAN SERTIFIKASI '+pr.n.toUpperCase());setMusic('tense');const sec=prep?70:60;
  say([{w:pr.lect,ex:'neutral',t:'Ujian sertifikasi '+pr.n+': '+qs.length+' soal, '+Math.round(qs.length*sec/60)+' menit. Catatan, buku, dan clue dari relasimu akan sangat membantu.'}],()=>{
    runQuiz({title:'Ujian sertifikasi '+pr.n,qs,secPerQ:sec},(score,order,ans)=>{const pass=score>=60;examNote(order,ans);
      if(pass){S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];if(pr.id==='cfa3')S.certs.cfa=true;if((S.cnt.fails||{})[pr.id])S.cnt.fixed[pr.id]=1;log('Lulus sertifikasi '+pr.n);cutin(pr.id==='cfa3'?'CFA CHARTER!':'LULUS!','#ffe27a');}else{S.cool['cert_'+pr.id]=S.day+DPM;S.cnt.fails[pr.id]=1;}save();checkAch();
      modal('<h3>'+esc(pr.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div><p class="mut">💡 Clue terpakai: '+order.filter(it=>it.q.clue).length+'/'+order.length+'</p>'+(pass?'<p>'+gBadge(pr.g)+' '+esc(pr.perk)+(pr.id==='cfa1'||pr.id==='cfa2'?'<br>Level berikutnya kini terbuka.':'')+'</p>':'<p class="mut">Coba lagi bulan depan. Perkuat materi lewat belajar mandiri, buku, relasi, dan quest.</p>')+examReview(order,ans)+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});});}
function finalExam(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);const course=!!(S.study.course||pr.prep);const tid=pr.prep||pr.id;
  const trivia=progTrivia(pr.id).map(t=>{const q={q:t.q,o:t.o,a:t.a,f:{f:t.f}};if(S.notes.some(n=>n.p===pr.id&&n.f===t.f&&n.ok)){q.strike=shuffle(t.o.map((x,k)=>k).filter(k=>k!==t.a)).slice(0,1);q.clue='💡 Kamu mencatat ini di kelas';}return q;});
  const qs=(pr.prep?trackExam(tid,30):null)||sylExam(pr,{trivia,maxG:Math.min(4,gI(pr.g)+1)})||buildExam({topics:PROG_TOPICS[pr.id],tag:pr.id,trivia,n:EXAM_N,maxG:Math.min(4,gI(pr.g)+1),progPool:progTplPool(pr.id,Math.min(4,gI(pr.g)+1)),facts:progFacts(pr.id)});
  const tgtName=pr.prep?CERT_NAME[pr.prep]:pr.n;sceneClass((course?'UJIAN KURSUS — ':'UJIAN AKHIR — ')+pr.n);setMusic('tense');
  say([{w:pr.lect,ex:'neutral',t:(course?'Ujian akhir kursus ':'Ujian akhir ')+pr.n+': '+qs.length+' soal, '+Math.round(qs.length*45/60)+' menit. Catatan kelas dan pengalaman kasus akan membantumu.'}],()=>{
    runQuiz({title:(course?'Ujian kursus ':'Ujian akhir ')+pr.n,qs,secPerQ:45},(score,order,ans)=>{const pass=score>=60;examNote(order,ans);
      if(pass){if(course){S.prep[tid]=true;const st=Object.keys(pr.eff)[0];S.stats[st]+=1;if(pr.prep)trackOf(tid).subj.forEach(sb=>mGain(tid,sb.k,5));S.study=null;log('Lulus kursus '+pr.n);cutin('SIAP UJIAN!','#7cf0c0');}
        else{S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];S.study=null;S.cnt.grad=(S.cnt.grad||0)+1;log('Lulus '+pr.n);setChars([{w:'me',ex:'smile'}]);cutin(pr.cat==='acad'?'WISUDA!':'LULUS!','#ffe27a');}}
      else{S.study.i=0;S.study.exam=false;S.study.retake=true;S.cnt.fails[pr.id]=1;log('Gagal ujian '+pr.n);}
      save();checkAch();modal('<h3>'+(pass?(course?'📘 Kursus selesai':pr.cat==='acad'?'🎓 Gelar diperoleh':'🎓 Sertifikat diperoleh'):'Belum lulus')+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+'</div><p class="mut">💡 Soal terbantu clue: '+order.filter(it=>it.q.clue).length+'/'+order.length+'</p>'+(pass?(course?'<p class="mut">Kamu siap mengikuti ujian '+esc(tgtName)+': waktu per soal +10 detik'+(pr.prep?' dan penguasaan setiap materi +5.':' dan materi kursus menjadi clue.')+'</p>':'<p>'+gBadge(pr.g)+' <b>'+esc(pr.n)+'</b><br><span class="mut">'+Object.entries(pr.eff).map(x=>x[0]+' +'+x[1]).join(' · ')+' · '+esc(pr.perk)+'</span></p>'):'<p class="mut">Kelas diulang dari pertemuan pertama tanpa biaya tambahan.</p>')+examReview(order,ans)+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();cb();});});});}
/* kelas malam: penguasaan per materi + stat otomatis + gerbang ujian akhir */
function classInfo(){if(!S.study)return null;const pr=PROGRAMS.find(p=>p.id===S.study.id);if(!pr)return null;const lim=isSat()?2:1;const done=S.study.cday===S.day?(S.study.cn||0):0;const exam=!!(S.study.exam||S.study.i>=studyN());
  const course=!!(S.study.course||pr.prep);const tid=pr.prep||pr.id;const lock=exam&&!course&&!mstOK(tid);return {pr,lim,done,can:done<lim&&!lock,exam,lock,tid,sb:curSubj(pr)};}
function classDay(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);if(!pr){S.study=null;return cb();}const n=studyN();if(S.study.exam||S.study.i>=n){S.study.exam=true;return finalExam(cb);}
  const sbObj=curSubj(pr);const items=meetingItems(pr);const sbn=S.study.subj||pr.n;sceneClass((S.study.course||pr.prep?'KURSUS ':'KELAS ')+pr.n.toUpperCase());setChars([{w:pr.lect,ex:'talk'}]);setMusic('study');
  const teach=items.filter(it=>it.kind==='tv'||!it.kind).slice(0,2).map(it=>({w:pr.lect,ex:'talk',t:it.f}));
  say([{w:pr.lect,ex:'talk',t:'Selamat malam. Pertemuan '+(S.study.i+1)+' dari '+n+(S.study.course||pr.prep?' kursus ':' kelas ')+pr.n+'. Materi malam ini: '+sbn+'.'},...teach,{w:pr.lect,ex:'smirk',t:'Tiga pertanyaan, termasuk satu latihan kasus. '+S.name+', silakan.'}],()=>{
    v3Quiz({title:(S.study.course||pr.prep?'Kursus ':'Kelas ')+pr.n,sub:'Pertemuan '+(S.study.i+1)+'/'+n+' · '+sbn,items,penalty:false,noGain:true},(ok,nn)=>{const tid=pr.prep||pr.id;
      if(sbObj&&sbObj.k)mGain(tid,sbObj.k,ok*8);if(sbObj&&sbObj.t&&(pr.id==='brevetAB'||pr.id==='brevetC'))sbObj.t.forEach(t=>{if(pr.id==='brevetAB')mGain('ukpA',t,ok*5);else{mGain('ukpB',t,ok*5);if(LVL_TOPICS.C.includes(t))mGain('ukpC',t,ok*3);}});
      const g={};for(const k in pr.eff)g[k]=2+ok;gains(g);S.study.i++;S.cnt.classes=(S.cnt.classes||0)+1;if(S.study.i>=n)S.study.exam=true;addXP(4+ok*2);
      if(pr.id==='cafb'||(SYLLABUS[pr.id]||[]).some(x=>[].concat(x.s).some(k=>!['pajak','soft','etika','kodeetik','izinkp','kuasa','hukum','uslaw','riset'].includes(k))))S.km.bisnis=clamp((S.km.bisnis||0)+ok*1.5,0,100);save();
      const lockNow=S.study.exam&&!(S.study.course||pr.prep)&&!mstOK(tid);
      setChars([{w:pr.lect,ex:ok===nn?'smile':'neutral'}]);say([{w:pr.lect,ex:ok===nn?'smile':'neutral',t:ok===nn?'Sempurna. Penguasaan materi "'+sbn+'" naik.':ok>=2?'Bagus. Penguasaan materimu bertambah.':'Pelajari lagi pembahasannya. Materi ini keluar di ujian.'},...(S.study.exam?[{w:pr.lect,ex:'talk',t:lockNow?'Itu pertemuan terakhir. Ujian akhir baru boleh diikuti setelah penguasaan setiap materi mencapai '+mstStatus(tid).req+'. Gunakan Belajar mandiri.':'Itu pertemuan terakhir. Sesi kelas berikutnya adalah ujian akhir: '+EXAM_N+' soal.'}]:[])],cb);});});}
function evening(){if(S.eve<=0)return lobby();SLOTCTX=null;sceneLobby('neutral');const dow=dp(S.day).dow;const here=[...ICS.values()].filter(ic=>ic.days.includes(dow));const ci=classInfo();const na=(S.rq&&S.rq.active||[]).length;
  const cls=ci?'<button class="btn '+(ci.can?'gold':'ghost')+'" id="bCls" style="width:100%;margin-top:8px;text-align:left" '+(ci.can?'':'disabled')+'>'+(ci.exam?'📝 Ujian akhir '+esc(ci.pr.n)+' · '+EXAM_N+' soal':'📘 '+(S.study.course||ci.pr.prep?'Kursus ':'Kelas ')+esc(ci.pr.n)+' · pertemuan '+(S.study.i+1)+'/'+studyN()+(ci.sb?'<br><span style="font-size:11px">Materi: '+esc(ci.sb.n)+'</span>':''))+
    (ci.lock?'<br><span style="font-size:11px">🔒 Penguasaan materi belum memenuhi syarat ('+mstStatus(ci.tid).ready+'/'+mstStatus(ci.tid).rows.length+' siap) — belajar mandiri dulu</span>':ci.can?'<br><span style="font-size:11px">1 slot'+(ci.lim>1?' · Sabtu boleh '+ci.lim+' sesi':'')+'</span>':'<br><span style="font-size:11px">Sudah ikut kelas hari ini</span>')+'</button>'+(ci.lock?'<button class="btn" id="bSS" style="width:100%;margin-top:6px">📝 Belajar mandiri '+esc(CERT_NAME[ci.tid]||ci.pr.n)+'</button>':''):'';
  P('<div class="box"><h3><span>'+(S.phase==='libur'?'🏖️ Akhir pekan':'🌙 Malam')+'</span><span class="mut">'+S.eve+' slot · '+statChip('STA','slot '+eveSlots())+'</span></h3><div class="mut">Satu kegiatan per slot. Hari kerja 3–5 kegiatan, Sabtu 5–8 (naik bersama STA). Stat naik otomatis dari kegiatanmu.</div>'+cls+
    '<div class="row" style="margin-top:8px"><button class="btn big" id="bIn" style="flex:1">🏠 Indoor<br><span class="mut" style="font-size:11px">belajar mandiri, buku, menulis</span></button><button class="btn gold big" id="bOut" style="flex:1">🌃 Outdoor<br><span style="font-size:11px">relasi, quest, mini-game</span></button></div>'+
    '<button class="btn" id="bQL" style="width:100%;margin-top:6px">📜 Quest '+(na?'· '+na+' aktif':'')+((S.rq&&S.rq.offers||[]).length?' · '+S.rq.offers.length+' tawaran':'')+'</button>'+
    (here.length?'<div class="mut" style="margin-top:8px">Malam ini: '+here.map(ic=>esc(ic.n.split(' ')[0])+' di '+esc((LOCS.get(ic.loc)||{}).n||ic.loc)).join(' · ')+'</div>':'')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('#bIn',indoor);on('#bOut',()=>maybeEvent('eve',outdoorMap));on('#bQL',()=>MENUS.quest());on('#bSS',()=>selfStudySubj(ci.tid));
  on('#bCls',()=>{const c=classInfo();if(!c||!c.can)return;useSlot();S.study.cn=(S.study.cday===S.day?(S.study.cn||0):0)+1;S.study.cday=S.day;save();hud();classDay(()=>{save();hud();if(S.eve>0)evening();else lobby();});});}
/* kegiatan malam lama (olahraga, networking, side job) dengan stat otomatis */
function doEve(id){const gi=pGradeI();
  if(id==='rest'){S.flags.restNext=true;useSlot();gains({STA:2});toast('🛌 Besok kamu lebih segar (+1 jam kerja)');return lobby();}
  if(id==='gym'){if(S.money<2e5)return toast('Uang kurang');S.money-=2e5;useSlot();gains({STA:4+(Math.random()<.4?2:0)});toast('💪 Latihan selesai');return lobby();}
  if(id==='net'){const c=1e6*(1+gi);if(S.money<c)return toast('Uang kurang');S.money-=c;useSlot();gains({NET:4,KOM:1.5,KAR:1});S.rep++;toast('🥂 Reputasi +1');return lobby();}
  if(id==='self')return selfStudyMenu();
  const sj=SIDE.find(s=>'sj_'+s.id===id);if(!sj||!sj.req(S))return;useSlot();let fee=Math.round(sj.base*GMULT[gi]*(sj.id==='saksi'&&(S.certs.s3||S.certs.phd)?2:1));
  const SG={artikel:{KOM:2,ANL:1},konten:{KOM:2,KAR:1.5},mengajar:{KOM:2,KPM:2},seminar:{KAR:2,NET:2,KOM:1},dosen:{KOM:2,ANL:2,KPM:1},saksi:{INT:2,KOM:2,ANL:1}};
  const after=bonus=>{fee=Math.round(fee*(bonus?1.5:1));S.money+=fee;S.rep+=sj.rep;if(sj.net)S.stats.NET+=sj.net;gains(SG[sj.id]||{KOM:1});
    if(sj.id==='artikel'){S.side.articles++;if(S.side.articles%10===0){S.side.books++;toast('📚 Bukumu terbit! Royalti bulanan bertambah');}}
    if(sj.id==='konten')S.side.followers+=Math.round(rnd(200,800)*(1+eff('KOM')/30)*(1+S.rep/200));
    log(sj.n+' +'+fmtRp(fee));save();modal('<h3>'+sj.ic+' '+esc(sj.n)+'</h3><p>Honor: <b>'+fmtRp(fee)+'</b>'+(bonus?' (bonus jawaban tepat ×1,5)':'')+' · Reputasi +'+sj.rep+'</p>'+(sj.id==='konten'?'<p class="mut">Pengikut: '+S.side.followers.toLocaleString('id-ID')+'</p>':'')+(sj.id==='artikel'?'<p class="mut">Artikel: '+S.side.articles+' · Buku: '+S.side.books+'</p>':'')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});};
  if(!sj.q){if(sj.id==='konten')sceneSeminar('KANAL PAJAK '+S.name.toUpperCase());return after(false);}
  if(sj.bg==='seminar')sceneSeminar('SEMINAR PERPAJAKAN');else if(sj.bg==='court')setBg(courtBG('judge'));else sceneClass(sj.n);setChars([{w:'me',ex:'talk'}]);
  const pool=activeCases().filter(c=>c.tier<=Math.min(7,(pGradeI()+1)*2));const gpl=tplPool({maxG:Math.min(4,pGradeI()+1),noEtc:true});const c=(gpl.length&&Math.random()<.7?genCase(pick(gpl)):null)||pick(pool);
  say([{w:'me',ex:'talk',t:sj.id==='saksi'?'Yang Mulia, izinkan saya menyampaikan keterangan ahli.':'Terima kasih atas undangannya. Mari kita mulai.'},{w:'narr',t:(sj.id==='saksi'?'Hakim anggota bertanya: ':'Seorang peserta bertanya: ')+c.question}],()=>{
    runQuiz({title:'Pertanyaan audiens',qs:[caseQ(c)],secPerQ:90},(sc)=>{addKM(c.topic,sc===100?.6:-1);after(sc===100);});});}

/* ---------- 6. MENU PENDIDIKAN: izin, sertifikasi, akademik, soft skill ---------- */
MENUS.edu=function(tab){sceneClass('Pendidikan & Sertifikasi');setChars([{w:'dosen_m',pos:'right',ex:'smile'}]);const slot=(S.phase==='malam'||S.phase==='libur')&&S.eve>0;const busy=!!S.study;tab=tab||S.flags.etab||'izin';S.flags.etab=tab;
  const enrollBtn=(p,label)=>'<button class="btn sm" data-p="'+p.id+'" '+((p.req&&!p.req(S))||busy||S.money<p.cost?'disabled':'')+'>'+(label||'Daftar')+' '+fmtRp(p.cost)+'</button>';
  const examRow=x=>{const done=S.certs[x.id];const imp=S.implied&&S.implied[x.id];const reqOK=!x.req||x.req(S);const st=mstStatus(x.id);const cd=(S.cool[x.id]||0)>S.day;const pk=PROGRAMS.find(p=>p.id===PREP_OF[x.id]);const prep=S.prep[x.id];
    return '<div class="item"><div class="row sp"><b>'+esc(x.n)+'</b>'+gBadge(x.g)+'</div><div class="mut">'+(x.req?'Syarat: '+esc(x.reqT)+(reqOK?' ✔':' ✖')+' · ':(x.lvl?'Boleh langsung tanpa tingkat di bawahnya · ':''))+examSpec(x).n+' soal · '+fmtRp(x.fee)+(cd?' · daftar lagi '+(S.cool[x.id]-S.day)+' hari':'')+'</div>'+
      (done?'<div style="color:var(--green)">✔ Lulus'+(imp?' (tercakup '+esc(CERT_NAME[imp])+')':'')+'</div>':mstLine(x.id)+'<div class="row wrap" style="margin-top:4px">'+(pk?'<button class="btn sm ghost" data-p="'+pk.id+'" '+(busy||prep||S.money<pk.cost?'disabled':'')+'>📘 Kursus persiapan '+fmtRp(pk.cost)+(prep?' ✔':'')+'</button>':'')+'<button class="btn sm ghost" data-ss="'+x.id+'">📝 Belajar mandiri</button><button class="btn sm gold" data-x="'+x.id+'" '+(reqOK&&st.ok&&!cd&&slot?'':'disabled')+'>Ikuti ujian'+(slot?'':' (malam)')+'</button></div>')+'</div>';};
  const certRow=p=>{const done=S.certs[p.id],lock=p.req&&!p.req(S);const cc=Math.round(p.cost*0.4),ef=Math.round(p.cost*0.6);const nf=[...FACTS.values()].filter(f=>(f.tags||[]).includes(p.id)).length;const nc=[...FACTS.values()].filter(f=>(f.tags||[]).includes(p.id)&&S.clues[f.id]).length;const cd=(S.cool['cert_'+p.id]||0)>S.day;const st=mstStatus(p.id);
    if(!CERT_PROGS.includes(p.id))return progRow(p);
    return '<div class="item"><div class="row sp"><b>'+esc(p.n)+'</b>'+gBadge(p.g)+'</div><div class="mut">Sertifikasi profesi · '+stTxt(p.eff)+' · '+esc(p.perk)+sylTxt(p.id)+(lock?'<br>🔒 Syarat: '+esc(p.reqT):'')+'<br>📘 Kursus '+progN(p.id)+' pertemuan · 📝 Ujian 50 soal · 💡 Clue '+nc+'/'+nf+(S.prep[p.id]?' · ✔ kursus selesai (+10 detik/soal)':'')+'</div>'+
      (done?'<div style="color:var(--green)">✔ Tersertifikasi</div>':mstLine(p.id)+'<div class="row wrap" style="margin-top:4px"><button class="btn sm ghost" data-c="'+p.id+'" '+(lock||busy||S.prep[p.id]||S.money<cc?'disabled':'')+'>📘 Kursus '+fmtRp(cc)+'</button><button class="btn sm ghost" data-ss="'+p.id+'">📝 Belajar mandiri</button><button class="btn sm gold" data-ce="'+p.id+'" '+(lock||!slot||cd||!st.ok||S.money<ef?'disabled':'')+'>📝 Ujian '+fmtRp(ef)+(cd?' ('+(S.cool['cert_'+p.id]-S.day)+'h)':slot?'':' (malam)')+'</button></div>')+'</div>';};
  const progRow=p=>{const done=S.certs[p.id],lock=p.req&&!p.req(S);const cur=S.study&&S.study.id===p.id;
    return '<div class="item"><div class="row sp"><b>'+esc(p.n)+'</b>'+gBadge(p.g)+'</div><div class="mut">'+progN(p.id)+' pertemuan (malam sepulang kerja) + ujian akhir · '+stTxt(p.eff)+'<br>'+esc(p.perk)+sylTxt(p.id)+(lock?'<br>🔒 Syarat: '+esc(p.reqT):'')+'</div>'+
      (done?'<div style="color:var(--green)">✔ '+(p.cat==='acad'?'Gelar diperoleh':'Tersertifikasi')+'</div>':cur?mstLine(p.id)+'<div class="row wrap" style="margin-top:4px"><span class="tag">Sedang berjalan</span><button class="btn sm ghost" data-ss="'+p.id+'">📝 Belajar mandiri</button></div>':'<div style="margin-top:4px">'+enrollBtn(p,'Daftar program')+'</div>')+'</div>';};
  const iz=izinKP();const T=[['izin','📜 UKP & izin'],['prof','🏅 Sertifikasi profesional'],['acad','🎓 Pendidikan akademis'],['soft','🗣️ Soft skill']];let body='';
  if(tab==='izin')body='<div class="box"><h3><span>🪪 Izin Konsultan Pajak (PMK 55/2026)</span>'+(iz.ok?gBadge('A')+'':'')+'</h3><div class="mut">'+(iz.ok?'<b style="color:var(--green)">Memenuhi izin tingkat '+iz.L+'</b> (SKK '+iz.skk+(iz.L!==iz.skk?'; tingkat '+iz.skk+' butuh pengalaman '+(iz.skk==='C'?'2':'1')+' tahun':'')+')':esc(iz.why))+'<br>Syarat: SKK (lulus UKP A/B/C — boleh langsung B atau C), lulus Ujian Profesi Asosiasi, minimal S1, dan pengalaman (izin B: 1 tahun, izin C: 2 tahun). Izin dibutuhkan untuk membuka praktik sendiri.</div></div><div class="box"><h3>Uji kompetensi & ujian profesi</h3>'+EXAMS.map(examRow).join('')+'</div>';
  if(tab==='prof')body='<div class="box"><h3>Sertifikasi profesional</h3><div class="mut">Ikuti kursus (opsional) dan belajar mandiri sampai setiap materi memenuhi syarat penguasaan, lalu ambil ujian 50 soal. CFA ditempuh berurutan Level I → II → III.</div>'+PROGRAMS.filter(p=>p.cat==='prof'&&!p.hidden).map(certRow).join('')+'</div>';
  if(tab==='acad')body='<div class="box"><h3>Pendidikan akademis</h3><div class="mut">Program gelar: kuliah malam per pertemuan, lalu ujian akhir setelah penguasaan setiap mata kuliah memenuhi syarat.</div>'+PROGRAMS.filter(p=>p.cat==='acad'&&!p.hidden).map(progRow).join('')+'</div>';
  if(tab==='soft')body='<div class="box"><h3>Soft skill praktisi & konsultan</h3>'+PROGRAMS.filter(p=>p.cat==='soft'&&!p.hidden).map(progRow).join('')+'</div>';
  P((S.study?'<div class="box"><h3>Sedang belajar</h3><b>'+(S.study.course?'Kursus persiapan ':'')+esc(CERT_NAME[S.study.id])+'</b><div class="mut">Pertemuan '+S.study.i+'/'+studyN()+(S.study.exam?' · ujian akhir di sesi kelas malam berikutnya':' · kelas tiap malam (Sabtu 2 sesi)')+'</div></div>':'')+
    '<div class="box"><div class="row wrap">'+T.map(t=>'<span class="pill '+(tab===t[0]?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</span>').join('')+'</div></div>'+body+
    '<div class="box"><h3><span>💡 Clue</span><span class="mut">'+clueCount()+' fakta · '+Object.keys(S.unclear).length+' perlu review</span></h3><div class="mut">Clue dari obrolan, quest, event, buku, dan ujian mencoret opsi yang salah di ujian.</div></div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-t]',e=>MENUS.edu(e.dataset.t));on('[data-ss]',e=>selfStudySubj(e.dataset.ss));
  on('[data-p]',e=>{const p=PROGRAMS.find(x=>x.id===e.dataset.p);if(!p||S.money<p.cost||S.study)return;S.money-=p.cost;S.study={id:p.id,i:0,exam:false,n:progN(p.id),course:!!p.prep,cday:-1,cn:0};log('Daftar '+p.n);toast('🎓 '+(p.prep?'Kursus ':'Kelas ')+p.n+' dimulai malam ini sepulang kerja');save();MENUS.edu(tab);});
  on('[data-c]',e=>{const p=PROGRAMS.find(x=>x.id===e.dataset.c);const cc=Math.round(p.cost*0.4);if(S.money<cc||S.study)return;S.money-=cc;S.study={id:p.id,i:0,exam:false,course:true,n:progN(p.id),cday:-1,cn:0};log('Kursus '+p.n);toast('📘 Kursus '+p.n+' dimulai malam ini sepulang kerja');save();MENUS.edu(tab);});
  on('[data-ce]',e=>certExam(PROGRAMS.find(x=>x.id===e.dataset.ce)));on('[data-x]',e=>takeExam(EXAMS.find(x=>x.id===e.dataset.x)));};

/* ---------- 7. KARIER: radar, izin, firma multi-partner (PMK 55/2026) ---------- */
function firmMix(extra){const ids=S.partners.concat(extra?[extra]:[]);const rekan=1+ids.length;const kp=1+ids.filter(id=>KP_IC[id]!==0).length;return{rekan,kp,ok:kp>=2&&kp*3>=2*rekan};}
function makePartner(id){const d=ICS.get(id);if(!d||S.partners.includes(id))return;if(S.partners.length>=maxPartners())return toast('Kapasitas partner penuh — pindah ke kantor yang lebih besar');
  const mix=firmMix(id);if(!mix.ok){modal('<h3>Komposisi rekan belum memenuhi</h3><p class="mut">PMK 55/2026 Pasal 16 ayat (3): firma didirikan dan dikelola minimal 2 Konsultan Pajak, dan minimal 2/3 rekannya Konsultan Pajak. '+esc(d.n)+' bukan Konsultan Pajak; dengan dia, rekan Konsultan Pajak menjadi '+mix.kp+'/'+mix.rekan+'.</p><p class="mut">Ajak dulu partner yang Konsultan Pajak, lalu ajak '+esc(d.n.split(' ')[0])+'.</p><button class="btn gold" id="ok" style="width:100%">Mengerti</button>');on('#ok',closeModal);return;}
  if(!S.firm){S.firm={since:S.day,name:S.brand+' dan Rekan'};log('Mendirikan firma '+S.firm.name);}S.partners.push(id);log(d.n+' menjadi partner');save();
  setBg(ownRoom(S.office));say([{w:id,ex:'smile',t:(d.lines.r50||'Aku siap jadi partner.')},{w:'me',ex:'smile',t:'Selamat datang di '+S.firm.name+'.'},{w:'narr',t:'Partner membawa proyek bernilai tinggi. Mereka tidak digaji; mereka menerima komisi '+Math.round(d.comm*100)+'% dari fee proyek yang mereka bawa. Partner: '+S.partners.length+'/'+maxPartners()+'.',fx:()=>cutin(S.partners.length>1?'PARTNER BARU!':'FIRMA!','#ffe27a')}],()=>{SFX.quest();checkAch();MENUS.car();});}
(function wrapCar(){const car=MENUS.car;MENUS.car=function(){car();const boxes=[...document.querySelectorAll('#panel .box')];const h=b=>(b.querySelector('h3')||{}).textContent||'';
  const sb=boxes.find(b=>/Stat soft-skill/.test(h(b)));if(sb){const v={};STAT8.forEach(k=>v[k]=eff(k));sb.innerHTML='<h3><span>📊 Stat (naik otomatis)</span><button class="btn sm" id="bStat">Detail</button></h3>'+radarSVG(v,{w:270,h:280});on('#bStat',MENUS.stat);}
  const so=boxes.find(b=>/Buka praktik sendiri/.test(h(b)));if(so){const iz=izinKP();const m=so.querySelector('.mut');if(m)m.innerHTML='Syarat: Izin Konsultan Pajak (PMK 55/2026) — lulus UKP (SKK) dan Ujian Profesi Asosiasi. Kamu berhenti menerima gaji, tim kantor tetap di kantor lama, dan mulai dari home office.';const lk=[...so.querySelectorAll('div')].find(x=>/Lulus UKP A dulu/.test(x.textContent));if(lk)lk.textContent='🔒 '+iz.why;}
  const cb=boxes.find(b=>/^Sertifikasi$/.test(h(b).trim()));if(cb){const ks=Object.keys(S.certs);const grp=[['Uji kompetensi & izin',k=>EXAMS.some(e=>e.id===k)],['Sertifikasi profesional',k=>(PROGRAMS.find(p=>p.id===k)||{}).cat==='prof'],['Pendidikan akademis',k=>(PROGRAMS.find(p=>p.id===k)||{}).cat==='acad'],['Soft skill',k=>(PROGRAMS.find(p=>p.id===k)||{}).cat==='soft']];
    cb.innerHTML='<h3>Sertifikasi & gelar</h3>'+(ks.length?grp.map(([n,f])=>{const l=ks.filter(f);return l.length?'<div class="mut" style="margin-top:4px"><b>'+n+'</b><br>'+l.map(k=>gBadge(CERT_GRADE[k])+' '+esc(CERT_NAME[k])+(S.implied&&S.implied[k]?' <span class="mut">(tercakup)</span>':'')).join('<br>')+'</div>':'';}).join(''):'<span class="mut">Belum ada</span>')+(()=>{const iz=izinKP();return '<div class="mut" style="margin-top:6px">🪪 Izin Konsultan Pajak: '+(iz.ok?'<b style="color:var(--green)">tingkat '+iz.L+'</b>':esc(iz.why))+'</div>';})();}
  const fb=boxes.find(b=>/Firma & partner/.test(h(b)));if(fb){let x='<h3>🤝 Firma & partner</h3>';
    if(S.track!=='own')x+='<div class="mut">Setelah membuka praktik sendiri, bentuk firma bersama Karakter Penting berafinitas ≥50. Jumlah partner mengikuti kantor: home office 2, ruko 3, kantor sewa 4, lantai tower 6, selanjutnya 8.</div>';
    else{const mix=firmMix();const c=[...ICS.values()].filter(ic=>(S.icd[ic.id]||{}).aff>=50&&!S.partners.includes(ic.id));
      x+='<div class="mut">'+(S.firm?'<b>'+esc(S.firm.name)+'</b> · partner '+S.partners.length+'/'+maxPartners()+(S.partners.length?': '+S.partners.map(id=>esc(ICS.get(id).n)+(KP_IC[id]===0?' (non-KP)':'')).join(', '):'')+'<br>Rekan Konsultan Pajak '+mix.kp+'/'+mix.rekan+(mix.ok?' ✔':' — wajib ≥2 KP dan ≥2/3 rekan (PMK 55/2026 Pasal 16)'):'Status: praktik perorangan (maks. 3 staf, kantor maks. ruko). Firma (persekutuan) butuh minimal 2 Konsultan Pajak: kamu + 1 partner Konsultan Pajak.')+'<br>Nama firma memakai nama rekan dan ditambah "dan Rekan" bila rekannya lebih banyak (Pasal 17).</div>'+
        (c.length&&S.partners.length<maxPartners()?c.map(ic=>'<button class="btn sm gold" data-mp3="'+ic.id+'" style="margin:4px 4px 0 0">'+(S.firm?'Ajak '+esc(ic.n.split(' ')[0])+' jadi partner':'Bentuk firma bersama '+esc(ic.n.split(' ')[0]))+'</button>').join(''):c.length?'<div class="mut">Kapasitas partner penuh. Pindah ke kantor yang lebih besar untuk menambah partner.</div>':'<div style="margin-top:4px" class="mut">🔒 Tingkatkan afinitas Karakter Penting lewat kegiatan malam & makan siang.</div>');}
    fb.innerHTML=x;on('[data-mp3]',e=>makePartner(e.dataset.mp3));}};})();

/* ---------- 8. LOBI: tombol baru & migrasi save ---------- */
function lobbyExtras(){const g=document.querySelector('#panel .grid3');if(!g||g.dataset.v33)return;g.dataset.v33='1';const no=((S.rq||{}).offers||[]).length;
  g.insertAdjacentHTML('beforeend',[['stat','📊','Status',''],['quest','📜','Quest',no?'<span class="dot"></span>':''],['trophy','🏆','Trofi',S.flags.troNew?'<span class="dot"></span>':'']].map(x=>'<button class="hub" data-m3="'+x[0]+'"><b>'+x[1]+'</b>'+x[2]+(x[3]?' '+x[3]:'')+'</button>').join(''));
  on('[data-m3]',e=>MENUS[e.dataset.m3]());
  if(typeof phoneOffers==='function'&&S.flags.popDay!==S.day&&((S.rq||{}).offers||[]).some(o=>!o.seen)){S.flags.popDay=S.day;setTimeout(()=>{if($('#modal').classList.contains('hidden')&&!$('#panel').classList.contains('lock')&&document.querySelector('#panel .grid3'))phoneOffers();},350);}}
function v32Fields(o){o.km=o.km||{};TOPIC_KEYS.forEach(k=>{if(o.km[k]==null)o.km[k]=0;});o.flags=o.flags||{};if(!o.flags.v32){o.flags.v32=1;o.flags.v32from=o.flags.v31?'3.1':'3.x';}
  if(o.study){if(o.study.cday==null)o.study.cday=-1;if(o.study.cn==null)o.study.cn=0;}return v33Fields(o);}
function v33Fields(o){o.stats=o.stats||{};if(o.stats.KPM==null)o.stats.KPM=6+2*Math.min(5,o.track==='own'?(o.office||0)+1:Math.floor((o.rank||0)/2));
  o.sxp=o.sxp||{};if(o.statPts>0){let n=o.statPts;while(n-->0){const k=STAT8.slice().sort((a,b)=>(o.stats[a]||0)-(o.stats[b]||0))[0];o.stats[k]=(o.stats[k]||0)+1;}}o.statPts=0;
  o.mst=o.mst||{};o.cnt=Object.assign({self:0,lunch:0,rq:0,chain:0,classes:0,tasks:0,hang:0,quizOK:0,win:0,grad:0,fails:{},fixed:{}},o.cnt||{});o.cnt.fails=o.cnt.fails||{};o.cnt.fixed=o.cnt.fixed||{};
  o.tro=o.tro||{};o.rq=Object.assign({offers:[],active:[],done:[],seq:1,chain:{},last:-1},o.rq||{});o.implied=o.implied||{};o.certs=o.certs||{};o.prep=o.prep||{};o.cool=o.cool||{};
  if(o.certs.cfa&&!o.certs.cfa3){o.certs.cfa1=true;o.certs.cfa2=true;o.certs.cfa3=true;}
  if(o.certs.ukpC&&!o.certs.ukpB){o.certs.ukpB=true;o.implied.ukpB='ukpC';}if((o.certs.ukpB||o.certs.ukpC)&&!o.certs.ukpA){o.certs.ukpA=true;o.implied.ukpA=o.implied.ukpB?'ukpC':(o.certs.ukpB?'ukpB':'ukpC');}
  if(o.prep.cfa){o.prep.cfa1=true;delete o.prep.cfa;}if(o.cool.cert_cfa){o.cool.cert_cfa1=o.cool.cert_cfa;delete o.cool.cert_cfa;}
  if(o.study){if(o.study.id==='cfa')o.study.id='cfa1';if(o.study.id==='excel'){o.study.id='critical';o.study.used=[];o.study.n=progN('critical');}}
  if(!o.flags.v33){o.flags.v33=1;o.flags.v33from=o.flags.v32?'3.2':(o.flags.v31?'3.1':'3.x');mstSeed(o);}
  return o;}
function mstSeed(o){const km=o.km||{};['A','B','C'].forEach(L=>LVL_TOPICS[L].forEach(t=>{const key='ukp'+L+':'+t;if(o.mst[key]==null)o.mst[key]=Math.round((km[t]||0)*{A:1,B:0.85,C:0.75}[L]*10)/10;}));
  for(const id in SYLLABUS){const syl=SYLLABUS[id];const p=PROGRAMS.find(x=>x.id===id);if(!p)continue;const tid=p.prep||id;
    if(o.prep[tid]||o.prep[id])syl.forEach(sb=>{const k=mKey(tid,sb.k);o.mst[k]=Math.max(o.mst[k]||0,45);});}
  if(o.study){const p=PROGRAMS.find(x=>x.id===o.study.id),syl=SYLLABUS[o.study.id];if(p&&syl){const tid=p.prep||p.id;for(let j=0;j<(o.study.i||0);j++){const sb=syl[j%syl.length];const k=mKey(tid,sb.k);o.mst[k]=Math.min(100,(o.mst[k]||0)+14);}}}
  const asos=(o.km.etika||0)*0.6;['kodeetik','izinkp','kuasa','praktik'].forEach(k=>{const key='asosiasi:'+k;if(o.mst[key]==null)o.mst[key]=Math.round(asos);});}
