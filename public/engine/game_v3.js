/* ===================== TaxPro Story v3: dunia, relasi, perlengkapan, mini-game, musik ===================== */
const RAR=['common','uncommon','rare','epic','unique','legendary','mythic'];
const RAR_N={common:'Common',uncommon:'Uncommon',rare:'Rare',epic:'Epic',unique:'Unique',legendary:'Legendary',mythic:'Mythic'};
const RAR_C={common:'#b8bec9',uncommon:'#4ade80',rare:'#4f9dff',epic:'#c084fc',unique:'#ff4d6d',legendary:'#ff9f43',mythic:'#ff7ad9'};
const SLOTS=[['kacamata','👓','Kacamata'],['dasi','👔','Dasi'],['jas','🧥','Jas'],['kemeja','👕','Kemeja'],['jam','⌚','Jam'],['cincin','💍','Cincin'],['pena','🖋️','Pena'],['ponsel','📱','Ponsel'],['laptop','💻','Laptop'],['tas','💼','Tas'],['sepatu','👞','Sepatu'],['parfum','🌸','Parfum'],['pusaka','🔮','Pusaka']];
const TRAITS={hint:'+1 petunjuk',check:'+1 cek ulang',heart:'+1 hati sidang',patience:'+1 kesabaran pemeriksa',firasat:'+1 firasat',hours:'+0,5 jam kerja',fee5:'fee & bonus +5%',fee10:'fee & bonus +10%',xp:'XP +10%',km:'penguasaan topik +10%',aff:'afinitas +20%',clue:'ujian: coret 1 opsi salah ekstra',risk:'risiko −20%',shop:'diskon belanja 10%',time:'mini-game +10 detik'};
const JOBS={satpam:'Satpam',kantin:'Kantin',ob:'Office boy',kebersihan:'Kebersihan',sopir:'Sopir',resepsionis:'Resepsionis',admin:'Admin',marketing:'Marketing',it:'IT',legal:'Legal',hr:'HR',finance:'Finance',associate:'Associate',senior:'Senior Associate',manager:'Manager',director:'Director',tp:'Spesialis TP',intl:'Spesialis Internasional'};
const TAX_ROLES=['associate','senior','manager','director','tp','intl'];
const CERT_PROGS=['cafb','cpma','ca','cpaid','acca','cgma','cfa','adit'];
const CERT_TOPICS={cafb:['akuntansi','bisnis'],cpma:['akuntansi','pph_badan'],ca:['akuntansi'],cpaid:['akuntansi','etika'],acca:['akuntansi','pajak_intl'],cgma:['akuntansi'],cfa:['pph_badan'],adit:['pajak_intl','adv_global','pph_badan_intl']};
let FACTS=new Map(),ICS=new Map(),SPECIALS=new Map(),ITEMS=new Map(),BOOKS=new Map(),LOCS=new Map(),QUESTS=new Map(),EVENTS=new Map(),ACHS=[],PAIRS=[],CALCS=[];
let CUR_TOPIC=null,EQC=null;
function buildV3(){FACTS=new Map();ICS=new Map();SPECIALS=new Map();ITEMS=new Map();BOOKS=new Map();LOCS=new Map();QUESTS=new Map();EVENTS=new Map();ACHS=[];PAIRS=[];CALCS=[];
  for(const p of [CORE,CORE2,CORE3,CORE31,CORE32,CORE33,CORE34,CORE35,CORE40,CORE50,CORE60,...(S?S.packs:[])]){
    (p.facts||[]).forEach(f=>FACTS.set(f.id,f));(p.ics||[]).forEach(x=>ICS.set(x.id,x));(p.specials||[]).forEach(x=>SPECIALS.set(x.id,x));
    (p.equipment||[]).forEach(x=>ITEMS.set(x.id,Object.assign({kind:'equip'},x)));(p.consumables||[]).forEach(x=>ITEMS.set(x.id,x));(p.books||[]).forEach(x=>{BOOKS.set(x.id,x);ITEMS.set(x.id,Object.assign({kind:'book'},x));});
    (p.locations||[]).forEach(x=>LOCS.set(x.id,x));(p.quests||[]).forEach(x=>QUESTS.set(x.id,x));(p.events||[]).forEach(x=>EVENTS.set(x.id,x));
    (p.achievements||[]).forEach(x=>{const i=ACHS.findIndex(y=>y.id===x.id);if(i>=0)ACHS[i]=x;else ACHS.push(x);});(p.pairs||[]).forEach(x=>PAIRS.push(x));(p.calcs||[]).forEach(x=>CALCS.push(x));}
  for(const ic of ICS.values())NPC[ic.id]={n:ic.n,role:ic.role,look:ic.look};
  for(const sp of SPECIALS.values())NPC['sp_'+sp.id]={n:sp.n,role:JOBS[sp.job]||sp.job,look:sp.look};EQC=null;}
function v3Fields(o){const d={inv:[],eq:{},cons:{},clues:{},unclear:{},icd:{},sp:{},partners:[],firm:null,qdone:{},dq:null,tickets:0,books:{},buffs:{},achs:{},evLast:{},prep:{},commM:0,discount:null,mini:{},tplm:{},tplUse:{}};
  for(const k in d)if(o[k]==null)o[k]=d[k];o.settings=Object.assign({sound:true,dev:false,music:true,vol:0.5},o.settings||{});if(o.v===2){o.v=3;o.flags=o.flags||{};o.flags.migrated=1;}return v32Fields(o);}

/* ---------- perlengkapan & sifat ---------- */
const itemDef=id=>ITEMS.get(id);
function eqDefs(){if(!S)return[];return Object.values(S.eq||{}).map(u=>{const it=S.inv.find(x=>x.u===u);return it?itemDef(it.id):null;}).filter(Boolean);}
function eqStats(){if(!S)return{};if(EQC&&EQC.k===JSON.stringify(S.eq))return EQC.v;const v={};eqDefs().forEach(d=>{for(const k in d.st)v[k]=(v[k]||0)+d.st[k];});EQC={k:JSON.stringify(S.eq),v};return v;}
function tr(t){if(!S)return 0;let n=0;eqDefs().forEach(d=>(d.tr||[]).forEach(x=>{if(x===t)n++;}));return n;}
const traitFee=()=>1+0.05*tr('fee5')+0.1*tr('fee10');
function addItem(id,n){const d=itemDef(id);if(!d)return null;if(d.kind==='equip'){const it={u:S.nid++,id};S.inv.push(it);return it;}if(d.kind==='book'){if(!S.books[id])S.books[id]={ch:0,done:false};return d;}S.cons[id]=(S.cons[id]||0)+(n||1);return d;}
function equip(u){const it=S.inv.find(x=>x.u===u);if(!it)return;const d=itemDef(it.id);S.eq[d.slot]=u;EQC=null;SFX.equip();}
function unequip(slot){delete S.eq[slot];EQC=null;}
const rarBadge=r=>'<span class="rar'+(r==='mythic'?' r-myth':'')+'" style="--rc:'+RAR_C[r]+'">'+RAR_N[r]+'</span>';
const stTxt=st=>Object.entries(st||{}).map(x=>x[0]+'+'+x[1]).join(' ');
const shopMult=()=>(1-(S.discount&&S.discount.day===S.day?S.discount.pct:0))*(1-0.1*tr('shop'));

/* ---------- karakter spesial (Bintang Firma) ---------- */
function jobGrade(job){if(!S||S.track!=='own')return -1;let g=-1;for(const id in S.sp){const d=SPECIALS.get(id);if(d&&d.job===job&&!TAX_ROLES.includes(job))g=Math.max(g,gI(S.sp[id].grade));}return g;}
function jobBonus(k){const g=x=>jobGrade(x);switch(k){case 'kebersihan':return g('kebersihan')>=0?5*(g('kebersihan')+1):0;case 'admin':return g('admin')>=2?2:g('admin')>=0?1:0;case 'itcheck':return g('it')>=2?1:0;
  case 'legalP':return g('legal')>=0?1:0;case 'legalH':return g('legal')>=2?1:0;case 'ob':return g('ob')>=0?1:0;case 'resepsionis':return g('resepsionis')>=3?2:g('resepsionis')>=0?1:0;}return 0;}
function v3Hours(){if(!S)return 0;const b=S.buffs||{};let h=0.5*tr('hours');const k=jobGrade('kantin'),s=jobGrade('sopir');if(k>=0)h+=k>=2?1:0.5;if(s>=0)h+=s>=3?1:0.5;if(b.vit===S.day)h+=1;if(b.tired===S.day)h-=1;return h;}
const marketingQ=()=>{const g=jobGrade('marketing');return g<0?0:20*(g+1);};
const marketingMult=()=>1+0.25*marketingQ()/100;
const financeMult=()=>{const g=jobGrade('finance');return g<0?1:1-0.04*(g+1);};
function riskMult(){const g=jobGrade('satpam');return (g<0?1:1-0.1*(g+1))*(1-0.2*tr('risk'));}
function spActive(id){if(!S||S.track!=='own'||!S.sp[id])return false;const d=SPECIALS.get(id);if(!d)return false;return TAX_ROLES.includes(d.job)?S.staff.some(s=>s.sp===id):true;}
function staffCap(){if(S.track!=='own')return RANKS[S.rank].team.length;const c=OWN_OFF[S.office].cap;return S.firm?c:Math.min(3,c);}
function spJoinAll(){for(const id in S.sp){const d=SPECIALS.get(id);if(!d||!TAX_ROLES.includes(d.job)||S.staff.some(s=>s.sp===id))continue;if(S.staff.length>=staffCap()){S.sp[id].pending=true;continue;}
  const st=genStaff(S.sp[id].grade,false);st.name=d.n;st.g=d.look.g;st.look=d.look;st.sp=id;st.trait=d.trait;st.salary=SSAL[st.grade];S.staff.push(st);S.sp[id].pending=false;}}
function taskTopic(t){if(!t)return null;if(t.type==='konsultasi'){const c=getCase(t);return c?c.topic:null;}if(t.type==='kepatuhan')return TPL[t.data.tpl]?TPL[t.data.tpl].topic:null;
  if(t.type==='pendampingan'){const a=ARCS.get(t.data.arcId);return a?a.topic:null;}if(t.type==='litigasi'){const r=TRIALS.get(t.data.trialId);return r?r.topic:null;}return null;}
function specTopicMult(t){const tp=taskTopic(t);let m=1;if(spActive('kenzo')&&tp==='pph_badan_intl')m*=1.1;if(spActive('puspa')&&(tp==='pajak_intl'||tp==='adv_global'))m*=1.1;return m;}

/* ---------- karakter penting (afinitas & partner) ---------- */
function icd(id){const d=ICS.get(id);if(!d)return null;if(!S.icd[id])S.icd[id]={aff:0,met:false,lv:1,xp:0,grade:d.grade,stats:Object.assign({},d.stats),earned:0,ranks:{},hang:-1,gift:-1};return S.icd[id];}
const affRank=a=>Math.floor(a/10);
function icTopicHint(){if(!S||!CUR_TOPIC)return 0;for(const ic of ICS.values()){const x=S.icd[ic.id];if(x&&x.aff>=20&&ic.spec.includes(CUR_TOPIC))return 1;}return 0;}
function icGain(id,xp){const x=icd(id);if(!x)return 0;x.xp+=xp;let up=0;while(x.lv<5&&x.xp>=100*x.lv){x.xp-=100*x.lv;x.lv++;up++;for(const k in x.stats)x.stats[k]=Math.min(SCAP[x.grade],x.stats[k]+ri(1,3));}return up;}
function icEarn(id,c){const x=icd(id);if(x)x.earned=(x.earned||0)+c;}
function partnerComm(id){const d=ICS.get(id);return d?d.comm:0.25;}
const maxPartners=()=>Math.min(ICS.size,[2,3,4,6,8,8,8][S.office]||2);
function partnerTasks(made){if(!S||S.track!=='own')return;
  made.forEach(t=>{if(spActive('laras')&&Math.random()<0.2)t.grade=GRADES[Math.min(4,gI(t.grade)+1)];const q=marketingQ();if(q&&Math.random()<q/500)t.grade=GRADES[Math.min(4,gI(t.grade)+1)];});
  for(const pid of S.partners){const x=icd(pid),d=ICS.get(pid);if(!x||!d)continue;if(S.tasks.filter(t=>!t.done).length>=9)break;
    const ch=0.12+x.aff/600+gI(x.grade)*0.03;if(Math.random()>ch)continue;const ty=pick(d.spec.includes('kup_pp')?['konsultasi','pendampingan']:['konsultasi','kepatuhan']);const t=makeTask(ty);if(!t)continue;
    t.grade=GRADES[Math.min(4,Math.max(gI(t.grade),gI(x.grade)+(x.aff>=80?1:0)))];t.partner=pid;t.feeX=x.aff>=80?3:2;t.title='🤝 '+t.title;t.client=Object.assign({},t.client,{name:t.client.name+' (via '+d.n.split(' ')[0]+')'});S.tasks.push(t);made.push(t);}}
function canFormFirm(){return S.track==='own'&&!S.firm&&[...ICS.keys()].some(id=>(S.icd[id]||{}).aff>=50);}
function makePartner(id){const d=ICS.get(id);if(!d)return;if(!S.firm){S.firm={since:S.day,name:S.brand+' & Partners'};log('Mendirikan firma '+S.firm.name);}S.partners.push(id);log(d.n+' menjadi partner');save();
  setBg(ownRoom(S.office));say([{w:id,ex:'smile',t:(d.lines.r50||'Aku siap jadi partner.')},{w:'me',ex:'smile',t:'Selamat datang di '+S.firm.name+'.'},{w:'narr',t:'Partner membawa proyek bernilai tinggi. Mereka tidak digaji; mereka menerima komisi '+Math.round(d.comm*100)+'% dari fee proyek yang mereka bawa.',fx:()=>cutin('FIRMA!','#ffe27a')}],()=>{SFX.quest();checkAch();MENUS.car();});}

/* ---------- clue & keahlian ---------- */
function pGradeRaw(){let m=-1;for(const k in S.certs)m=Math.max(m,gI(CERT_GRADE[k]||'C'));return m;}
function isExpert(f){const L=(TOPICS[f.topic]||{}).lvl;if(pGradeRaw()>=gI(f.g))return true;if(S.certs.ukpC)return true;if(S.certs.ukpB&&(L==='A'||L==='B'))return true;if(S.certs.ukpA&&L==='A')return true;if(S.certs.adit&&['pajak_intl','adv_global','pph_badan_intl'].includes(f.topic))return true;return false;}
function noteFact(id,ok){if(ok){S.clues[id]=S.day+1;delete S.unclear[id];}else if(!S.clues[id])S.unclear[id]=S.day+1;}
const clueCount=()=>Object.keys(S.clues).length;
const topicClues=t=>Object.keys(S.clues).filter(id=>{const f=FACTS.get(id);return f&&f.topic===t;}).length;
function factPool(o){o=o||{};const cap=Math.min(4,Math.max(0,pGradeRaw()+1));return [...FACTS.values()].filter(f=>(!o.topics||o.topics.includes(f.topic))&&gI(f.g)<=(o.cap!=null?o.cap:cap));}
function factQ(f){const wrong=[1,2,3].filter(k=>f.o[k]!=null);const q={q:f.q,o:f.o,a:0,f};if(S.clues[f.id]){q.strike=shuffle(wrong).slice(0,Math.min(wrong.length,2+tr('clue')));q.clue='💡 Kamu ingat catatan ini ('+f.src+')';}return q;}
function caseClue(q){const c=q.c;if(!c)return q;const n=topicClues(c.topic);if(n>=2){const wrong=q.o.map((x,k)=>k).filter(k=>k!==q.a);q.strike=shuffle(wrong).slice(0,Math.min(wrong.length-1,1+tr('clue')));q.clue='💡 Catatanmu tentang '+TOPICS[c.topic].n+' ('+n+' clue) membantu mencoret opsi.';}return q;}

/* ---------- kuis interaktif (obrolan, quest, event, buku) ---------- */
function v3Quiz(cfg,done){const items=cfg.items.filter(Boolean);let i=0,ok=0,expertWrong=0;
  const step=()=>{if(i>=items.length){done&&done(ok,items.length,expertWrong);return;}const f=items[i];const opts=shuffle(f.o.map((x,k)=>({x,k})));
    P('<div class="box"><h3><span>'+esc(cfg.title)+' · '+(i+1)+'/'+items.length+'</span>'+gBadge(f.g)+'</h3>'+(cfg.sub?'<div class="mut">'+esc(cfg.sub)+'</div>':'')+(S.clues[f.id]?'<div class="clue">📌 Sudah ada di catatanmu</div>':'')+'<b>'+esc(f.q)+'</b>'+opts.map((o,k)=>'<button class="opt" data-k="'+o.k+'"><b>'+'ABCD'[k]+'.</b>'+esc(o.x)+'</button>').join('')+'<div id="fb"></div></div>');
    on('.opt',e=>{const right=+e.dataset.k===0;document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(+b.dataset.k===0)b.classList.add('good');else if(b===e)b.classList.add('bad');});
      const ex=!right&&cfg.penalty!==false&&isExpert(f);if(right){ok++;SFX.ok();}else{SFX.bad();if(ex){expertWrong++;shake();}}noteFact(f.id,right);
      $('#fb').innerHTML='<div class="item" style="margin-top:6px">'+(right?'<b style="color:var(--green)">Tepat! 📌 Dicatat sebagai clue ujian.</b>':ex?'<b style="color:var(--red)">Seharusnya kamu sudah menguasai ini.</b> <span class="mut">Kesalahan sebagai praktisi '+gBadge(GRADES[Math.max(0,pGradeRaw())])+' berdampak pada reputasi.</span>':'<b style="color:var(--orange)">Belum tepat, wajar karena masih belajar.</b> <span class="mut">Tidak ada penalti. Fakta masuk daftar review.</span>')+'<div class="mut" style="margin-top:4px">'+esc(f.f)+'<br><i>'+esc(f.src)+'</i></div></div><button class="btn gold" id="nx" style="width:100%;margin-top:6px">Lanjut</button>';
      on('#nx',()=>{i++;step();});save();});};step();}

/* ---------- mini-game ala arcade ---------- */
function miniTime(base){return base+10*tr('time');}
function runMini(game,done){setMusic('mini');const fin=(sc,max,label)=>{clearInterval(QT);QT=null;S.mini[game]=Math.max(S.mini[game]||0,sc);save();done(sc,max,label);};
  let end=Date.now();const tick=(el,cb)=>{clearInterval(QT);QT=setInterval(()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000));const e=$(el);if(e)e.textContent='⏱ '+l+'s';if(l<=0)cb();},250);};
  if(game==='blitz'){const pool=shuffle(factPool({cap:Math.min(4,Math.max(1,pGradeRaw()+1))}));let k=0,sc=0,combo=0,n=0;end=Date.now()+miniTime(40)*1000;
    const card=()=>{const f=pool[k%pool.length];k++;const truth=Math.random()<0.5;const alt=f.o[ri(1,f.o.length-1)];return{f,truth,txt:f.q+' → '+(truth?f.o[0]:alt)};};let cur=card();
    const r=()=>{P('<div class="box mini"><h3><span>⚡ Kuis Kilat Benar/Salah</span><span id="tm" class="tmr">⏱</span></h3><div class="row sp mut"><span>Skor '+sc+'</span><span>'+(combo>=3?'🔥 Combo ×'+combo:'Combo '+combo)+'</span></div><div class="mcard">'+esc(cur.txt)+'</div><div class="row"><button class="btn green big" id="bt" style="flex:1">✔ BENAR</button><button class="btn red big" id="bf" style="flex:1">✘ SALAH</button></div></div>');
      const ans=v=>{n++;if(v===cur.truth){sc++;combo++;SFX.tick();if(combo%5===0){SFX.combo();floater('+COMBO','#ffe27a');}}else{combo=0;SFX.bad();shake();}cur=card();r();};on('#bt',()=>ans(true));on('#bf',()=>ans(false));};
    r();tick('#tm',()=>fin(sc,n,sc+' benar dari '+n));return;}
  if(game==='memory'){const ps=shuffle(PAIRS.slice()).slice(0,6);const cards=shuffle(ps.flatMap((p,i)=>[{i,t:p[0]},{i,t:p[1]}]));let open=[],found=new Set(),moves=0,lock=false;end=Date.now()+miniTime(75)*1000;
    const r=()=>{P('<div class="box mini"><h3><span>🧠 Memori Tarif & Tenggat</span><span id="tm" class="tmr">⏱</span></h3><div class="mut">Pasangkan istilah dengan angkanya. Langkah '+moves+' · pasangan '+found.size+'/6</div><div class="mgrid">'+cards.map((c,k)=>'<button class="mtile '+(found.has(c.i)?'done':open.includes(k)?'open':'')+'" data-k="'+k+'">'+(found.has(c.i)||open.includes(k)?esc(c.t):'?')+'</button>').join('')+'</div></div>');
      on('.mtile',e=>{if(lock)return;const k=+e.dataset.k;if(found.has(cards[k].i)||open.includes(k))return;open.push(k);SFX.tick();if(open.length===2){moves++;const [a,b]=open;if(cards[a].i===cards[b].i){found.add(cards[a].i);open=[];SFX.ok();if(found.size===6)return fin(6,6,'Semua pasangan dalam '+moves+' langkah');r();}else{lock=true;r();setTimeout(()=>{open=[];lock=false;r();},700);}}else r();});};
    r();tick('#tm',()=>fin(found.size,6,found.size+' pasangan'));return;}
  if(game==='sortir'){const tpls=['unifikasi','ppn','op','badan'].filter(t=>COMPL.filter(c=>c.template===t).length>=6);const tk=pick(tpls);const items=shuffle(COMPL.filter(c=>c.template===tk)).slice(0,8);let k=0,ok=0;end=Date.now()+miniTime(45)*1000;
    const r=()=>{const it=items[k];P('<div class="box mini"><h3><span>📥 Sortir Kilat · '+esc(TPL[tk].n)+'</span><span id="tm" class="tmr">⏱</span></h3><div class="mut">'+(k+1)+'/'+items.length+' · tepat '+ok+'</div><div class="mcard">'+esc(it.t.replace('{V}',pick(CO1)+' '+pick(CO2)).replace('{F}',pick(FOR)).replace('{P}',pick(NAMES_M)))+'</div><div class="grid2">'+TPL[tk].cats.map(c=>'<button class="btn sm" data-c="'+c.id+'">'+esc(c.n)+'</button>').join('')+'</div></div>');
      on('[data-c]',e=>{if(e.dataset.c===it.c){ok++;SFX.tick();}else{SFX.bad();shake();toast(it.why);}k++;if(k>=items.length)return fin(Math.round(ok/items.length*100),100,ok+'/'+items.length+' tepat');r();});};
    r();tick('#tm',()=>fin(Math.round(ok/items.length*100),100,ok+'/'+items.length+' tepat'));return;}
  if(game==='calc'){const qs=shuffle(CALCS.slice()).slice(0,6).map(c=>{const v={};for(const n in c.v){const [a,b,s]=c.v[n];v[n]=a+s*ri(0,Math.floor((b-a)/s));}const ans=Math.round(new Function(...Object.keys(v),'return '+c.f)(...Object.values(v)));let t=c.t;for(const n in v)t=t.replace('{'+n+'}',v[n].toLocaleString('id-ID'));return{t,ans};});let k=0,ok=0;end=Date.now()+miniTime(90)*1000;
    const r=()=>{const q=qs[k];P('<div class="box mini"><h3><span>🧮 Hitung Cepat</span><span id="tm" class="tmr">⏱</span></h3><div class="mut">'+(k+1)+'/'+qs.length+' · tepat '+ok+'</div><div class="mcard">'+esc(q.t)+'</div><input class="txt" id="ci" inputmode="numeric" placeholder="Jawaban dalam rupiah, mis. 200000"><button class="btn gold" id="cs" style="width:100%;margin-top:6px">Jawab</button></div>');
      const sub=()=>{const v=+(($('#ci').value||'').replace(/[^0-9]/g,''));if(Math.abs(v-q.ans)<=Math.max(1,q.ans*0.001)){ok++;SFX.ok();}else{SFX.bad();shake();toast('Jawaban: '+fmtRp(q.ans));}k++;if(k>=qs.length)return fin(ok,qs.length,ok+'/'+qs.length+' tepat');r();};
      on('#cs',sub);const inp=$('#ci');if(inp){inp.focus();inp.onkeydown=e=>{if(e.key==='Enter')sub();};}};
    r();tick('#tm',()=>fin(ok,qs.length,ok+'/'+qs.length+' tepat'));return;}
  done(0,1,'');}
const MINI_N={blitz:'Kuis Kilat Benar/Salah',memory:'Memori Tarif & Tenggat',sortir:'Sortir Kilat',calc:'Hitung Cepat'};

/* ---------- hadiah & loot ---------- */
function rollLoot(tier){const w=tier==='high'?{rare:60,epic:35,unique:5}:tier==='mid'?{uncommon:65,rare:30,epic:5}:{common:55,uncommon:40,rare:5};let r=Math.random()*100,rr='common';for(const k in w){if(r<w[k]){rr=k;break;}r-=w[k];}
  const pool=[...ITEMS.values()].filter(d=>d.kind==='equip'&&d.r===rr);return pick(pool.length?pool:[...ITEMS.values()].filter(d=>d.kind==='equip'&&d.r==='common'));}
function lootModal(d,cb){addItem(d.id);SFX.rar(d.r);const m=modal('<div class="loot" style="--rc:'+RAR_C[d.r]+'"><div class="lic">'+(SLOTS.find(s=>s[0]===d.slot)||['','🎁'])[1]+'</div><h3>'+esc(d.n)+'</h3>'+rarBadge(d.r)+'<div class="mut" style="margin:6px 0">'+stTxt(d.st)+(d.tr&&d.tr.length?'<br>✨ '+d.tr.map(t=>TRAITS[t]).join(' · '):'')+'</div><i class="mut">'+esc(d.d||'')+'</i></div><button class="btn gold" id="ok" style="width:100%;margin-top:8px">Simpan ke tas</button>');if(RAR.indexOf(d.r)>=3)cutin(RAR_N[d.r].toUpperCase()+'!',RAR_C[d.r]);on('#ok',()=>{closeModal();cb&&cb();},m);}
function giveReward(r,cb){const out=[];if(!r)return cb&&cb(out);
  if(r.money){S.money+=r.money;out.push('+'+fmtRp(r.money));}if(r.rep){S.rep+=r.rep;out.push('Reputasi +'+r.rep);}if(r.tickets){S.tickets+=r.tickets;out.push('🎟️ +'+r.tickets);}
  for(const k in (r.stats||{})){S.stats[k]+=r.stats[k];out.push(k+' +'+r.stats[k]);}for(const k in (r.aff||{})){addAff(k,r.aff[k],true);out.push('💞 '+(ICS.get(k)||{n:k}).n.split(' ')[0]+' +'+r.aff[k]);}
  const after=()=>{if(r.recruit){recruitSpecial(r.recruit,()=>cb&&cb(out));return;}cb&&cb(out);};
  if(r.item){const d=itemDef(r.item);if(d&&d.kind==='equip'){lootModal(d,after);return;}if(d){addItem(r.item);out.push('🎁 '+d.n);}}
  if(r.loot){lootModal(rollLoot(r.loot),after);return;}after();}

/* ---------- afinitas ---------- */
function addAff(id,n,silent){const x=icd(id),d=ICS.get(id);if(!x||!d)return;const before=x.aff;x.aff=clamp(Math.round(x.aff+n),0,100);x.met=true;const crossed=[20,40,50,60,80,100].filter(t=>before<t&&x.aff>=t);
  crossed.forEach(t=>{x.ranks[t]=S.day+1;S.flags.relNew=1;if(t===100&&d.gift100&&!S.flags['g100_'+id]){S.flags['g100_'+id]=1;x.pendingGift=d.gift100;}});if(!silent&&crossed.length)SFX.aff();return crossed;}
function affMult(){return (1+eff('KOM')/150)*(1+0.2*tr('aff'));}
const AFF_PERK=[[20,'+1 petunjuk untuk tugas di bidang keahliannya'],[40,'Kiriman hadiah tiap bulan'],[50,'Bisa diajak menjadi partner firma'],[80,'Sebagai partner membawa proyek grade lebih tinggi, fee ×3'],[100,'Memberimu benda pusaka pribadinya']];
function relDot(){return !!(S&&S.flags.relNew);}

/* ---------- event acak ---------- */
function maybeEvent(when,cont){const chance={work:0.3,eve:0.22}[when]||0;if(!S||Math.random()>chance)return cont();
  const pool=[...EVENTS.values()].filter(e=>e.when===when&&(S.evLast[e.id]||-99)<S.day-3&&(!e.req.level||S.level>=e.req.level));if(!pool.length)return cont();const e=pick(pool);S.evLast[e.id]=S.day;runEvent(e,cont);}
function runEvent(e,cont){let who=e.who,look=null,name=null;if(who==='client'){look=genLook();name=coName();}if(who==='ic'){const met=[...ICS.keys()];who=pick(met);}
  const lines=e.lines.map(t=>({w:who==='client'?'client':who,look,name,ex:'talk',t}));const fin=out=>{if(out&&out.length)toast('✨ '+e.title+': '+out.join(', '));save();cont();};
  setMusic('quest');P('<div class="box"><h3>❗ '+esc(e.title)+'</h3><div class="mut">Event acak</div></div>');
  say([{w:'narr',t:'❗ '+e.title},...lines],()=>{const a=e.act||{};
    if(a.facts){const fs=a.facts.map(id=>FACTS.get(id)).filter(Boolean);return v3Quiz({title:e.title,items:fs},(ok,n,ew)=>{if(ok===n)return giveReward(e.reward,fin);if(ew){S.rep=Math.max(0,S.rep-1);toast('Reputasi −1');}fin([]);});}
    if(a.loot)return lootModal(rollLoot(a.loot),()=>fin([]));
    if(a.vip){const t=makeTask('konsultasi');if(t){t.grade=GRADES[Math.min(4,gI(t.grade)+1)];t.feeX=1.5;t.title='⭐ VIP: '+t.title;t.due=S.day+1;S.tasks.push(t);return fin(['Tugas VIP masuk inbox']);}return fin([]);}
    if(a.hours){S.hours+=a.hours;return fin(['+'+a.hours+' jam kerja hari ini']);}
    if(a.mini)return runMini(a.mini,(sc)=>{if(sc>=(a.min||1))return giveReward(e.reward,fin);fin(['Skor '+sc]);});
    if(a.icMeet){addAff(who,3);return fin(['💞 '+NPC[who].n.split(' ')[0]+' +3']);}
    if(a.discount){S.discount={day:S.day,pct:a.discount};return fin(['Diskon belanja hari ini']);}
    giveReward(e.reward,fin);});}

/* ---------- harian & bulanan ---------- */
function v3Day(){const b=S.buffs;if(b.temp&&b.temp.day<S.day)delete b.temp;
  if(Math.random()<0.12){const e=[...EVENTS.values()].find(x=>x.when==='morning');if(e&&e.act&&e.act.discount){S.discount={day:S.day,pct:e.act.discount};setTimeout(()=>toast('🛍️ '+e.title+': diskon '+Math.round(e.act.discount*100)+'% di menu Belanja hari ini'),900);}}
  if(!S.dq||S.dq.day!==S.day){const pool=shuffle(factPool());S.dq={day:S.day,list:[0,1].map(i=>{const fs=pool.slice(i*2,i*2+2).map(f=>f.id);const f=FACTS.get(fs[0]);return f?{id:'dq'+S.day+'_'+i,title:'Pertanyaan warga: '+TOPICS[f.topic].n,facts:fs,done:false,reward:{money:Math.round(2e5*GMULT[Math.max(0,pGradeRaw())]),tickets:20}}:null;}).filter(Boolean)};}
  if(S.day%DPW===0)for(const id in S.icd)if(S.icd[id].met)icGain(id,5);}
function v3Month(lines){if(S.track==='own'){let sal=0;for(const id in S.sp){const d=SPECIALS.get(id);if(d&&!TAX_ROLES.includes(d.job)){sal+=Math.round(SSAL[S.sp[id].grade]*0.35*(1+0.1*(S.sp[id].lv-1)));spGain(id,30);}}sal=Math.round(sal*financeMult());if(sal){S.money-=sal;lines.push(['Gaji Bintang Firma (pendukung)',-sal]);}
    if(S.commM){lines.push(['Komisi partner (sudah dipotong dari fee)',-S.commM]);S.commM=0;}}
  for(const id in S.icd){const x=S.icd[id];if(!x.met)continue;icGain(id,20);if(x.aff>=40){const d=rollLoot(x.aff>=80?'mid':'low');addItem(d.id);lines.push(['🎁 Kiriman '+ICS.get(id).n.split(' ')[0]+': '+d.n+' ('+RAR_N[d.r]+')',0]);}}
  checkAch();}
function spGain(id,xp){const x=S.sp[id];if(!x)return 0;x.xp+=xp;let up=0;while(x.lv<5&&x.xp>=100*x.lv){x.xp-=100*x.lv;x.lv++;up++;}return up;}
function checkAch(){if(!S)return;const got=[];for(const a of ACHS){if(S.achs[a.id])continue;const c=a.cond;let ok=false;
    if(c.cert)ok=!!S.certs[c.cert];if(c.firm)ok=!!S.firm;if(c.specials)ok=Object.keys(S.sp).length>=c.specials;if(c.clues)ok=clueCount()>=c.clues;if(c.tasks)ok=S.tot.tasks>=c.tasks;if(c.stat)ok=Object.entries(c.stat).every(([k,v])=>S.stats[k]>=v);
    if(ok){S.achs[a.id]=S.day+1;const d=itemDef(a.item);if(d)addItem(a.item);got.push(a.n+(d?' → '+d.n+' ('+RAR_N[d.r]+')':''));}}
  if(got.length){SFX.quest();toast('🏆 Pencapaian: '+got.join(' · '));log('Pencapaian: '+got.join(' · '));}}

/* ---------- malam: indoor / outdoor ala Persona ---------- */
function evening(){if(S.eve<=0)return lobby();sceneLobby('neutral');const dow=dp(S.day).dow;const here=[...ICS.values()].filter(ic=>ic.days.includes(dow));
  P('<div class="box"><h3><span>'+(S.phase==='libur'?'🏖️ Akhir pekan':'🌙 Malam')+'</span><span class="mut">'+S.eve+' slot · '+statChip('STA','slot '+eveSlots())+'</span></h3><div class="mut">Satu kegiatan per slot. Pilih di rumah atau keluar.</div>'+
    '<div class="row" style="margin-top:8px"><button class="btn big" id="bIn" style="flex:1">🏠 Indoor<br><span class="mut" style="font-size:11px">baca buku, belajar, menulis</span></button><button class="btn gold big" id="bOut" style="flex:1">🌃 Outdoor<br><span style="font-size:11px">relasi, quest, mini-game</span></button></div>'+
    (here.length?'<div class="mut" style="margin-top:8px">Malam ini: '+here.map(ic=>esc(ic.n.split(' ')[0])+' di '+esc((LOCS.get(ic.loc)||{}).n||ic.loc)).join(' · ')+'</div>':'')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('#bIn',indoor);on('#bOut',()=>maybeEvent('eve',outdoorMap));}
function indoor(){sceneLobby('neutral');const sjA=SIDE.find(s=>s.id==='artikel'),sjK=SIDE.find(s=>s.id==='konten');const books=Object.keys(S.books).filter(id=>!S.books[id].done&&BOOKS.get(id));const unc=Object.keys(S.unclear).filter(id=>FACTS.get(id));
  const A=[['read','📖','Baca buku',books.length?books.length+' buku belum selesai · clue ujian + stat':'Beli buku di Belanja atau Toko Buku',!books.length],['self','📝','Belajar mandiri','3 soal kasus · penguasaan topik naik'],['review','🔁','Review catatan',unc.length?unc.length+' fakta belum dipahami · jawab benar jadi clue':'Belum ada fakta untuk direview',!unc.length],
    ['sj_artikel','✍️','Tulis artikel',sjA?'Honor kecil, tiap 10 artikel jadi buku':''],['sj_konten','🎥','Bikin konten edukasi',sjK&&sjK.req(S)?'Pengikut & iklan bulanan':'🔒 '+(sjK?sjK.reqT:''),!(sjK&&sjK.req(S))],['practice','🎮','Latihan mini-game','Tanpa tiket · XP kecil'],['gym','🤸','Olahraga di rumah','STA +1 (peluang 60%) · Rp200 rb'],['rest','🛌','Istirahat total','Besok +1 jam kerja']];
  P('<div class="box"><h3><span>🏠 Indoor</span><span class="mut">'+S.eve+' slot</span></h3>'+A.map(a=>'<button class="opt" data-a="'+a[0]+'" '+(a[4]?'disabled style="opacity:.5"':'')+'><b>'+a[1]+'</b>'+esc(a[2])+'<br><span class="mut">'+esc(a[3])+'</span></button>').join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',evening);on('[data-a]',e=>{const a=e.dataset.a;if(a==='read')return readBook();if(a==='review')return reviewNotes();if(a==='practice')return practice();doEve(a);});}
function readBook(){const books=Object.keys(S.books).filter(id=>!S.books[id].done&&BOOKS.get(id));
  P('<div class="box"><h3>📖 Pilih buku</h3>'+books.map(id=>{const b=BOOKS.get(id),st=S.books[id];return '<button class="opt" data-b="'+id+'"><b>📘</b>'+esc(b.n)+'<br><span class="mut">Bab '+st.ch+'/'+b.ch.length+' · selesai: '+stTxt(b.st)+'</span></button>';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',indoor);on('[data-b]',e=>{const id=e.dataset.b,b=BOOKS.get(id),st=S.books[id];useSlot();setMusic('study');const ch=b.ch.slice(st.ch,st.ch+2).map(f=>FACTS.get(f)).filter(Boolean);SFX.page();
    v3Quiz({title:b.n,sub:'Baca bab lalu jawab pertanyaan di akhir bab',items:ch,penalty:false},(ok,n)=>{st.ch+=n;let msg='Bab '+st.ch+'/'+b.ch.length+' · '+ok+' clue baru';if(st.ch>=b.ch.length){st.done=true;for(const k in b.st)S.stats[k]+=b.st[k];msg='Buku selesai! '+stTxt(b.st);SFX.quest();}addXP(6);save();toast('📖 '+msg);lobby();});});}
function reviewNotes(){const ids=shuffle(Object.keys(S.unclear).filter(id=>FACTS.get(id))).slice(0,3);useSlot();setMusic('study');v3Quiz({title:'Review catatan',items:ids.map(id=>FACTS.get(id)),penalty:false},(ok,n)=>{addXP(4*ok);save();toast('🔁 '+ok+'/'+n+' menjadi clue');lobby();});}
function practice(){P('<div class="box"><h3>🎮 Latihan mini-game</h3>'+Object.keys(MINI_N).map(g=>'<button class="opt" data-g="'+g+'"><b>🕹️</b>'+MINI_N[g]+'<br><span class="mut">Rekor: '+(S.mini[g]||0)+'</span></button>').join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',indoor);on('[data-g]',e=>{useSlot();runMini(e.dataset.g,(sc,max,label)=>{addXP(5);save();toast('🎮 '+label);lobby();});});}
function locReqOK(l){return !l.req||(!l.req.rep||S.rep>=l.req.rep);}
function questAvail(q){if(S.qdone[q.id])return false;const r=q.req||{};if(r.level&&S.level<r.level)return false;if(r.rep&&S.rep<r.rep)return false;if(r.grade&&pGradeRaw()<gI(r.grade))return false;if(r.clues&&clueCount()<r.clues)return false;return true;}
function spCondOK(sp){const c=sp.cond||{};if(c.quest)return false;if(c.level&&S.level<c.level)return false;if(c.vehicle!=null&&S.vehicle<c.vehicle)return false;if(c.rep&&S.rep<c.rep)return false;if(c.specials&&Object.keys(S.sp).length<c.specials)return false;if(c.clues&&clueCount()<c.clues)return false;if(c.cert&&!S.certs[c.cert])return false;if(c.aff)for(const k in c.aff)if(((S.icd[k]||{}).aff||0)<c.aff[k])return false;return true;}
function spHint(sp){const c=sp.cond||{},L=(LOCS.get(sp.loc)||{}).n||sp.loc;if(c.quest){const q=QUESTS.get(c.quest);return 'Selesaikan quest "'+(q?q.title:c.quest)+'"';}const h=[];if(c.mini)h.push('menang '+MINI_N[c.mini]);if(c.level)h.push('Lv '+c.level);if(c.vehicle!=null)h.push('punya '+VEH[c.vehicle].n);if(c.rep)h.push('reputasi '+c.rep);if(c.specials)h.push(c.specials+' Bintang Firma');if(c.clues)h.push(c.clues+' clue');if(c.cert)h.push('lulus '+CERT_NAME[c.cert]);if(c.aff)for(const k in c.aff)h.push('afinitas '+(ICS.get(k)||{n:k}).n.split(' ')[0]+' '+c.aff[k]);return L+(h.length?' · '+h.join(', '):'');}
function outdoorMap(){sceneLobby('smile');const dow=dp(S.day).dow;
  P('<div class="box"><h3><span>🌃 Peta kota</span><span class="mut">'+S.eve+' slot · '+DOW[dow]+'</span></h3><div class="grid2">'+[...LOCS.values()].map(l=>{const ics=[...ICS.values()].filter(ic=>ic.loc===l.id&&ic.days.includes(dow));const qs=[...QUESTS.values()].filter(q=>q.loc===l.id&&questAvail(q));const sp=[...SPECIALS.values()].filter(s=>s.loc===l.id&&!S.sp[s.id]&&spCondOK(s));const lock=!locReqOK(l);
    return '<button class="loc" data-l="'+l.id+'" '+(lock?'disabled':'')+'><b>'+l.ic+' '+esc(l.n)+'</b><span class="mut">'+(lock?'🔒 reputasi '+l.req.rep:esc(l.d))+'</span><span>'+(ics.length?'💞'+ics.length+' ':'')+(qs.length?'❗'+qs.length+' ':'')+(sp.length?'❓ ':'')+(l.id==='kampus'&&S.dq&&S.dq.list.some(d=>!d.done)?'📋 ':'')+'</span></button>';}).join('')+'</div></div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',evening);on('[data-l]',e=>locView(e.dataset.l));}
const LOC_BG={kafe:{wall:'#3b2a1a',floor:'#6b4a2a',win:'big',night:true,props:['plant','shelf','frames'],desk:'table',deskX:80,deskY:244},tokobuku:{wall:'#f3efe6',floor:'#c9b79c',props:['shelf','plant','frames'],win:'small'},gym:{wall:'#2a2a2a',floor:'#5a3a2a',props:['trophy','spot'],win:'small'},
  jazz:{wall:'#2a0f1a',floor:'#3b2a1a',props:['curtain','spot','sofa'],night:true},lounge:{wall:'#1b2233',floor:'#2a2f3a',win:'pano',night:true,props:['sofa','plant','art']},catur:{wall:'#e8e1d0',floor:'#8a6a4a',props:['clocks','shelf','frames'],desk:'table',deskX:80,deskY:244},
  kebun:{wall:'#cfe8c4',floor:'#7a9a5a',win:'pano',props:['plant']},golf:{wall:'#bfe3ff',floor:'#5aa05a',win:'pano',props:['plant']},arcade:{wall:'#1a0f2e',floor:'#2a1a4a',props:['screen','spot'],night:true,board:'ARENA KUIS'},
  kampus:{wall:'#f3efe6',floor:'#c9b79c',props:['whiteboard','plant'],board:'PAPAN QUEST'},pasar:{wall:'#f0d9b5',floor:'#a08060',props:['plant','shelf'],win:'big'},mall:{wall:'#f5f5f5',floor:'#d0d0d0',win:'big',props:['plant','art','sofa']}};
function locScene(id){setVeh(false);setBg(room(LOC_BG[id]||{wall:'#e8eef3',floor:'#b0a38f'}));}
function locView(id){const l=LOCS.get(id);if(!l)return outdoorMap();locScene(id);setMusic(id==='arcade'?'mini':id==='jazz'||id==='lounge'?'evening':'quest');const dow=dp(S.day).dow;
  const ics=[...ICS.values()].filter(ic=>ic.loc===id&&ic.days.includes(dow));const qs=[...QUESTS.values()].filter(q=>q.loc===id&&questAvail(q));const sps=[...SPECIALS.values()].filter(s=>s.loc===id&&!S.sp[s.id]&&spCondOK(s));
  if(ics.length)setChars(ics.map((ic,k)=>({w:ic.id,pos:k?'right':'center',ex:'smile'})));else setChars([]);const gi=Math.max(0,pGradeRaw());
  const acts=[];(l.acts||[]).forEach(a=>{if(a==='blitz')acts.push(['blitz','⚡','Kuis kilat kafe','Gratis · tiket & uang saku']);if(a==='net')acts.push(['net','🥂','Networking','NET +1, reputasi +1 · '+fmtRp(1e6*(1+gi))]);if(a==='net_vip')acts.push(['net_vip','🍸','Networking eksekutif','NET +1, reputasi +2 · '+fmtRp(5e6*(1+gi))+' · reputasi ≥20']);
    if(a.startsWith('train_'))acts.push([a,'🏋️','Latihan '+a.slice(6),a.slice(6)+' +1 (peluang 60%) · '+fmtRp(3e5*(1+gi))]);if(a==='arcade')acts.push(['arcade','🕹️','Main mini-game','Rp50 rb · tiket hadiah · 🎟️ '+S.tickets]);if(a==='side')acts.push(['side','🎤','Mengajar / seminar / dosen tamu','Side income · pertanyaan audiens']);if(a==='shop'||a==='books')acts.push(['shop','🛒','Belanja','Tidak memakai slot']);});
  const dqs=id==='kampus'&&S.dq?S.dq.list.filter(d=>!d.done):[];
  P('<div class="box"><h3><span>'+l.ic+' '+esc(l.n)+'</span><span class="mut">'+S.eve+' slot</span></h3><div class="mut">'+esc(l.d)+'</div>'+
    ics.map(ic=>{const x=icd(ic.id);return '<button class="opt" data-ic="'+ic.id+'"><b>💞</b>'+esc(ic.n)+' '+gBadge(x.grade,x.lv)+'<br><span class="mut">'+esc(ic.role)+' · afinitas '+x.aff+'/100'+(S.partners.includes(ic.id)?' · partner':'')+'</span></button>';}).join('')+
    qs.map(q=>'<button class="opt" data-q="'+q.id+'"><b>❗</b>Quest: '+esc(q.title)+' '+gBadge(q.grade,q.stars)+'<br><span class="mut">'+esc(q.intro[0].slice(0,90))+'</span></button>').join('')+
    dqs.map(d=>'<button class="opt" data-dq="'+d.id+'"><b>📋</b>'+esc(d.title)+'<br><span class="mut">Quest harian · '+fmtRp(d.reward.money)+' · 🎟️ '+d.reward.tickets+'</span></button>').join('')+
    sps.map(s=>'<button class="opt" data-sp="'+s.id+'"><b>❓</b>Seseorang menarik perhatianmu…<br><span class="mut">'+esc(JOBS[s.job])+' · ajak bicara</span></button>').join('')+
    acts.map(a=>'<button class="opt" data-a="'+a[0]+'"><b>'+a[1]+'</b>'+esc(a[2])+'<br><span class="mut">'+esc(a[3])+'</span></button>').join('')+
    (!ics.length&&!qs.length&&!sps.length&&!acts.length&&!dqs.length?'<p class="mut">Sepi malam ini.</p>':'')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali ke peta</button>');
  on('#bk',outdoorMap);on('[data-ic]',e=>hangout(e.dataset.ic,id));on('[data-q]',e=>runQuest(QUESTS.get(e.dataset.q)));on('[data-dq]',e=>runDaily(e.dataset.dq));on('[data-sp]',e=>approachSpecial(SPECIALS.get(e.dataset.sp)));on('[data-a]',e=>locAct(e.dataset.a,id));}
function locAct(a,lid){const gi=Math.max(0,pGradeRaw());
  if(a==='shop')return MENUS.shop(lid==='tokobuku'?'book':'equip',()=>locView(lid));
  if(a==='net')return doEve('net');if(a==='side')return eveningV2();
  if(a==='net_vip'){const c=5e6*(1+gi);if(S.rep<20)return toast('Butuh reputasi 20');if(S.money<c)return toast('Uang kurang');S.money-=c;useSlot();S.stats.NET++;S.rep+=2;SFX.coin();toast('🍸 NET +1, reputasi +2');return lobby();}
  if(a.startsWith('train_')){const k=a.slice(6),c=3e5*(1+gi);if(S.money<c)return toast('Uang kurang');S.money-=c;useSlot();if(Math.random()<.6){S.stats[k]++;SFX.ok();toast('💪 '+k+' +1');}else toast('Latihan belum membuahkan hasil');save();return lobby();}
  if(a==='blitz'){useSlot();return runMini('blitz',(sc,max,label)=>{const t=sc*6,m=sc*2e4;S.tickets+=t;S.money+=m;save();modal('<h3>⚡ Kuis kilat kafe</h3><p>'+esc(label)+'</p><p>🎟️ +'+t+' tiket · '+fmtRp(m)+'</p><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});}
  if(a==='arcade')return arcade();}
function arcade(){locScene('arcade');setMusic('mini');const PRIZE=[['kopi_tubruk',30],['vitamin',60],['permen',60],['jamu',60],['teh_hijau',120],['protein',400],['kac_antibiru',250],['pena_gel',150],['jam_smart',450],['kac_titan',900],['parfum_niche',700]];
  P('<div class="box"><h3><span>🕹️ Arena Kuis</span><span class="mut">🎟️ '+S.tickets+' · '+S.eve+' slot</span></h3>'+Object.keys(MINI_N).map(g=>'<button class="opt" data-g="'+g+'" '+(S.eve>0?'':'disabled')+'><b>🎮</b>'+MINI_N[g]+'<br><span class="mut">Rp50 rb · rekor '+(S.mini[g]||0)+'</span></button>').join('')+'</div>'+
    '<div class="box"><h3>🎁 Konter hadiah</h3>'+PRIZE.map(([id,t])=>{const d=itemDef(id);return d?'<div class="item row sp"><span>'+esc(d.n)+' '+(d.r?rarBadge(d.r):'')+'</span><button class="btn sm" data-p="'+id+'" data-t="'+t+'" '+(S.tickets>=t?'':'disabled')+'>🎟️ '+t+'</button></div>':'';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali ke peta</button>');
  on('#bk',outdoorMap);on('[data-p]',e=>{const t=+e.dataset.t;if(S.tickets<t)return;S.tickets-=t;const d=itemDef(e.dataset.p);if(d.kind==='equip')lootModal(d,arcade);else{addItem(d.id);toast('🎁 '+d.n);arcade();}save();});
  on('[data-g]',e=>{if(S.money<5e4)return toast('Uang kurang');S.money-=5e4;useSlot();const g=e.dataset.g;runMini(g,(sc,max,label)=>{const t={blitz:sc*8,memory:sc*15,sortir:Math.round(sc/2),calc:sc*15}[g];S.tickets+=t;save();modal('<h3>🕹️ '+MINI_N[g]+'</h3><p>'+esc(label)+'</p><p>🎟️ +'+t+' tiket</p><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();S.eve>0?arcade():lobby();});});});}
function hangout(id,lid){const ic=ICS.get(id),x=icd(id);if(x.hang===S.day)return toast('Kalian sudah bertemu malam ini');useSlot();x.hang=S.day;locScene(lid||ic.loc);setChars([{w:id,ex:'smile'}]);
  const first=!x.met;x.met=true;const r=affRank(x.aff);const talk=first?ic.lines.meet:pick([ic.bio,'Gimana kabarmu? Aku baru baca aturan baru soal '+TOPICS[ic.spec[0]].n+'.','Ayo kita bahas satu kasus, biar otak tetap tajam.']);
  say([{w:id,ex:'talk',t:talk},{w:id,ex:'smirk',t:'Coba jawab pertanyaanku, ya. Ini soal '+TOPICS[ic.spec[0]].n+'.'}],()=>{const pool=shuffle(factPool({topics:ic.spec}));const pref=pool.filter(f=>!S.clues[f.id]);const items=(pref.length>=2?pref:pool).slice(0,2);
    v3Quiz({title:'Obrolan dengan '+ic.n.split(' ')[0],items},(ok,n,ew)=>{const gain=Math.round((2+6*ok)*affMult())-3*ew;const crossed=addAff(id,gain)||[];if(ew)S.rep=Math.max(0,S.rep-1);icGain(id,10);addXP(3);
      const lines=[{w:id,ex:ok===n?'smile':ew?'angry':'neutral',t:ok===n?'Mantap! Kamu memang bisa diandalkan.':ew?'Hmm, untuk praktisi sekelasmu, jawaban tadi mengecewakan.':'Tidak apa-apa, sekarang kamu sudah tahu.'}];
      crossed.forEach(t=>{const k={20:'r20',50:'r50',80:'r80',100:'r100'}[t];if(k&&ic.lines[k])lines.push({w:id,ex:'smile',t:ic.lines[k]});const pk=AFF_PERK.find(p=>p[0]===t);if(pk)lines.push({w:'narr',t:'💞 Afinitas '+t+': '+pk[1],fx:()=>cutin('RANK UP!','#ffb3d1')});});
      say(lines,()=>{const after=()=>{if(x.pendingGift){const d=itemDef(x.pendingGift);delete x.pendingGift;if(d)return lootModal(d,()=>giftOffer(id,lid));}giftOffer(id,lid);};after();});});});}
function giftOffer(id,lid){const ic=ICS.get(id),x=icd(id);const gifts=Object.keys(S.cons).filter(k=>S.cons[k]>0&&(itemDef(k)||{}).kind==='gift');
  P('<div class="box"><h3><span>💞 '+esc(ic.n)+'</span><span class="mut">afinitas '+x.aff+'/100</span></h3><div class="bar"><i style="width:'+x.aff+'%;background:linear-gradient(90deg,#ff8fb8,#ff4d6d)"></i></div>'+
    (gifts.length&&x.gift!==S.day?'<div class="mut" style="margin-top:6px">Beri hadiah? (sekali per hari)</div>'+gifts.map(g=>'<button class="opt" data-g="'+g+'"><b>🎁</b>'+esc(itemDef(g).n)+' ×'+S.cons[g]+'</button>').join(''):'<div class="mut" style="margin-top:6px">'+(gifts.length?'Hadiah sudah diberikan hari ini.':'Beli hadiah di menu Belanja untuk mempercepat afinitas.')+'</div>')+'</div><button class="btn gold" id="bk" style="width:100%">Selesai</button>');
  on('#bk',()=>{save();lobby();});on('[data-g]',e=>{const g=e.dataset.g;S.cons[g]--;x.gift=S.day;const liked=ic.likes.includes(g);const cr=addAff(id,Math.round((liked?8:3)*affMult()))||[];SFX.aff();toast(liked?'😍 '+ic.n.split(' ')[0]+' sangat suka hadiahnya!':'🙂 Terima kasih!');save();
    if(cr.length){const lines=cr.map(t=>{const k={20:'r20',50:'r50',80:'r80',100:'r100'}[t];return k&&ic.lines[k]?{w:id,ex:'smile',t:ic.lines[k]}:null;}).filter(Boolean);if(lines.length)return say(lines,()=>giftOffer(id,lid));}giftOffer(id,lid);});}
function runQuest(q){if(!q)return;useSlot();locScene(q.loc);const giver=NPC[q.giver]?q.giver:'narr';setMusic('quest');
  say([{w:'narr',t:'❗ Quest: '+q.title},...q.intro.map(t=>({w:giver,ex:'talk',t}))],()=>{let si=0,fail=false,ew=0;
    const next=()=>{if(fail||si>=q.steps.length)return end();const st=q.steps[si++];
      if(st.type==='quiz'){const items=st.facts?st.facts.map(id=>FACTS.get(id)):shuffle(factPool({cap:4})).slice(0,st.topicMix||5);v3Quiz({title:q.title,items},(ok,n,e)=>{ew+=e;if(ok<Math.ceil(n*0.6))fail=true;next();});}
      else if(st.type==='mini'){runMini(st.game,(sc,max,label)=>{toast('🎮 '+label);if(sc<(st.min||1))fail=true;next();});}else next();};
    const end=()=>{if(fail){if(ew){S.rep=Math.max(0,S.rep-2);if(ICS.get(q.giver))addAff(q.giver,-3,true);}save();say([{w:giver,ex:'sad',t:'Belum berhasil kali ini. Coba lagi lain malam, ya.'}],lobby);return;}
      S.qdone[q.id]=S.day+1;SFX.quest();cutin('QUEST CLEAR!','#7cf0c0');say([{w:giver,ex:'smile',t:q.outro||'Terima kasih banyak!'}],()=>giveReward(q.reward,out=>{save();modal('<h3>✅ '+esc(q.title)+'</h3><p>'+(out.length?out.map(esc).join('<br>'):'Selesai')+'</p><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();checkAch();lobby();});}));};next();});}
function runDaily(did){const d=S.dq.list.find(x=>x.id===did);if(!d)return;useSlot();locScene('kampus');setMusic('quest');v3Quiz({title:d.title,items:d.facts.map(id=>FACTS.get(id))},(ok,n,ew)=>{d.done=true;if(ok===n){giveReward(d.reward,out=>{save();toast('📋 '+out.join(', '));lobby();});}else{if(ew)S.rep=Math.max(0,S.rep-1);save();toast('📋 Belum sempurna, tanpa hadiah');lobby();}});}
function approachSpecial(sp){if(!sp)return;useSlot();locScene(sp.loc);setChars([{w:'sp_'+sp.id,ex:'talk'}]);
  say([{w:'sp_'+sp.id,ex:'talk',t:sp.bio},{w:'sp_'+sp.id,ex:'smirk',t:sp.cond.mini?'Kalau kamu bisa mengalahkanku di '+MINI_N[sp.cond.mini]+', aku ikut denganmu.':'Jawab pertanyaanku dulu. Kalau benar semua, aku percaya padamu.'}],()=>{
    const win=()=>recruitSpecial(sp.id,lobby),lose=()=>say([{w:'sp_'+sp.id,ex:'neutral',t:'Belum kali ini. Datang lagi lain malam.'}],lobby);
    if(sp.cond.mini)return runMini(sp.cond.mini,(sc)=>sc>=sp.cond.score?win():lose());
    const fs=((sp.challenge||{}).facts||[]).map(id=>FACTS.get(id)).filter(Boolean);v3Quiz({title:'Tantangan '+sp.n,items:fs,penalty:false},(ok,n)=>ok===n?win():lose());});}
function recruitSpecial(id,cb){const d=SPECIALS.get(id);if(!d||S.sp[id])return cb&&cb();S.sp[id]={grade:d.grade,lv:1,xp:0,joined:S.day};S.flags.relNew=1;if(S.track==='own')spJoinAll();else if(TAX_ROLES.includes(d.job))S.sp[id].pending=true;log('Bintang Firma: '+d.n);save();
  setChars([{w:'sp_'+id,ex:'smile'}]);SFX.rar(gI(d.grade)>=3?'legendary':'epic');say([{w:'sp_'+id,ex:'smile',t:'Mulai sekarang aku ikut denganmu!',fx:()=>cutin('BINTANG BARU!','#ffe27a')},{w:'narr',t:d.n+' ('+JOBS[d.job]+', '+d.grade+') bergabung ke koleksi Bintang Firma. '+d.trait+'.'+(S.track!=='own'?' Ia mulai bekerja saat kamu membuka praktik sendiri.':'')}],()=>{checkAch();cb&&cb();});}

/* ---------- ujian dengan clue ---------- */
function takeExam(ex){if(S.money<ex.fee){toast('Biaya kurang');return;}S.money-=ex.fee;useSlot();let pool;
  if(ex.lvl)pool=activeCases().filter(c=>['A','B','C'].includes(c.ukpLevel)&&LVL_TOPICS[ex.lvl].includes(c.topic));else if(ex.id==='asosiasi')pool=activeCases().filter(c=>c.topic==='etika');else pool=activeCases().filter(c=>c.topic==='kup_pp'&&c.tier>=2);
  const qs=shuffle(pool.slice()).slice(0,ex.lvl?10:8).map(c=>caseClue(caseQ(c)));const fq=shuffle([...FACTS.values()].filter(f=>(f.tags||[]).includes(ex.id))).slice(0,4).map(factQ);const all=shuffle(qs.concat(fq));sceneClass(ex.n);
  runQuiz({title:ex.n,qs:all,secPerQ:60},(score,order,ans)=>{const pass=score>=60;order.forEach((it,k)=>{const ok=ans[k]===it.q.a;if(it.q.c){const c=it.q.c;S.km[c.topic]=clamp(S.km[c.topic]+(ok?2*learnMult(c.topic):-1),0,100);}if(it.q.f)noteFact(it.q.f.id,ok);});
    if(pass){S.certs[ex.id]=true;if(ex.id==='asosiasi')S.stats.INT+=5;log('Lulus '+ex.n);cutin('LULUS!','#ffe27a');}else S.cool[ex.id]=S.day+DPM;save();checkAch();
    const used=order.filter(it=>it.q.clue).length;
    modal('<h3>'+esc(ex.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div><p class="mut">💡 Clue yang membantu: '+used+' soal</p>'+(pass?'<p>'+gBadge(ex.g)+' sertifikat diperoleh.'+(ex.id==='ukpA'&&S.track==='emp'?' <b>Opsi membuka praktik sendiri kini terbuka</b> (menu Karier).':'')+'</p>':'<p class="mut">Daftar ulang pada periode berikutnya (1 bulan game).</p>')+
      '<details><summary>Pembahasan</summary>'+order.map((it,k)=>'<div style="margin:6px 0;font-size:12.5px">'+(ans[k]===it.q.a?'✅':'❌')+' '+esc(it.q.q)+'<br>Kunci: <b>'+esc(it.q.o[it.q.a])+'</b><br><span class="mut">'+esc(it.q.c?it.q.c.explanation:it.q.f.f)+'</span></div>').join('')+'</details><button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});}
function finalExam(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);const course=!!S.study.course;
  const qs=progTrivia(pr.id).map(t=>{const q={q:t.q,o:t.o,a:t.a,f:null};if(S.notes.some(n=>n.p===pr.id&&n.f===t.f&&n.ok)){q.strike=shuffle(t.o.map((x,k)=>k).filter(k=>k!==t.a)).slice(0,1);q.clue='💡 Kamu mencatat ini di kelas';}return q;});sceneClass((course?'UJIAN KURSUS — ':'UJIAN AKHIR — ')+pr.n);
  say([{w:pr.lect,ex:'neutral',t:course?'Ujian akhir kursus persiapan '+pr.n+'. Ini latihan sebelum ujian sertifikasi sesungguhnya.':'Hari ini ujian akhir '+pr.n+'. Soal diambil dari materi harian. Semoga catatanmu lengkap!'}],()=>{
    runQuiz({title:(course?'Ujian kursus ':'Ujian akhir ')+pr.n,qs,secPerQ:45},(score)=>{const pass=score>=60;
      if(pass){if(course){S.prep[pr.id]=true;const st=Object.keys(pr.eff)[0];S.stats[st]+=1;S.study=null;log('Lulus kursus '+pr.n);cutin('SIAP UJIAN!','#7cf0c0');}else{S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];S.study=null;log('Lulus '+pr.n);setChars([{w:'me',ex:'smile'}]);cutin('LULUS!','#ffe27a');}}
      else{S.study.i=0;S.study.exam=false;S.study.retake=true;log('Gagal ujian '+pr.n);}
      save();checkAch();modal('<h3>'+(pass?(course?'📘 Kursus selesai':'🎓 Sertifikat diperoleh'):'Belum lulus')+'</h3><p>Skor '+score+' (ambang 60).</p>'+(pass?(course?'<p class="mut">Kamu siap mengikuti ujian sertifikasi '+esc(pr.n)+': materi kursus menjadi clue dan waktu per soal +10 detik. Daftar ujian di menu Pendidikan (malam/akhir pekan).</p>':'<p>'+gBadge(pr.g)+' <b>'+esc(pr.n)+'</b><br><span class="mut">'+Object.entries(pr.eff).map(x=>x[0]+' +'+x[1]).join(' · ')+' · '+esc(pr.perk)+'</span></p>'):'<p class="mut">Kelas diulang dari pertemuan pertama tanpa biaya tambahan.</p>')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();cb();});});});}
function certExam(pr){const fee=Math.round(pr.cost*0.6);if(S.money<fee)return toast('Biaya kurang');if((S.cool['cert_'+pr.id]||0)>S.day)return toast('Daftar lagi '+(S.cool['cert_'+pr.id]-S.day)+' hari lagi');S.money-=fee;useSlot();const prep=!!S.prep[pr.id];
  const tq=progTrivia(pr.id).map(t=>{const q={q:t.q,o:t.o,a:t.a,f:null};if(prep||S.notes.some(n=>n.p===pr.id&&n.f===t.f&&n.ok)){q.strike=shuffle(t.o.map((x,k)=>k).filter(k=>k!==t.a)).slice(0,1);q.clue='💡 Materi kursus/kelas';}return q;});
  const fq=shuffle([...FACTS.values()].filter(f=>(f.tags||[]).includes(pr.id))).slice(0,5).map(factQ);const cq=shuffle(activeCases().filter(c=>(CERT_TOPICS[pr.id]||[]).includes(c.topic)&&c.tier>=2)).slice(0,4).map(c=>caseClue(caseQ(c)));
  const qs=shuffle(tq.concat(fq,cq));sceneClass('UJIAN SERTIFIKASI '+pr.n.toUpperCase());
  say([{w:pr.lect,ex:'neutral',t:'Ujian sertifikasi '+pr.n+': '+qs.length+' soal. Catatan dan clue dari relasimu akan sangat membantu.'}],()=>{
    runQuiz({title:'Ujian sertifikasi '+pr.n,qs,secPerQ:prep?60:50},(score,order,ans)=>{const pass=score>=60;order.forEach((it,k)=>{if(it.q.f)noteFact(it.q.f.id,ans[k]===it.q.a);});
      if(pass){S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];log('Lulus sertifikasi '+pr.n);cutin('LULUS!','#ffe27a');}else S.cool['cert_'+pr.id]=S.day+DPM;save();checkAch();
      modal('<h3>'+esc(pr.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div><p class="mut">💡 Clue terpakai: '+order.filter(it=>it.q.clue).length+'/'+order.length+'</p>'+(pass?'<p>'+gBadge(pr.g)+' '+esc(pr.perk)+'</p>':'<p class="mut">Coba lagi bulan depan. Perbanyak clue lewat buku, relasi, dan quest.</p>')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});});}

/* ---------- menu: pendidikan (kursus vs ujian sertifikasi) ---------- */
MENUS.edu=function(){sceneClass('Pendidikan & Sertifikasi');setChars([{w:'dosen_m',pos:'right',ex:'smile'}]);const slot=(S.phase==='malam'||S.phase==='libur')&&S.eve>0;const busy=!!S.study;
  const exam=x=>{const done=S.certs[x.id];const el=x.lvl?avgKM(x.lvl)>=x.elig:(!x.req||x.req(S));const cd=(S.cool[x.id]||0)>S.day;const nf=[...FACTS.values()].filter(f=>(f.tags||[]).includes(x.id));const nc=nf.filter(f=>S.clues[f.id]).length;
    return '<div class="item"><div class="row sp"><b>'+esc(x.n)+'</b>'+gBadge(x.g)+'</div><div class="mut">'+(x.lvl?'Penguasaan materi '+x.lvl+': '+Math.round(avgKM(x.lvl))+' / syarat '+x.elig+' · 50 soal / 90 menit':'Syarat: '+esc(x.reqT)+' · '+examSpec(x).n+' soal')+' · '+fmtRp(x.fee)+' · 💡 clue '+nc+'/'+nf.length+(cd?' · daftar lagi '+(S.cool[x.id]-S.day)+' hari':'')+'</div>'+(done?'<div style="color:var(--green)">✔ Lulus</div>':'<button class="btn sm gold" data-x="'+x.id+'" '+(el&&!cd&&slot?'':'disabled')+'>Ikuti ujian'+(slot?'':' (malam/akhir pekan)')+'</button>')+'</div>';};
  const prog=p=>{const done=S.certs[p.id],lock=p.req&&!p.req(S);const cert=CERT_PROGS.includes(p.id);const nT=progN(p.id);
    if(!cert)return '<div class="item"><div class="row sp"><b>'+esc(p.n)+'</b>'+gBadge(p.g)+'</div><div class="mut">'+fmtRp(p.cost)+' · '+nT+' pertemuan (malam sepulang kerja) + ujian akhir 50 soal · '+stTxt(p.eff)+'<br>'+esc(p.perk)+sylTxt(p.id)+(lock?'<br>🔒 Syarat: '+esc(p.reqT):'')+'</div>'+(done?'<div style="color:var(--green)">✔ Tersertifikasi</div>':'<button class="btn sm" data-p="'+p.id+'" '+(lock||busy||S.money<p.cost?'disabled':'')+'>Daftar program</button>')+'</div>';
    const cc=Math.round(p.cost*0.4),ef=Math.round(p.cost*0.6);const nf=[...FACTS.values()].filter(f=>(f.tags||[]).includes(p.id));const nc=nf.filter(f=>S.clues[f.id]).length;const cd=(S.cool['cert_'+p.id]||0)>S.day;
    return '<div class="item"><div class="row sp"><b>'+esc(p.n)+'</b>'+gBadge(p.g)+'</div><div class="mut">Sertifikasi profesi · '+stTxt(p.eff)+' · '+esc(p.perk)+sylTxt(p.id)+(lock?'<br>🔒 Syarat: '+esc(p.reqT):'')+'<br>📘 Kursus '+progN(p.id)+' pertemuan · 📝 Ujian 50 soal · 💡 Clue terkait: '+nc+'/'+nf.length+(S.prep[p.id]?' · ✔ kursus selesai (+10 detik/soal)':'')+'</div>'+
      (done?'<div style="color:var(--green)">✔ Tersertifikasi</div>':'<div class="row wrap" style="margin-top:4px"><button class="btn sm ghost" data-c="'+p.id+'" '+(lock||busy||S.prep[p.id]||S.money<cc?'disabled':'')+'>📘 Kursus persiapan '+fmtRp(cc)+'</button><button class="btn sm gold" data-ce="'+p.id+'" '+(lock||!slot||cd||S.money<ef?'disabled':'')+'>📝 Ujian '+fmtRp(ef)+(cd?' ('+(S.cool['cert_'+p.id]-S.day)+'h)':slot?'':' (malam)')+'</button></div>')+'</div>';};
  P((S.study?'<div class="box"><h3>Sedang belajar</h3><b>'+(S.study.course?'Kursus persiapan ':'')+esc(CERT_NAME[S.study.id])+'</b><div class="mut">Pertemuan '+S.study.i+'/'+studyN()+(S.study.exam?' · ujian akhir di sesi kelas malam berikutnya':' · kelas tiap malam (Sabtu 2 sesi)')+'</div></div>':'')+
    '<div class="box"><h3><span>💡 Clue</span><span class="mut">'+clueCount()+' fakta tercatat · '+Object.keys(S.unclear).length+' perlu review</span></h3><div class="mut">Clue didapat dari obrolan dengan Karakter Penting, quest, event, buku, dan ujian. Di ujian, clue mencoret opsi yang salah.</div></div>'+
    '<div class="box"><h3>Uji kompetensi & lisensi</h3>'+EXAMS.map(exam).join('')+'</div><div class="box"><h3>Program & sertifikasi</h3>'+PROGRAMS.map(prog).join('')+'</div>'+
    '<div class="box"><h3>📒 Catatan kelas ('+S.notes.length+')</h3>'+(S.notes.slice(-10).reverse().map(n=>'<div class="mut" style="margin:4px 0">'+(n.ok?'✅':'📝')+' ['+esc(CERT_NAME[n.p]||n.p)+'] '+esc(n.f)+'</div>').join('')||'<span class="mut">Kosong</span>')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-p]',e=>{const p=PROGRAMS.find(x=>x.id===e.dataset.p);if(S.money<p.cost)return;S.money-=p.cost;S.study={id:p.id,i:0,exam:false,n:progN(p.id)};log('Daftar '+p.n);toast('🎓 Kelas '+p.n+' dimulai malam ini sepulang kerja');save();MENUS.edu();});
  on('[data-c]',e=>{const p=PROGRAMS.find(x=>x.id===e.dataset.c);const cc=Math.round(p.cost*0.4);if(S.money<cc)return;S.money-=cc;S.study={id:p.id,i:0,exam:false,course:true,n:progN(p.id)};log('Kursus '+p.n);toast('📘 Kursus '+p.n+' dimulai malam ini sepulang kerja');save();MENUS.edu();});
  on('[data-ce]',e=>certExam(PROGRAMS.find(x=>x.id===e.dataset.ce)));on('[data-x]',e=>takeExam(EXAMS.find(x=>x.id===e.dataset.x)));};

/* ---------- menu: perlengkapan ---------- */
MENUS.gear=function(tab){sceneLobby('smile');tab=tab||S.flags.gtab||'eq';S.flags.gtab=tab;const st=eqStats();const trs={};eqDefs().forEach(d=>(d.tr||[]).forEach(t=>trs[t]=(trs[t]||0)+1));
  const slotHTML='<div class="slots">'+SLOTS.map(([id,ic,n])=>{const u=S.eq[id];const it=u!=null?S.inv.find(x=>x.u===u):null;const d=it?itemDef(it.id):null;return '<button class="slot" data-s="'+id+'" style="--rc:'+(d?RAR_C[d.r]:'#2f4699')+'"><span class="si">'+ic+'</span><span class="sn">'+(d?esc(d.n):n)+'</span></button>';}).join('')+'</div>';
  const inv=S.inv.slice().sort((a,b)=>RAR.indexOf(itemDef(b.id).r)-RAR.indexOf(itemDef(a.id).r));
  let body='';if(tab==='eq')body=slotHTML+'<div class="mut" style="margin:6px 0">Bonus: '+(stTxt(st)||'–')+(Object.keys(trs).length?'<br>✨ '+Object.entries(trs).map(([t,n])=>TRAITS[t]+(n>1?' ×'+n:'')).join(' · '):'')+'</div><h3>Tas ('+inv.length+')</h3>'+(inv.map(it=>{const d=itemDef(it.id);const on_=Object.values(S.eq).includes(it.u);return '<button class="inv" data-u="'+it.u+'" style="--rc:'+RAR_C[d.r]+'"><b>'+(SLOTS.find(s=>s[0]===d.slot)||['','🎁'])[1]+' '+esc(d.n)+'</b>'+rarBadge(d.r)+(on_?' <span style="color:var(--green)">dipakai</span>':'')+'<br><span class="mut">'+stTxt(d.st)+(d.tr.length?' · ✨'+d.tr.length:'')+'</span></button>';}).join('')||'<p class="mut">Tas kosong. Beli di menu Belanja atau dapatkan dari quest.</p>');
  if(tab==='cons')body=(Object.keys(S.cons).filter(k=>S.cons[k]>0&&itemDef(k)&&itemDef(k).kind==='use').map(k=>{const d=itemDef(k);return '<div class="item"><div class="row sp"><b>'+esc(d.n)+' ×'+S.cons[k]+'</b><button class="btn sm green" data-use="'+k+'">Pakai</button></div><div class="mut">'+esc(d.d)+'</div></div>';}).join('')||'<p class="mut">Belum ada barang konsumsi.</p>')+'<h3>Hadiah</h3>'+(Object.keys(S.cons).filter(k=>S.cons[k]>0&&itemDef(k)&&itemDef(k).kind==='gift').map(k=>'<div class="mut">🎁 '+esc(itemDef(k).n)+' ×'+S.cons[k]+'</div>').join('')||'<p class="mut">Belum ada hadiah.</p>');
  if(tab==='book')body=(Object.keys(S.books).map(id=>{const b=BOOKS.get(id);if(!b)return '';const s=S.books[id];return '<div class="item"><div class="row sp"><b>📘 '+esc(b.n)+'</b><span class="mut">'+(s.done?'✔ selesai':'bab '+s.ch+'/'+b.ch.length)+'</span></div><div class="mut">Selesai: '+stTxt(b.st)+' · dibaca saat malam (Indoor)</div></div>';}).join('')||'<p class="mut">Belum punya buku.</p>');
  P('<div class="box"><div class="row wrap">'+[['eq','🎒 Perlengkapan'],['cons','🧃 Konsumsi & hadiah'],['book','📚 Buku']].map(t=>'<span class="pill '+(tab===t[0]?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</span>').join('')+'</div>'+body+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-t]',e=>MENUS.gear(e.dataset.t));on('[data-s]',e=>{const s=e.dataset.s;if(S.eq[s]!=null){unequip(s);save();MENUS.gear();}else toast('Slot kosong. Pilih item dari tas.');});
  on('[data-u]',e=>itemModal(+e.dataset.u));on('[data-use]',e=>useCons(e.dataset.use));};
function itemModal(u){const it=S.inv.find(x=>x.u===u);if(!it)return;const d=itemDef(it.id);const on_=Object.values(S.eq).includes(u);const sell=d.p?Math.round(d.p*0.3):0;
  const m=modal('<div class="loot" style="--rc:'+RAR_C[d.r]+'"><div class="lic">'+(SLOTS.find(s=>s[0]===d.slot)||['','🎁'])[1]+'</div><h3>'+esc(d.n)+'</h3>'+rarBadge(d.r)+' <span class="mut">'+esc((SLOTS.find(s=>s[0]===d.slot)||['','',''])[2])+'</span><div class="mut" style="margin:6px 0">'+stTxt(d.st)+(d.tr.length?'<br>✨ '+d.tr.map(t=>TRAITS[t]).join(' · '):'')+'</div><i class="mut">'+esc(d.d||'')+'</i></div><div class="row" style="margin-top:8px">'+(on_?'<button class="btn" id="un" style="flex:1">Lepas</button>':'<button class="btn green" id="eq" style="flex:1">Pakai</button>')+(sell&&!on_?'<button class="btn ghost" id="sl" style="flex:1">Jual '+fmtRp(sell)+'</button>':'')+'<button class="btn ghost" id="x" style="flex:1">Tutup</button></div>');
  on('#x',closeModal,m);on('#eq',()=>{equip(u);save();closeModal();MENUS.gear();},m);on('#un',()=>{unequip(d.slot);save();closeModal();MENUS.gear();},m);on('#sl',()=>{S.inv=S.inv.filter(x=>x.u!==u);S.money+=sell;SFX.coin();save();closeModal();MENUS.gear();},m);}
function useCons(id){const d=itemDef(id);if(!d||!S.cons[id])return;const e=d.eff,b=S.buffs;const wk=Math.floor(S.day/DPW);let msg='';
  if(e.hoursNow){if(S.phase!=='kerja')return toast('Dipakai saat jam kerja');if(b.kopi===S.day)return toast('Maksimal 1 per hari');b.kopi=S.day;S.hours+=1;msg='+1 jam kerja';}
  else if(e.hoursNext){b.vit=S.day+1;msg='Besok +1 jam kerja';}else if(e.patience){b.patience=(b.patience||0)+1;msg='+1 kesabaran (pendampingan berikutnya)';}else if(e.heart){b.heart=(b.heart||0)+1;msg='+1 hati (sidang berikutnya)';}
  else if(e.eveNow){if(!(S.phase==='malam'||S.phase==='libur'))return toast('Dipakai saat malam');if(b.energy===S.day)return toast('Sekali per hari');b.energy=S.day;b.tired=S.day+1;S.eve++;msg='+1 slot malam ini';}
  else if(e.tempKOM){b.temp={day:S.day,KOM:3};msg='KOM +3 hari ini';}
  else if(e.permSTA||e.permANL){const k=e.permSTA?'STA':'ANL';b.permWk=b.permWk||{};if(b.permWk[k]===wk)return toast('Maksimal 1 per minggu');b.permWk[k]=wk;if(Math.random()<(e.permSTA||e.permANL)){S.stats[k]++;msg=k+' +1 permanen!';}else msg='Belum ada efek kali ini';}
  S.cons[id]--;SFX.coin();toast('🧃 '+d.n+': '+msg);EQC=null;save();hud();MENUS.gear('cons');}

/* ---------- menu: belanja ---------- */
MENUS.shop=function(tab,back){sceneLobby('smile');setMusic('quest');tab=tab||'equip';const wk=Math.floor(S.day/DPW);const m=shopMult();
  const rot=k=>{const pool=[...ITEMS.values()].filter(d=>d.kind==='equip'&&d.r===k&&d.p>0);let s=wk*9301+49297;return pool.map(d=>({d,r:(s=(s*9301+49297)%233280)/233280})).sort((a,b)=>a.r-b.r).map(x=>x.d);};
  let list=[];if(tab==='equip')list=[...ITEMS.values()].filter(d=>d.kind==='equip'&&d.r==='common').concat(rot('uncommon').slice(0,5),rot('rare').slice(0,3));if(tab==='use')list=[...ITEMS.values()].filter(d=>d.kind==='use');if(tab==='gift')list=[...ITEMS.values()].filter(d=>d.kind==='gift');if(tab==='book')list=[...ITEMS.values()].filter(d=>d.kind==='book');
  P('<div class="box"><h3><span>🛒 Belanja</span><span class="mut">'+fmtRp(S.money)+(m<1?' · diskon '+Math.round((1-m)*100)+'%':'')+'</span></h3><div class="row wrap">'+[['equip','🎒 Perlengkapan'],['use','🧃 Konsumsi'],['gift','🎁 Hadiah'],['book','📚 Buku']].map(t=>'<span class="pill '+(tab===t[0]?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</span>').join('')+'</div>'+
    (tab==='equip'?'<div class="mut">Stok uncommon & rare berganti tiap minggu. Epic ke atas hanya dari quest, event, dan pencapaian.</div>':'')+
    list.map(d=>{const p=Math.round(d.p*m);const owned=d.kind==='book'&&S.books[d.id];return '<div class="item" style="border-color:'+(d.r?RAR_C[d.r]:'#2f4699')+'"><div class="row sp"><b>'+esc(d.n)+'</b>'+(d.r?rarBadge(d.r):'')+'</div><div class="mut">'+(d.kind==='equip'?stTxt(d.st)+' · '+esc((SLOTS.find(s=>s[0]===d.slot)||['','',''])[2]):d.kind==='book'?d.ch.length+' bab · selesai: '+stTxt(d.st):esc(d.d))+'</div><div class="row sp" style="margin-top:4px"><span class="mut">'+(d.kind==='equip'?esc(d.d):'')+'</span>'+(owned?'<span style="color:var(--green)">✔ dimiliki</span>':'<button class="btn sm" data-b="'+d.id+'" '+(S.money>=p?'':'disabled')+'>'+fmtRp(p)+'</button>')+'</div></div>';}).join('')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',back||lobby);on('[data-t]',e=>MENUS.shop(e.dataset.t,back));on('[data-b]',e=>{const d=itemDef(e.dataset.b);const p=Math.round(d.p*shopMult());if(S.money<p)return;S.money-=p;SFX.coin();if(d.kind==='equip'){save();hud();return lootModal(d,()=>MENUS.shop(tab,back));}addItem(d.id);toast('🛍️ '+d.n);save();hud();MENUS.shop(tab,back);});};

/* ---------- menu: relasi ---------- */
MENUS.rel=function(tab){S.flags.relNew=0;sceneLobby('smile');tab=tab||S.flags.rtab||'ic';S.flags.rtab=tab;let body='';const own=S.track==='own';
  if(tab==='ic')body=[...ICS.values()].map(ic=>{const x=icd(ic.id);const isP=S.partners.includes(ic.id);const perks=AFF_PERK.filter(p=>x.aff>=p[0]).map(p=>p[1]);const tc=Math.round(SSAL[x.grade]*0.4);
    return '<div class="item"><div class="row"><div style="width:52px;height:62px">'+portrait(ic.look,x.met?'smile':'neutral')+'</div><div style="flex:1"><div class="row sp"><b>'+esc(ic.n)+'</b>'+gBadge(x.grade,x.lv)+'</div><div class="mut">'+esc(ic.role)+' · '+ic.spec.map(t=>TOPICS[t].n).join(', ')+'<br>📍 '+esc((LOCS.get(ic.loc)||{}).n||ic.loc)+' · '+ic.days.map(d=>DOW[d]).join('/')+(x.met?'':' · belum kenal')+'</div>'+
      '<div class="bar" style="margin-top:4px"><i style="width:'+x.aff+'%;background:linear-gradient(90deg,#ff8fb8,#ff4d6d)"></i></div><div class="mut">Afinitas '+x.aff+'/100 · rank '+affRank(x.aff)+(isP?' · <b style="color:var(--gold)">Partner</b> · komisi '+Math.round(ic.comm*100)+'% · total '+fmtRp(x.earned||0):'')+'</div>'+(perks.length?'<div class="mut">💞 '+perks.map(esc).join(' · ')+'</div>':'')+'</div></div>'+
      (isP?'<div class="row wrap" style="margin-top:4px"><button class="btn sm" data-tr="'+ic.id+'" '+(S.money>=tc&&x.lv<5?'':'disabled')+'>Latih (+60 XP) '+fmtRp(tc)+'</button>'+(x.lv>=5&&x.grade!=='SS'?'<button class="btn sm gold" data-gu="'+ic.id+'">Naik grade '+fmtRp(SSAL[GRADES[gI(x.grade)+1]]*1.5)+'</button>':'')+'</div>':
       (own&&x.aff>=50&&S.partners.length<maxPartners()?'<button class="btn sm gold" data-mp="'+ic.id+'" style="margin-top:4px">'+(S.firm?'Ajak jadi partner':'Bentuk firma bersama '+esc(ic.n.split(' ')[0]))+'</button>':x.aff>=50&&!own?'<div class="mut">Bisa diajak jadi partner setelah kamu membuka praktik sendiri.</div>':''))+'</div>';}).join('');
  if(tab==='sp'){const all=[...SPECIALS.values()];body='<div class="mut">Koleksi '+Object.keys(S.sp).length+'/'+all.length+'. Bintang Firma direkrut lewat kegiatan malam. Mereka punya sifat khusus dan bekerja saat kamu memiliki praktik sendiri.</div><div class="grid2" style="margin-top:6px">'+all.map(sp=>{const x=S.sp[sp.id];if(!x)return '<div class="spc lock"><div class="sil">❓</div><b>???</b><div class="mut">'+esc(JOBS[sp.job])+'</div><div class="mut" style="font-size:11px">'+esc(spHint(sp))+'</div></div>';
      const tax=TAX_ROLES.includes(sp.job);const active=spActive(sp.id);const tc=Math.round(SSAL[x.grade]*0.35*0.4);
      return '<div class="spc"><div style="width:48px;height:58px;margin:auto">'+portrait(sp.look,'smile')+'</div><b>'+esc(sp.n)+'</b> '+gBadge(x.grade,x.lv)+'<div class="mut">'+esc(JOBS[sp.job])+' · '+(active?'<span style="color:var(--green)">aktif</span>':tax&&own?'menunggu kursi (kapasitas)':'menunggu praktik sendiri')+'</div><div class="mut" style="font-size:11px">✨ '+esc(sp.trait)+'</div>'+(tax?'<div class="mut" style="font-size:11px">Dilatih lewat menu Tim & SDM</div>':'<div class="row wrap"><button class="btn sm" data-st="'+sp.id+'" '+(S.money>=tc&&x.lv<5?'':'disabled')+'>Latih '+fmtRp(tc)+'</button>'+(x.lv>=5&&x.grade!=='SS'?'<button class="btn sm gold" data-sg="'+sp.id+'">Naik grade</button>':'')+'</div>')+'</div>';}).join('')+'</div>';
    if(own)body+='<div class="item" style="margin-top:8px"><b>Efek aktif firma</b><div class="mut">'+['satpam','kantin','ob','kebersihan','sopir','resepsionis','admin','marketing','it','legal','hr','finance'].filter(j=>jobGrade(j)>=0).map(j=>JOBS[j]+' '+GRADES[jobGrade(j)]+(j==='marketing'?' (kualitas proposal '+marketingQ()+'%)':'')).join(' · ')+'</div></div>';}
  if(tab==='notes'){const per=TOPIC_KEYS.map(t=>[t,[...FACTS.values()].filter(f=>f.topic===t).length,topicClues(t)]).filter(x=>x[1]);body='<div class="mut">'+clueCount()+' clue · '+Object.keys(S.unclear).length+' perlu review (Indoor → Review catatan)</div>'+per.map(([t,n,c])=>'<div style="margin:5px 0"><div class="row sp"><span>'+esc(TOPICS[t].n)+'</span><span class="mut">'+c+'/'+n+'</span></div><div class="bar"><i style="width:'+Math.round(c/n*100)+'%"></i></div></div>').join('')+
    '<h3 style="margin-top:8px">Clue terbaru</h3>'+Object.keys(S.clues).slice(-8).reverse().map(id=>{const f=FACTS.get(id);return f?'<div class="mut" style="margin:4px 0">📌 '+esc(f.f)+'</div>':'';}).join('');}
  P('<div class="box"><div class="row wrap">'+[['ic','💞 Karakter penting'],['sp','⭐ Bintang Firma'],['notes','📌 Catatan clue']].map(t=>'<span class="pill '+(tab===t[0]?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</span>').join('')+'</div>'+body+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-t]',e=>MENUS.rel(e.dataset.t));on('[data-mp]',e=>makePartner(e.dataset.mp));
  on('[data-tr]',e=>{const id=e.dataset.tr,x=icd(id),c=Math.round(SSAL[x.grade]*0.4);if(S.money<c)return;S.money-=c;const up=icGain(id,60);toast(up?'⬆️ Naik ke ★'+x.lv:'Latihan selesai');save();MENUS.rel('ic');});
  on('[data-gu]',e=>{const id=e.dataset.gu,x=icd(id),ng=GRADES[gI(x.grade)+1],c=SSAL[ng]*1.5;if(S.money<c)return toast('Uang kurang');S.money-=c;x.grade=ng;x.lv=1;x.xp=0;cutin(ng+'!','#ffe27a');save();MENUS.rel('ic');});
  on('[data-st]',e=>{const id=e.dataset.st,x=S.sp[id],c=Math.round(SSAL[x.grade]*0.35*0.4);if(S.money<c)return;S.money-=c;const up=spGain(id,60);toast(up?'⬆️ Naik ke ★'+x.lv:'Latihan selesai');save();MENUS.rel('sp');});
  on('[data-sg]',e=>{const id=e.dataset.sg,x=S.sp[id],ng=GRADES[gI(x.grade)+1],c=Math.round(SSAL[ng]*0.35*3);if(S.money<c)return toast('Butuh '+fmtRp(c));S.money-=c;x.grade=ng;x.lv=1;x.xp=0;cutin(ng+'!','#ffe27a');save();MENUS.rel('sp');});};

/* ---------- sisipan ke menu Karier & Kodeks ---------- */
const _car=MENUS.car;MENUS.car=function(){_car();const bk=$('#panel #bk');if(!bk)return;let h='<div class="box"><h3>🤝 Firma & partner</h3>';
  if(S.track!=='own')h+='<div class="mut">Setelah membuka praktik sendiri, kamu bisa membentuk firma bersama Karakter Penting yang afinitasnya ≥50. Praktik perorangan dibatasi 3 staf dan kantor maksimal ruko.</div>';
  else if(!S.firm){const c=[...ICS.values()].filter(ic=>(S.icd[ic.id]||{}).aff>=50);h+='<div class="mut">Status: praktik perorangan (maks. 3 staf, kantor maks. ruko). Bentuk firma butuh minimal 1 Karakter Penting dengan afinitas ≥50.</div>'+(c.length?c.map(ic=>'<button class="btn sm gold" data-mp="'+ic.id+'" style="margin:4px 4px 0 0">Bentuk firma bersama '+esc(ic.n.split(' ')[0])+'</button>').join(''):'<div style="margin-top:4px">🔒 Tingkatkan afinitas lewat kegiatan malam (Outdoor).</div>');}
  else h+='<div class="mut"><b>'+esc(S.firm.name)+'</b> · partner '+S.partners.length+'/'+maxPartners()+': '+S.partners.map(id=>esc(ICS.get(id).n)).join(', ')+'<br>Partner membawa proyek grade tinggi dengan komisi; ajak partner baru dari menu Relasi.</div>';
  h+='</div>';bk.insertAdjacentHTML('beforebegin',h);on('[data-mp]',e=>makePartner(e.dataset.mp));};
const _kod=MENUS.kodeks;MENUS.kodeks=function(){_kod();const bk=$('#panel #bk');if(!bk)return;bk.insertAdjacentHTML('beforebegin','<div class="box"><h3>🎵 Musik</h3><label class="row"><input type="checkbox" id="mu" '+(S.settings.music?'checked':'')+'> Musik latar</label><div class="row" style="margin-top:6px"><span class="mut">Volume</span><input type="range" id="mv" min="0" max="100" value="'+Math.round(S.settings.vol*100)+'" style="flex:1"></div></div>');
  on('#mu',()=>{S.settings.music=$('#mu').checked;save();if(!S.settings.music)stopMusic();else setMusic('study',true);});const mv=$('#mv');if(mv)mv.oninput=()=>{S.settings.vol=mv.value/100;if(MUS.gain)MUS.gain.gain.value=musVol();save();};};
function v3ValidatePack(p,E){const fids=new Set([...FACTS.keys(),...(p.facts||[]).map(f=>f.id)]);
  (p.facts||[]).forEach((f,i)=>{if(!f.id||!f.q||!Array.isArray(f.o)||f.o.length<2||!f.f)E.push('facts['+i+'] tidak lengkap (id, f, q, o wajib)');if(f.topic&&!TOPICS[f.topic])E.push('facts['+i+'] topik tidak dikenal');});
  (p.quests||[]).forEach((q,i)=>(q.steps||[]).forEach(s=>(s.facts||[]).forEach(id=>{if(!fids.has(id))E.push('quests['+i+'] fakta '+id+' tidak ada');})));
  (p.books||[]).forEach((b,i)=>(b.ch||[]).forEach(id=>{if(!fids.has(id))E.push('books['+i+'] fakta '+id+' tidak ada');}));
  (p.equipment||[]).forEach((e,i)=>{if(!SLOTS.some(s=>s[0]===e.slot))E.push('equipment['+i+'] slot tidak dikenal');if(!RAR.includes(e.r))E.push('equipment['+i+'] rarity tidak dikenal');if(RAR.indexOf(e.r)>=3&&e.p)E.push('equipment['+i+'] epic+ tidak boleh dijual di toko (p harus 0)');});}

/* ---------- musik latar & efek suara ---------- */
const CHORD={M:[0,4,7],m:[0,3,7],M7:[0,4,7,11],m7:[0,3,7,10],'7':[0,4,7,10],sus:[0,5,7]};
const TRACKS={title:{bpm:92,key:60,prog:[[0,'M7'],[9,'m7'],[5,'M7'],[7,'7']],lead:'triangle',drum:'soft',dens:.45},lobby:{bpm:82,key:58,prog:[[0,'M7'],[4,'m7'],[5,'M7'],[2,'m7']],lead:'sine',drum:'lofi',dens:.35},
  evening:{bpm:76,key:57,prog:[[2,'m7'],[7,'7'],[0,'M7'],[9,'m7']],lead:'triangle',drum:'jazz',dens:.4},work:{bpm:110,key:62,prog:[[0,'M'],[7,'M'],[9,'m'],[5,'M']],lead:'square',drum:'pop',dens:.5},
  study:{bpm:90,key:60,prog:[[0,'M7'],[5,'M7'],[2,'m7'],[7,'sus']],lead:'sine',drum:'soft',dens:.35},tense:{bpm:100,key:57,prog:[[0,'m'],[8,'M'],[3,'M'],[10,'M']],lead:'triangle',drum:'tense',dens:.4},
  court:{bpm:124,key:55,prog:[[0,'m'],[0,'m'],[8,'M'],[10,'M']],lead:'sawtooth',drum:'drive',dens:.55,ost:true},quest:{bpm:126,key:62,prog:[[0,'M'],[5,'M'],[7,'M'],[9,'m']],lead:'square',drum:'drive',dens:.55},
  mini:{bpm:140,key:64,prog:[[0,'M'],[9,'m'],[5,'M'],[7,'M']],lead:'square',drum:'chip',dens:.65}};
const DRUMS={soft:{k:[0,8],s:[],h:[4,12]},lofi:{k:[0,7,10],s:[4,12],h:[0,2,4,6,8,10,12,14]},jazz:{k:[0,10],s:[],h:[0,3,4,7,8,11,12,15]},pop:{k:[0,4,8,12],s:[4,12],h:[2,6,10,14]},tense:{k:[0,3,8,11],s:[12],h:[0,4,8,12]},drive:{k:[0,4,8,10,12],s:[4,12],h:[0,2,4,6,8,10,12,14]},chip:{k:[0,8],s:[4,12],h:[0,2,4,6,8,10,12,14]}};
const MUS={cur:null,timer:null,step:0,next:0,gain:null,mel:{},noise:null};
const musOn=()=>S?S.settings.music!==false:true;const musVol=()=>0.22*(S?S.settings.vol:0.5);
function acx(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();}catch(e){}return AC;}
function genMel(name){const T=TRACKS[name];let s=0;for(const c of name)s=s*31+c.charCodeAt(0);const rnd_=()=>(s=(s*9301+49297)%233280)/233280;const mel=[];
  for(let bar=0;bar<4;bar++){const [r,t]=T.prog[bar];const ch=CHORD[t];for(let st=0;st<16;st++){const strong=st%4===0;if(rnd_()<(strong?T.dens+0.25:T.dens*0.6)){const tone=strong?ch[Math.floor(rnd_()*ch.length)]:[0,2,4,5,7,9,11][Math.floor(rnd_()*7)];mel.push(r+tone+12*(rnd_()<0.25?1:0));}else mel.push(null);}}return mel;}
function note(f,t,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(MUS.gain);o.start(t);o.stop(t+d+0.02);}
function drum(kind,t){if(kind==='k'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+0.12);g.gain.setValueAtTime(0.5,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.15);o.connect(g);g.connect(MUS.gain);o.start(t);o.stop(t+0.16);return;}
  if(!MUS.noise){const b=AC.createBuffer(1,AC.sampleRate*0.3,AC.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MUS.noise=b;}
  const n=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();n.buffer=MUS.noise;f.type='highpass';f.frequency.value=kind==='h'?7000:1500;g.gain.setValueAtTime(kind==='h'?0.08:0.22,t);g.gain.exponentialRampToValueAtTime(0.0001,t+(kind==='h'?0.04:0.12));n.connect(f);f.connect(g);g.connect(MUS.gain);n.start(t);n.stop(t+0.15);}
const mf=m=>440*Math.pow(2,(m-69)/12);
function schedStep(t){const T=TRACKS[MUS.cur];if(!T)return;const st=MUS.step%64,bar=Math.floor(st/16),s16=st%16;const [r,ty]=T.prog[bar];const root=T.key+r;const spb=60/T.bpm/4;
  if(s16===0)CHORD[ty].forEach(iv=>note(mf(root+iv),t,spb*15,'sine',0.035));
  if(s16===0||s16===8||(T.drum==='drive'&&(s16===6||s16===14)))note(mf(root-24),t,spb*(T.drum==='drive'?2:6),'triangle',0.16);
  if(T.ost&&s16%2===0)note(mf(root+12+(s16%4?7:0)),t,spb*1.2,'square',0.025);
  const m=(MUS.mel[MUS.cur]||(MUS.mel[MUS.cur]=genMel(MUS.cur)))[st];if(m!=null)note(mf(T.key+12+m),t,spb*(T.lead==='sine'?3:1.6),T.lead,T.lead==='square'||T.lead==='sawtooth'?0.035:0.06);
  const D=DRUMS[T.drum];if(D){if(D.k.includes(s16))drum('k',t);if(D.s.includes(s16))drum('s',t);if(D.h.includes(s16))drum('h',t);}MUS.step++;}
function setMusic(name,force){if(!musOn()||!TRACKS[name]){if(!musOn())stopMusic();return;}if(MUS.cur===name&&MUS.timer&&!force)return;if(!acx())return;
  if(!MUS.gain){MUS.gain=AC.createGain();MUS.gain.connect(AC.destination);}MUS.gain.gain.value=musVol();MUS.cur=name;MUS.step=0;MUS.next=AC.currentTime+0.08;
  if(!MUS.timer)MUS.timer=setInterval(()=>{if(!AC||AC.state!=='running')return;const T=TRACKS[MUS.cur];if(!T)return;const spb=60/T.bpm/4;while(MUS.next<AC.currentTime+0.15){schedStep(MUS.next);MUS.next+=spb;}},30);}
function stopMusic(){clearInterval(MUS.timer);MUS.timer=null;MUS.cur=null;}
document.addEventListener('pointerdown',()=>{if(AC&&AC.state==='suspended')AC.resume();else if(!AC&&musOn()){acx();if(MUS.cur){const c=MUS.cur;MUS.cur=null;setMusic(c);}}},{passive:true});
Object.assign(SFX,{equip:()=>beep([523,784],0.06,'triangle'),tick:()=>beep([880],0.03,'square'),combo:()=>beep([660,880,1100,1320],0.05,'square'),aff:()=>beep([784,988,1175],0.09,'sine'),
  quest:()=>beep([523,659,784,1047,784,1047,1319],0.09,'square'),page:()=>beep([300,420],0.04,'triangle'),rar:r=>{const i=RAR.indexOf(r);beep(i>=5?[523,659,784,1047,1319,1568,2093]:i>=3?[523,659,784,1047,1319]:i>=2?[659,880,1175]:[660,880],i>=3?0.08:0.06,i>=5?'sawtooth':'square');}});

