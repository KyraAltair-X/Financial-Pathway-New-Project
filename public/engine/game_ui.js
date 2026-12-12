/* ===================== TaxPro Story v2 — UI ===================== */
let AC=null;
function beep(fs,dur,type){if(!S||!S.settings.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;for(const f of fs){const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.value=f;g.gain.setValueAtTime(0.035,t);g.gain.exponentialRampToValueAtTime(0.0008,t+(dur||.08));o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+(dur||.08));t+=(dur||.08)*.85;}}catch(e){}}
const SFX={blip:()=>beep([620+Math.random()*80],0.025,'square'),ok:()=>beep([660,880,1320]),bad:()=>beep([220,150],0.16,'sawtooth'),coin:()=>beep([988,1319],0.06),lv:()=>beep([523,659,784,1047,1319],0.1),obj:()=>beep([300,600,900,1200],0.06,'sawtooth'),gavel:()=>beep([140,110],0.12,'triangle')};

/* ---------- stage ---------- */
function lookOf(w){if(w==='me')return Object.assign({},S.look,{suit:S.track==='own'?'#1a1a2e':RANK_SUIT[Math.min(S.rank,RANK_SUIT.length-1)],badge:S.certs.ukpA});return NPC[w]?NPC[w].look:null;}
const RANK_SUIT=['#4b6584','#3b5998','#34495e','#2c3e50','#2d3561','#3d2b4f','#1f1f3a','#191926','#141414','#0d0d0d'];
function setBg(svg){$('#bg').innerHTML=svg;showTitle(null);}
function setChars(list){$('#chars').innerHTML=(list||[]).map(c=>'<div class="char '+(c.pos||'center')+(c.dim?' dim':'')+'" data-w="'+esc(c.w||'')+'">'+portrait(c.look||lookOf(c.w),c.ex||'neutral')+'</div>').join('');}
function setVeh(show){$('#veh').innerHTML=show&&S&&S.vehicle>=0?vehicle(S.vehicle):'';const v=$('#veh');if(S&&S.vehicle>=8){v.style.width='44%';v.style.bottom=S.vehicle===10?'0%':'8%';}else{v.style.width='38%';v.style.bottom='4%';}}
function showTitle(h){const t=$('#title');if(!h){t.classList.add('hidden');return;}t.innerHTML=h;t.classList.remove('hidden');}
function shake(){const s=$('#stage');s.classList.remove('shake','flash');void s.offsetWidth;s.classList.add('shake','flash');}
function cutin(text,col,cb){$('#fx').innerHTML='<div class="cut">'+burst(text,col)+'</div>';shake();SFX.obj();setTimeout(()=>{$('#fx').innerHTML='';cb&&cb();},1050);}
function floater(text,color){const el=document.createElement('div');el.className='floater';el.textContent=text;el.style.color=color||'#9ff0b8';el.style.left=(30+Math.random()*30)+'%';el.style.top='40%';$('#stage').appendChild(el);setTimeout(()=>el.remove(),1700);}
function timeOfDay(){return S.phase==='malam'?'malam':isSat()?'siang':'pagi';}
function sceneLobby(ex){setMusic(S&&(S.phase==='malam'||S.phase==='libur')?'evening':'lobby');setBg(homeScene(S.home,timeOfDay()));setVeh(true);setChars([{w:'me',pos:'left mid',ex:ex||'smile'}]);showTitle(null);}
function sceneOffice(ex){setMusic('work');setVeh(false);setBg(S.track==='own'?ownRoom(S.office):EMP_ROOMS[RANKS[S.rank].band]());
  const ch=[{w:'me',pos:'left',ex:ex||'neutral'}];S.staff.slice(0,2).forEach((s,i)=>ch.push({look:s.look,pos:'right',ex:'neutral',dim:false,small:true}));
  $('#chars').innerHTML='<div class="char left mid">'+portrait(lookOf('me'),ex||'neutral')+'</div>'+S.staff.slice(0,3).map((s,i)=>'<div class="char small" style="left:'+(50+i*16)+'%">'+portrait(s.look,'neutral')+'</div>').join('');}
function sceneKPP(){setMusic('tense');setVeh(false);setBg(room({wall:'#e3e9df',floor:'#9aa59a',win:'small',desk:'table',deskX:80,deskY:244,props:['plant','frames'],sign:'RUANG KLARIFIKASI',brandCol:'#1f4e79',signX:210,signW:175,signFs:12}));}
function sceneMeet(){setMusic('work');setVeh(false);setBg(room({wall:'#e8eef3',floor:'#b0a38f',win:'big',desk:'table',deskX:80,deskY:244,props:['plant','shelf']}));}
function sceneClass(board){setMusic('study');setVeh(false);setBg(room({wall:'#f3efe6',floor:'#c9b79c',props:['whiteboard','plant'],board:board}));}
function sceneSeminar(t){setMusic('quest');setVeh(false);setBg(room({wall:'#141c2b',floor:'#3b2a1a',props:['screen','audience','podium','spot'],board:t||'SEMINAR PERPAJAKAN',board2:S.name}));}
function sceneAward(){setMusic('quest');setVeh(false);setBg(room({wall:'#2a0f1a',floor:'#3b2a1a',props:['curtain','spot','trophy'],floorY:240}));}

/* ---------- dialog (VN) ---------- */
let DLG=null;
function say(lines,done){lines=lines.filter(Boolean);let i=-1,typing=null,full='';const box=$('#dlg');$('#panel').classList.add('lock');
  const next=()=>{if(typing){clearInterval(typing);typing=null;box.querySelector('.tx').textContent=full;stopTalk();return;}i++;if(i>=lines.length){box.classList.add('hidden');DLG=null;$('#stage').onclick=null;$('#panel').classList.remove('lock');done&&done();return;}
    const L=lines[i];if(L.bg)setBg(L.bg);
    if(L.w&&L.w!=='narr'){const look=L.look||lookOf(L.w);$('#chars').innerHTML='<div class="char '+(L.pos||'center')+'">'+portrait(look,L.ex||'talk')+'</div>';}
    if(L.fx)L.fx();
    const nm=L.w==='narr'?'':L.w==='me'?S.name:(L.name||(NPC[L.w]?NPC[L.w].n:''));box.querySelector('.nm').textContent=nm;box.querySelector('.nm').style.display=nm?'':'none';
    full=L.t;let k=0;const tx=box.querySelector('.tx');tx.textContent='';box.classList.remove('hidden');startTalk(L.ex);
    typing=setInterval(()=>{k+=2;tx.textContent=full.slice(0,k);if(k%6===0)SFX.blip();if(k>=full.length){clearInterval(typing);typing=null;stopTalk();}},22);};
  DLG={next};$('#stage').onclick=next;next();}
let talkT=null;
function startTalk(ex){stopTalk();if(ex&&ex!=='talk'&&ex!=='neutral')return;let o=false;talkT=setInterval(()=>{const m=document.querySelector('#chars .char:last-child .mouth');if(m){m.innerHTML=o?MOUTH.talk:MOUTH.neutral;o=!o;}},130);}
function stopTalk(){if(talkT){clearInterval(talkT);talkT=null;}const m=document.querySelector('#chars .char:last-child .mouth');if(m&&m.innerHTML.includes('#7a2229'))m.innerHTML=MOUTH.neutral;}

/* ---------- panel & modal ---------- */
function P(html){const p=$('#panel');p.innerHTML=html;p.scrollTop=0;return p;}
function modal(html){const m=$('#modal');$('#mbody').innerHTML='<div class="box">'+html+'</div>';m.classList.remove('hidden');$('#mbody').scrollTop=0;return $('#mbody');}
function closeModal(){$('#modal').classList.add('hidden');$('#mbody').innerHTML='';}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.remove('hidden');e.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>{e.style.opacity=0;setTimeout(()=>e.classList.add('hidden'),300);},2600);}
function on(sel,fn,root){(root||document).querySelectorAll(sel).forEach(el=>el.onclick=e=>{SFX.blip();fn(el,e);});}
function hud(){if(!S){$('#hud').innerHTML='';return;}const pg=pGrade();const ph={pagi:'☀️ Pagi',kerja:'💼 Kerja',malam:'🌙 Malam',libur:'🏖️ Libur'}[S.phase]||'';
  $('#hud').innerHTML='<span class="chip">'+dateLabel()+'</span><span class="chip">'+ph+(S.phase==='kerja'?' · '+S.hours.toFixed(1)+' jam':'')+((S.phase==='malam'||S.phase==='libur')?' · '+S.eve+' slot':'')+'</span><span class="chip money">'+fmtRp(S.money)+'</span>'+
   '<span class="chip gold">★'+S.rep+'</span><span class="chip">Lv'+S.level+'</span><span class="chip">'+gBadge(pg.g,pg.st)+' '+esc(S.track==='emp'?RANKS[S.rank].n:'Owner '+(S.brand||''))+'</span>'+(S.track==='emp'?'<span class="chip">KPI '+S.kpi+'</span>':'');}
function calcHTML(){return '<div class="cx"><input placeholder="Kalkulator: 22%*500000000" aria-label="Kalkulator"><output>=</output></div>';}
function bindCalc(r){const i=r.querySelector('.cx input');if(!i)return;const o=r.querySelector('.cx output');i.oninput=()=>{try{const v=calc(i.value);o.textContent=isFinite(v)?'= '+v.toLocaleString('id-ID',{maximumFractionDigits:2}):'=';}catch(e){o.textContent='= ?';}};}
function calc(ex){const s=ex.replace(/\s+/g,'').replace(/,/g,'.').replace(/×|x/g,'*').replace(/÷|:/g,'/');let i=0;
  const num=()=>{const st=i;while(i<s.length&&/[0-9.]/.test(s[i]))i++;if(st===i)throw 0;let v=parseFloat(s.slice(st,i));if(s[i]==='%'){i++;v/=100;}return v;};
  const fac=()=>{if(s[i]==='-'){i++;return -fac();}if(s[i]==='('){i++;let v=ex_();if(s[i]!==')')throw 0;i++;if(s[i]==='%'){i++;v/=100;}return v;}return num();};
  const term=()=>{let v=fac();while(s[i]==='*'||s[i]==='/'){const op=s[i++];const w=fac();v=op==='*'?v*w:v/w;}return v;};
  const ex_=()=>{let v=term();while(s[i]==='+'||s[i]==='-'){const op=s[i++];const w=term();v=op==='+'?v+w:v-w;}return v;};
  if(!s)return NaN;const v=ex_();if(i!==s.length)throw 0;return v;}
function statChip(k,txt){return '<span class="tag" title="'+k+'">'+k+' '+eff(k)+' → '+txt+'</span>';}

/* ===================== TITLE & CREATION ===================== */
function title(){S=null;setMusic('title');hud();setVeh(false);setBg(homeScene(4,'sore'));$('#chars').innerHTML='<div class="char right">'+portrait(NPC.ratna.look,'smile')+'</div><div class="char left">'+portrait({g:'m',hair:'spiky',hc:HAIRC[0],skin:SKINS[1],eye:EYEC[0],suit:'#2d3561',tie:'#c0392b'},'smirk')+'</div>';
  showTitle('<div class="ttl-wrap"><div class="ttl-crest">⚖️</div><h1>本懐 Phantasy</h1><p class="ttl-sub">The Financial Pathways</p><p class="ttl-ver">v6.0 · dari meja magang hingga holding lintas negara</p></div>');const has=!!loadSave(); // AIS-A0c: nama baru
  P('<div class="box"><h3>Selamat datang</h3><p class="mut" style="margin-top:0">Perjalanan profesi keuangan: konsultan pajak, akuntan, auditor, penilai, dan ahli kepabeanan. Persiapan Uji Kompetensi Perpajakan (PMK 55/2026) dan ujian profesi lain — dari magang hingga pemilik grup usaha lintas negara.</p><div class="grid2"><button class="btn gold" id="bNew">Mulai baru</button><button class="btn" id="bCont" '+(has?'':'disabled')+'>Lanjutkan</button></div></div>');
  on('#bNew',creation);on('#bCont',()=>{S=loadSave();buildRegistry();showTitle(null);startDay(true);});}
function creation(){showTitle(null);const L={g:'m',hair:'spiky',hc:HAIRC[0],skin:SKINS[1],eye:EYEC[0],suit:RANK_SUIT[0],tie:'#c0392b'};let name='';
  const prev=()=>{setBg(room({wall:'#e9e2d3',floor:'#b9a88f',win:'big',props:['plant']}));$('#chars').innerHTML='<div class="char center">'+portrait(L,'smile')+'</div>';};
  const HS={m:[['spiky','Spiky'],['side','Belah samping'],['short','Pendek'],['slick','Klimis']],f:[['long','Panjang'],['bob','Bob'],['pony','Kuncir'],['hijab','Hijab'],['bun','Sanggul']]};
  const draw=()=>{prev();P('<div class="box"><h3>Buat karaktermu</h3><input class="txt" id="nm" maxlength="18" placeholder="Nama pemain" value="'+esc(name)+'">'+
    '<div style="margin-top:8px"><span class="mut">Gender</span><br><span class="pill '+(L.g==='m'?'on':'')+'" data-g="m">Pria</span><span class="pill '+(L.g==='f'?'on':'')+'" data-g="f">Wanita</span></div>'+
    '<div style="margin-top:6px"><span class="mut">Gaya rambut</span><br>'+HS[L.g].map(h=>'<span class="pill '+(L.hair===h[0]?'on':'')+'" data-h="'+h[0]+'">'+h[1]+'</span>').join('')+'</div>'+
    '<div style="margin-top:6px"><span class="mut">'+(L.hair==='hijab'?'Warna hijab':'Warna rambut')+'</span><br>'+(L.hair==='hijab'?['#5b7fa6','#7a3b52','#4f7c8a','#8a6d3b','#3d5a40','#2b2b3b']:HAIRC).map(c=>'<span class="sw '+((L.hair==='hijab'?L.hij:L.hc)===c?'on':'')+'" style="background:'+c+'" data-c="'+c+'"></span> ').join('')+'</div>'+
    '<div style="margin-top:6px"><span class="mut">Warna kulit</span><br>'+SKINS.map(c=>'<span class="sw '+(L.skin===c?'on':'')+'" style="background:'+c+'" data-s="'+c+'"></span> ').join('')+'</div>'+
    '<div style="margin-top:6px"><span class="mut">Warna mata</span><br>'+EYEC.map(c=>'<span class="sw '+(L.eye===c?'on':'')+'" style="background:'+c+'" data-e="'+c+'"></span> ').join('')+'</div>'+
    '<div style="margin-top:12px"><button class="btn gold" id="go" style="width:100%">Mulai karier sebagai Magang ▶</button></div></div>');
    const nm=$('#nm');nm.oninput=()=>name=nm.value;
    document.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{L.g=e.dataset.g;L.hair=L.g==='m'?'spiky':'long';draw();});
    document.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{L.hair=e.dataset.h;draw();});
    document.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{if(L.hair==='hijab')L.hij=e.dataset.c;else L.hc=e.dataset.c;draw();});
    document.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{L.skin=e.dataset.s;draw();});
    document.querySelectorAll('[data-e]').forEach(e=>e.onclick=()=>{L.eye=e.dataset.e;draw();});
    $('#go').onclick=()=>{name=(name||'').trim();if(!name){toast('Isi nama dulu');return;}S=newGame({name,g:L.g,look:Object.assign({},L)});buildRegistry();save();intro();};};
  draw();}
function intro(){sceneOffice('smile');P('<div class="box mut">Ketuk layar cerita untuk melanjutkan dialog.</div>');hud();
  say([{w:'ratna',ex:'smile',t:'Selamat datang di Nusantara Tax Advisory, '+S.name+'! Saya Ratna, partner yang akan membimbingmu.'},
   {w:'ratna',ex:'talk',t:'Di sini kamu mulai sebagai Magang. Gajimu tetap setiap bulan, ditambah bonus dari pekerjaan yang kamu selesaikan.'},
   {w:'ratna',ex:'talk',t:'Ada empat jenis pekerjaan: kepatuhan (SPT dan TP-Doc), konsultasi, pendampingan pemeriksaan, dan nanti sengketa di pengadilan.'},
   {w:'ratna',ex:'think',t:'Promosi berjalan otomatis lewat evaluasi kinerja bulanan, asal KPI dan sertifikasimu memenuhi syarat.'},
   {w:'ratna',ex:'smile',t:'Begitu lulus UKP Tingkat A, kamu boleh membuka praktik sendiri dengan nama brand-mu. Atau bertahan di sini sampai Director. Pilihanmu.'},
   {w:'ratna',ex:'talk',t:'Saran saya: daftar Brevet A & B dulu. Kelasnya tiap malam sepulang kerja, materinya mengikuti silabus ujian, dan ujian akhirnya diambil dari materi itu.'},
   {w:'me',pos:'left',ex:'smile',t:'Siap, Bu! Saya akan berusaha sebaik mungkin.'}],()=>startDay(true));}

/* ===================== DAY LOOP ===================== */
function startDay(resume){if(!resume){S.flags.rested=S.flags.restNext||false;S.flags.restNext=false;v3Day();}
  if(!resume)marketTick();
  if(isSat()){S.phase='libur';if(!resume)S.eve=eveSlots();}
  else if(!resume||S.phase==='pagi'){S.phase='pagi';}
  hud();save();
  if(S.phase==='kerja'){office();return;}
  lobby();}
function lobby(){hud();sceneLobby(S.phase==='malam'?'neutral':'smile');const ph=S.phase;const notes=[];
  if(S.statPts>0)notes.push('Ada '+S.statPts+' poin stat dari level up (menu Karier).');if(S.study&&S.study.exam)notes.push('Ujian akhir '+CERT_NAME[S.study.id]+' siap diambil.');
  let main='';
  if(ph==='pagi')main='<button class="btn gold" id="bWork" style="width:100%;font-size:16px;padding:12px">🏢 Berangkat kerja</button>';
  else if(ph==='malam'||ph==='libur')main='<div class="row"><button class="btn gold" id="bEve" style="flex:2" '+(S.eve>0?'':'disabled')+'>'+(ph==='libur'?'🏖️ Kegiatan akhir pekan':'🌙 Kegiatan malam')+' ('+S.eve+')</button><button class="btn" id="bSleep" style="flex:1">😴 Tidur</button></div>';
  P('<div class="box"><h3><span>'+(ph==='pagi'?'Selamat pagi, ':ph==='malam'?'Selamat malam, ':'Akhir pekan, ')+esc(S.name)+'</span><span class="mut">'+esc(HOMES[S.home].n)+'</span></h3>'+
    (notes.length?'<div class="mut" style="margin-bottom:8px">• '+notes.map(esc).join('<br>• ')+'</div>':'')+main+'</div>'+
    '<div class="grid3">'+[['inv','📈','Investasi'],['edu','🎓','Pendidikan'],['car','👔','Karier'],['hr','👥','Tim & SDM'],['rel','💞','Relasi'],['gear','🎒','Perlengkapan'],['shop','🛒','Belanja'],['asset','🏠','Aset'],['kodeks','📜','Kodeks']].map(x=>'<button class="hub" data-m="'+x[0]+'"><b>'+x[1]+'</b>'+x[2]+(x[0]==='car'&&(S.statPts>0||canGoSolo()&&!S.flags.soloSeen)?' <span class="dot"></span>':'')+(x[0]==='edu'&&S.study&&S.study.exam?' <span class="dot"></span>':'')+(x[0]==='rel'&&relDot()?' <span class="dot"></span>':'')+'</button>').join('')+'</div>'+
    (S.news.length?'<div class="box" style="margin-top:10px"><h3>Berita pasar</h3><div class="mut">'+S.news.slice(0,3).map(esc).join('<br>')+'</div></div>':''));
  on('#bWork',goWork);on('#bEve',evening);on('#bSleep',sleep);on('[data-m]',e=>MENUS[e.dataset.m]());}
function goWork(){if(isSat())return;S.phase='kerja';S.hours=maxHours();genTasks();hud();save();
  sceneOffice('neutral');const greet=S.track==='emp'?pick(['Pagi! Daftar tugas hari ini sudah di inbox.','Klien menunggu. Kerjakan yang tenggatnya paling dekat dulu.','Ingat, tugas yang lewat tenggat menurunkan KPI.']):pick(['Pagi, '+S.name+'. Ada permintaan klien baru.','Klien baru menghubungi '+S.brand+' pagi ini.']);
  if(!S.flags.greet||Math.random()<.25){S.flags.greet=1;say([{w:S.track==='emp'?(S.rank<4?'ratna':'hartono'):'me',pos:S.track==='emp'?'center':'left',ex:'talk',t:greet}],()=>maybeEvent('work',office));}else maybeEvent('work',office);}
function office(){hud();if(DLG==null)sceneOffice(S.hours<2?'sad':'neutral');const open=S.tasks.filter(t=>!t.done).sort((a,b)=>a.due-b.due);
  const idle=S.staff.filter(s=>!s.busy);
  const card=t=>{const late=t.due<=S.day;const dl=t.due-S.day;const est=S.track==='emp'?'bonus ~'+fmtRp(BONUS[t.type]*GMULT[gI(t.grade)]):'fee ~'+fmtRp(FEE[t.type]*GMULT[gI(t.grade)]*feeMult());
    const canDel=(t.type==='kepatuhan'||t.type==='konsultasi')&&!t.by&&idle.some(s=>gI(s.grade)>=gI(t.grade));
    return '<div class="task '+(late?'late':'')+'"><div class="row sp"><span class="tt">'+ICON[t.type]+' '+esc(t.title)+'</span>'+gBadge(t.grade,t.stars)+'</div>'+
     '<div class="mut">'+esc(t.client.name)+' · '+({kepatuhan:'Kepatuhan',konsultasi:'Konsultasi',pendampingan:'Pendampingan',litigasi:'Sengketa'})[t.type]+' · '+t.hours+' jam · '+(dl<=0?'<b style="color:var(--red)">tenggat hari ini</b>':'tenggat '+dl+' hari')+' · '+est+'</div>'+
     (t.by?'<div class="mut" style="margin-top:4px">👤 Didelegasikan ke '+esc((S.staff.find(s=>s.id===t.by)||{}).name||'staf')+(t.type==='konsultasi'&&!t.reviewed?' · bisa di-review (0,5 jam)':'')+'</div>':'')+
     '<div class="row wrap" style="margin-top:6px">'+(t.by?(t.type==='konsultasi'&&!t.reviewed?'<button class="btn sm ghost" data-rv="'+t.id+'" '+(S.hours>=0.5?'':'disabled')+'>🔍 Review draf</button>':''):'<button class="btn sm" data-do="'+t.id+'" '+(S.hours>=t.hours?'':'disabled')+'>Kerjakan</button>'+(canDel?'<button class="btn sm ghost" data-dl="'+t.id+'">Delegasikan</button>':''))+'</div></div>';};
  P('<div class="box"><h3><span>📥 Inbox · '+(S.track==='emp'?'Nusantara Tax Advisory':esc(S.brand))+'</span><span class="mut">'+S.hours.toFixed(1)+' jam tersisa</span></h3>'+
    '<div class="mut" style="margin-bottom:6px">'+statChip('STA',maxHours()+' jam/hari')+statChip('TEL',(eff('TEL')>=40?'kepatuhan 1,5 jam':'cek ulang '+checksFor()+'×'))+'</div>'+(open.length?open.map(card).join(''):'<p class="mut">Inbox kosong. Kerja bagus!</p>')+
    '<button class="btn gold" id="bHome" style="width:100%;margin-top:4px">🌆 Selesai kerja, pulang</button></div>'+
    (S.staff.length?'<div class="box"><h3>Tim ('+S.staff.length+')</h3><div class="mut">'+S.staff.slice(0,8).map(s=>gBadge(s.grade,s.lv)+' '+esc(s.name)+(s.busy?' (sibuk)':'')).join(' · ')+'</div></div>':''));
  on('[data-do]',e=>doTask(S.tasks.find(t=>t.id===+e.dataset.do)));on('[data-dl]',e=>delegate(S.tasks.find(t=>t.id===+e.dataset.dl)));on('[data-rv]',e=>reviewDraft(S.tasks.find(t=>t.id===+e.dataset.rv)));on('#bHome',endWork);}
function spend(h){S.hours=Math.max(0,S.hours-h);}
function doTask(t){if(!t||S.hours<t.hours)return;spend(t.hours);CUR_TOPIC=taskTopic(t);({kepatuhan:runKepatuhan,konsultasi:runKonsultasi,pendampingan:runPendampingan,litigasi:runLitigasi})[t.type](t);}
function finishTask(t,q,res){t.done=true;t.q=q;if(t.type==='pendampingan')S.buffs.patience=0;if(t.type==='litigasi')S.buffs.heart=0;if(t.partner)icGain(t.partner,15);CUR_TOPIC=null;checkAch();hud();save();}
function delegate(t){const cands=S.staff.filter(s=>!s.busy&&gI(s.grade)>=gI(t.grade)).sort((a,b)=>staffChance(b,t)-staffChance(a,t));
  modal('<h3>Delegasikan: '+esc(t.title)+'</h3><p class="mut">Staf hanya bisa menangani tugas dengan grade setara atau di bawah grade-nya. Hasil keluar saat jam kerja berakhir.</p>'+cands.map(s=>'<div class="statline"><span>'+gBadge(s.grade,s.lv)+' '+esc(s.name)+' <span class="mut">'+(t.type==='kepatuhan'?'TEL ':'ANL ')+s.stats[t.type==='kepatuhan'?'TEL':'ANL']+'</span></span><button class="btn sm" data-s="'+s.id+'">'+Math.round(staffChance(s,t)*100)+'% berhasil</button></div>').join('')+'<button class="btn ghost" id="x" style="margin-top:8px;width:100%">Batal</button>');
  on('#x',closeModal);on('[data-s]',e=>{const s=S.staff.find(x=>x.id===+e.dataset.s);s.busy=true;t.by=s.id;closeModal();toast('📤 '+s.name+' mengerjakan '+t.title);office();});}
function staffResult(t){const s=S.staff.find(x=>x.id===t.by);if(!s)return'wrong';const ch=staffChance(s,t);const r=Math.random();return r<ch?'best':r<ch+(1-ch)*0.5?'ok':'wrong';}
function reviewDraft(t){const c=getCase(t);const s=S.staff.find(x=>x.id===t.by);if(!c||!s)return;spend(0.5);t.reviewed=true;const q=staffResult(t);const prop=q==='best'?c.options.find(o=>o.id===c.correct):pick(c.options.filter(o=>o.id!==c.correct));
  sceneMeet();setChars([{look:s.look,pos:'right',ex:'talk'},{w:'me',pos:'left',ex:'think'}]);
  const m=modal('<h3>🔍 Review draf '+esc(s.name)+' '+gBadge(s.grade,s.lv)+'</h3><div class="mut">'+esc(c.scenario)+'</div><p><b>'+esc(c.question)+'</b></p><div class="stmt">Draf staf: <b>'+esc(prop.text)+'</b></div><div class="row"><button class="btn green" id="ap">✔ Setujui</button><button class="btn" id="rv">✎ Revisi sendiri</button></div><div id="rx"></div>');
  const fin=(o,byMe)=>{const res=payout(t,o.quality,!byMe);if(o.id===c.correct)staffGain(s,byMe?40:25);else if(!byMe)S.rep=Math.max(0,S.rep-2);srsUpdate(c.id,o.quality);addKM(c.topic,o.quality==='best'?1:o.quality==='ok'?.4:-1);s.busy=false;finishTask(t,o.quality);
    m.querySelector('#rx').innerHTML='<div class="verdict v-'+o.quality+'">'+({best:'TEPAT!',ok:'CUKUP',risky:'BERISIKO',wrong:'KELIRU'})[o.quality]+'</div><div class="mut">'+esc(c.explanation)+'</div><div class="legal">'+c.legalBasis.map(l=>'<span>§ '+esc(l)+'</span>').join('')+'</div><button class="btn gold" id="cl" style="width:100%;margin-top:8px">Lanjut</button>';on('#cl',()=>{closeModal();office();});};
  on('#ap',()=>{m.querySelector('#ap').remove();m.querySelector('#rv').remove();fin(prop,false);},m);
  on('#rv',()=>{m.querySelector('#ap').remove();m.querySelector('#rv').remove();m.querySelector('#rx').innerHTML=shuffle(c.options.slice()).map((o,i)=>'<button class="opt" data-o="'+esc(o.id)+'"><b>'+'ABCDE'[i]+'.</b>'+esc(o.text)+'</button>').join('');on('.opt',e=>fin(c.options.find(o=>o.id===e.dataset.o),true),m);},m);}
function endWork(){const msgs=[];for(const t of S.tasks.filter(t=>!t.done&&t.by)){const q=staffResult(t);const s=S.staff.find(x=>x.id===t.by);const r=payout(t,q,true);if(s){s.busy=false;const up=staffGain(s,q==='best'?20*(gI(t.grade)+1):8);if(up)msgs.push(s.name+' naik ke ★'+s.lv);}if(t.type==='konsultasi')srsUpdate(t.data.caseId,q);finishTask(t,q);msgs.push((s?s.name:'Staf')+': '+t.title.slice(0,24)+'… '+({best:'tepat',ok:'cukup',wrong:'keliru'})[q]);}
  let late=0;S.tasks.forEach(t=>{if(!t.done&&t.due<=S.day){t.done=true;t.q='late';late++;if(S.track==='emp'){S.kpi=Math.max(0,S.kpi-5*(gI(t.grade)+1));}else S.rep=Math.max(0,S.rep-3);}});
  if(late)msgs.push(late+' tugas lewat tenggat'+(S.track==='emp'?' (KPI turun)':' (reputasi turun)'));
  S.tasks=S.tasks.filter(t=>!t.done);S.staff.forEach(s=>s.busy=false);S.phase='malam';S.eve=eveSlots();save();
  if(msgs.length)modal('<h3>Laporan akhir hari</h3><div class="mut">'+msgs.map(esc).join('<br>')+'</div><button class="btn gold" id="ok" style="width:100%;margin-top:8px">Pulang</button>');else lobby();on('#ok',()=>{closeModal();lobby();});}
function sleep(){S.day++;const a=dp(S.day-1),b=dp(S.day);const q=[];
  if(a.week!==b.week)weekly();
  if(a.month!==b.month)q.push(monthEnd);if(a.year!==b.year)q.push(yearEnd);
  if(S.study&&!S.study.exam&&S.study.i>=studyN())S.study.exam=true;
  const run=()=>{const f=q.shift();if(f)f(run);else startDay();};run();}
function weekly(){S.risk=Math.max(0,S.risk-5);const ch=S.risk/250*(1-Math.min(eff('INT'),150)/200)*(S.certs.cpaid?0.8:1)*riskMult();
  if(S.risk>0&&Math.random()<ch){const loss=Math.round(Math.max(S.money*0.04,2e6*(pGradeI()+1)));S.money-=loss;S.rep=Math.max(0,S.rep-5);S.risk=Math.max(0,S.risk-30);log('Konsekuensi tertunda −'+fmtRp(loss));S.flags.riskHit=loss;}}

/* ---------- month / year ---------- */
function monthEnd(cb){const lines=[];let promo=null;v3Month(lines);
  if(S.track==='emp'){const sal=RANKS[S.rank].sal;S.money+=sal+S.bonusM;lines.push(['Gaji '+RANKS[S.rank].n,sal]);lines.push(['Bonus penyelesaian pekerjaan',S.bonusM]);
    const nx=RANKS[S.rank+1];if(nx&&S.kpi>=nx.kpi&&(!nx.req||nx.req(S).every(x=>x[0]))){S.rank++;promo=RANKS[S.rank];syncTeam();log('Promosi: '+promo.n);}}
  else{const sal=Math.round(S.staff.reduce((a,s)=>a+s.salary,0)*financeMult());const rent=Math.round(OWN_OFF[S.office].rent*(S.certs.cpma?0.95:1)*financeMult());S.money-=sal+rent;lines.push(['Pendapatan firma bulan ini',S.incomeM]);lines.push(['Gaji staf',-sal]);lines.push(['Sewa/perawatan kantor',-rent]);}
  const h=HOMES[S.home];const hc=h.rent!=null?h.rent:Math.round(h.p*0.005);S.money-=hc;lines.push([h.rent!=null?'Sewa '+h.n:'Perawatan rumah',-hc]);
  if(S.vehicle>=0){const vc=Math.round(VEH[S.vehicle].p*0.01);S.money-=vc;lines.push(['Perawatan kendaraan',-vc]);}
  const ads=Math.round(S.side.followers*150);if(ads){S.money+=ads;lines.push(['Iklan konten ('+S.side.followers.toLocaleString('id-ID')+' pengikut)',ads]);}
  if(S.side.books){const roy=Math.round(S.side.books*1e6*GMULT[pGradeI()]);S.money+=roy;lines.push(['Royalti '+S.side.books+' buku',roy]);}
  if(S.flags.intM){lines.push(['Bunga/kupon bersih (sudah dipotong PPh final)',Math.round(S.flags.intM)]);S.flags.intM=0;}
  if(S.flags.riskHit){lines.push(['Konsekuensi saran berisiko (pemeriksaan/komplain)',-S.flags.riskHit]);S.flags.riskHit=0;}
  S.bonusM=0;S.incomeM=0;S.mflags={};save();
  sceneOffice('neutral');
  const show=()=>{modal('<h3>📊 Laporan bulanan · '+MONTHS[(dp(S.day).month+11)%12]+'</h3>'+lines.map(l=>'<div class="statline"><span>'+esc(l[0])+'</span><b style="color:'+(l[1]<0?'var(--red)':'var(--green)')+'">'+fmtRp(l[1])+'</b></div>').join('')+
    (S.track==='emp'?'<div class="mut" style="margin-top:8px">KPI kumulatif '+S.kpi+(RANKS[S.rank+1]?' · promosi berikutnya ('+RANKS[S.rank+1].n+') di KPI '+RANKS[S.rank+1].kpi+(RANKS[S.rank+1].req?' + '+RANKS[S.rank+1].req(S).map(x=>(x[0]?'✓ ':'✗ ')+x[1]).join(', '):''):'')+'</div>':'<div class="mut" style="margin-top:8px">'+esc(firmStage())+' · '+S.staff.length+' staf</div>')+
    '<button class="btn gold" id="ok" style="width:100%;margin-top:10px">Lanjut</button>');on('#ok',()=>{closeModal();cb();});};
  if(promo){say([{w:'hartono',ex:'smile',t:'Evaluasi kinerja bulan ini selesai. KPI dan sertifikasimu memenuhi syarat.'},{w:'hartono',ex:'talk',t:'Selamat, '+S.name+'! Mulai hari ini jabatanmu '+promo.n+'. Gaji pokokmu kini '+fmtRp(promo.sal)+' per bulan.'},promo.team.length?{w:'hartono',ex:'talk',t:'Kamu juga memimpin tim '+promo.team.length+' orang. Delegasikan tugas ringan kepada mereka.'}:null,{w:'me',pos:'left',ex:'smile',t:'Terima kasih, Pak! Saya tidak akan mengecewakan.',fx:()=>cutin('PROMOSI!','#ffe27a')}],()=>{sceneOffice('smile');show();});}
  else show();}
function yearEnd(cb){S.age++;let html='';
  if(S.track==='own'){const my=Math.round(S.rep+S.yrIncome/2e7+S.yrBest*1.5);S.rivals.forEach(r=>r.s=Math.round(r.s*(r.g+rnd(-.08,.1))));const rows=[...S.rivals.map(r=>({n:r.n,s:r.s})),{n:S.brand,s:my,me:1}].sort((a,b)=>b.s-a.s);const rk=rows.findIndex(r=>r.me)+1;
    if(rk===1){S.trophies++;S.rep+=20;}else if(rk===2)S.rep+=8;html='<h3>🏆 Anugerah Pajak Tahun '+(dp(S.day).year-1)+'</h3><table class="rk">'+rows.map((r,i)=>'<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.n)+'</td><td style="text-align:right">'+r.s+'</td></tr>').join('')+'</table><p>'+(rk===1?'🏆 <b>'+esc(S.brand)+' Firma Pajak Terbaik!</b> Reputasi +20':rk===2?'🥈 Peringkat 2 · Reputasi +8':'Peringkat '+rk+'. Tahun depan pasti bisa!')+'</p>';}
  else{const good=S.kpiYear>=RANKS[S.rank].kpi*0.35+150;if(good){S.trophies++;S.money+=RANKS[S.rank].sal;}html='<h3>🏆 Malam Penghargaan Nusantara Tax Advisory</h3><p>KPI tahun ini: <b>'+S.kpiYear+'</b></p><p>'+(good?'Kamu terpilih sebagai <b>Karyawan Terbaik</b>! Bonus satu bulan gaji.':'Belum terpilih sebagai karyawan terbaik tahun ini.')+'</p>';}
  S.kpiYear=0;S.yrIncome=0;S.yrBest=0;save();sceneAward();setChars([{w:'me',ex:'smile'}]);modal(html+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();cb();});}

/* ===================== GAMEPLAY 1: KEPATUHAN ===================== */
function runKepatuhan(t){const T=TPL[t.data.tpl];const sel={};let checks=checksFor(),hints=hintsFor();sceneOffice('think');
  const items=t.data.items;
  const draw=()=>{P('<div class="box"><h3><span>📑 '+esc(T.n)+'</span>'+gBadge(t.grade,t.stars)+'</h3><div class="mut">'+esc(t.client.name)+(['unifikasi','ppn','pph22','meterai'].includes(t.data.tpl)?' · Masa '+t.data.period:'')+' · klasifikasikan setiap baris</div>'+
    '<div style="margin:6px 0">'+statChip('TEL','cek ulang '+checks+'×')+statChip('ANL','petunjuk '+hints+'×')+'</div>'+
    items.map((it,i)=>'<div class="item" id="it'+i+'"><div>'+esc(it.t)+(it.amt?' · <b>'+fmtRp(it.amt)+'</b>':'')+'</div><div class="cats">'+T.cats.map(c=>'<button class="cat '+(sel[i]===c.id?'on':'')+'" data-i="'+i+'" data-c="'+c.id+'">'+esc(c.n)+'</button>').join('')+'</div></div>').join('')+
    '<div class="row wrap"><button class="btn sm ghost" id="chk" '+(checks>0?'':'disabled')+'>🔎 Cek ulang</button><button class="btn sm ghost" id="hin" '+(hints>0?'':'disabled')+'>💡 Petunjuk</button></div>'+
    '<button class="btn gold" id="sub" style="width:100%;margin-top:10px">📤 Lapor via Coretax</button></div>');
    on('.cat',e=>{sel[+e.dataset.i]=e.dataset.c;draw();});
    on('#chk',()=>{if(checks<=0)return;checks--;const w=items.filter((it,i)=>sel[i]!==it.c).length;toast(w?'🔎 '+w+' baris masih keliru atau kosong':'🔎 Semua baris sudah tepat!');draw();});
    on('#hin',()=>{if(hints<=0)return;const w=items.map((it,i)=>i).filter(i=>sel[i]!==items[i].c);if(!w.length){toast('Tidak ada yang perlu diperbaiki');return;}hints--;draw();$('#it'+pick(w)).classList.add('hint');});
    on('#sub',()=>{if(Object.keys(sel).length<items.length){toast('Klasifikasikan semua baris dulu');return;}submit();});};
  const submit=()=>{const m=modal('<h3>📤 Coretax DJP</h3><div class="mut" id="st">Memvalidasi data…</div><div class="prog" style="margin-top:8px"><i id="pb"></i></div><div id="res" style="margin-top:10px;text-align:center"></div>');
    const steps=['Memvalidasi data…','Menandatangani dengan kode otorisasi…','Mengirim SPT…','Menerima bukti penerimaan elektronik…'];let k=0;
    const iv=setInterval(()=>{k++;$('#pb').style.width=(k*25)+'%';if(steps[k])$('#st').textContent=steps[k];if(k>=4){clearInterval(iv);finish(m);}},420);};
  const finish=m=>{const ok=items.filter((it,i)=>sel[i]===it.c).length;const acc=ok/items.length;const q=acc>=.9?'best':acc>=.7?'ok':acc>=.5?'risky':'wrong';
    const r=payout(t,q);const dk=addKM(T.topic,acc<.5?-1:acc);finishTask(t,q);
    let summary='';if(T.cats[0].r!=null){const tot={};items.forEach(it=>{const c=T.cats.find(x=>x.id===it.c);tot[c.n]=(tot[c.n]||0)+(it.fix!=null?it.fix:c.fix!=null?c.fix:it.amt*(it.r!=null?it.r:(c.r||0)));});summary='<div class="mut">Ringkasan yang benar: '+Object.entries(tot).filter(x=>x[1]).map(x=>esc(x[0])+' '+fmtRp(x[1])).join(' · ')+'</div>';}
    else if(t.data.tpl==='op'){const net=items.filter(it=>it.c==='net').reduce((a,it)=>a+it.amt,0);const krd=items.filter(it=>it.c==='krd').reduce((a,it)=>a+it.amt,0);const pkp=Math.max(0,Math.floor((net-54e6)/1000)*1000);const pt=pph17(pkp);summary='<div class="mut">Penghasilan neto tarif umum '+fmtRp(net)+' − PTKP TK/0 Rp54 jt = PKP '+fmtRp(pkp)+' → PPh Pasal 17 '+fmtRp(pt)+' − kredit pajak '+fmtRp(krd)+' = '+(pt-krd>=0?'kurang bayar '+fmtRp(pt-krd):'lebih bayar '+fmtRp(krd-pt))+'. Penghasilan final & bukan objek tidak digabung.</div>';}
    else if(t.data.tpl==='badande'){const nde=items.filter(it=>it.c==='nde').reduce((a,it)=>a+it.amt,0),kap=items.filter(it=>it.c==='kap').reduce((a,it)=>a+it.amt,0);summary='<div class="mut">Penyesuaian fiskal positif (NDE) '+fmtRp(nde)+'. Pengeluaran yang harus dikapitalisasi '+fmtRp(kap)+' dikeluarkan dari beban dan dibebankan lewat penyusutan/amortisasi (UU PPh Pasal 11 & 11A). PPh 22% atas penyesuaian NDE ≈ '+fmtRp(Math.round(nde*.22))+'.</div>';}
    else if(t.data.tpl==='badan'){let pos=0,neg=0;items.forEach(it=>{if(it.c==='pos')pos+=it.amt;if(it.c==='neg')neg+=it.amt;});const lab=Math.round(rnd(2e9,8e9)*GMULT[gI(t.grade)]**.5/1e6)*1e6;const pkp=lab+pos-neg;summary='<div class="mut">Laba komersial '+fmtRp(lab)+' + penyesuaian fiskal positif '+fmtRp(pos)+' − penyesuaian fiskal negatif '+fmtRp(neg)+' = PKP '+fmtRp(pkp)+' → PPh 22% '+fmtRp(pkp*.22)+'</div>';}
    sceneOffice(q==='best'?'smile':q==='wrong'?'shock':'neutral');if(r.money)floater('+'+fmtRp(r.money));
    m.querySelector('#res').innerHTML=(q!=='wrong'?'<div class="stamp">BPE DITERIMA</div>':'<div class="stamp" style="color:var(--red);border-color:var(--red)">PERLU PEMBETULAN</div>')+
      '<div class="verdict v-'+q+'" style="margin-top:8px">'+ok+'/'+items.length+' baris tepat</div>'+summary+rewardHTML(r,T.topic,dk)+
      '<details style="text-align:left;margin-top:6px" '+(ok<items.length?'open':'')+'><summary>Pembahasan per baris</summary>'+items.map((it,i)=>{const mine=T.cats.find(c=>c.id===sel[i]),key=T.cats.find(c=>c.id===it.c);const hit=sel[i]===it.c;return '<div style="margin:6px 0;font-size:12.5px;border-left:3px solid '+(hit?'var(--green)':'var(--red)')+';padding-left:6px">'+(hit?'✅':'❌')+' '+esc(it.t)+(it.amt?' · '+fmtRp(it.amt):'')+'<br><span class="mut">Jawabanmu:</span> <b style="color:'+(hit?'var(--green)':'var(--red)')+'">'+esc(mine?mine.n:'—')+'</b>'+(hit?'':' · <span class="mut">Kunci:</span> <b style="color:var(--green)">'+esc(key?key.n:it.c)+'</b>')+'<br><span class="mut">'+esc(it.why)+'</span></div>';}).join('')+'</details>'+
      '<button class="btn gold" id="cl" style="width:100%;margin-top:10px">Kembali ke inbox</button>';on('#cl',()=>{closeModal();office();},m);(q==='best'||q==='ok')?SFX.ok():SFX.bad();};
  draw();}
function rewardHTML(r,topic,dk){return '<div class="grid2" style="margin-top:8px;font-size:13px;text-align:left"><div class="box" style="margin:0;padding:6px">'+(S.track==='emp'?'Bonus':'Fee')+': <b>'+fmtRp(r.money)+'</b></div><div class="box" style="margin:0;padding:6px">'+(S.track==='emp'?'KPI +'+r.kpi:'Reputasi '+(r.rep>=0?'+':'')+r.rep)+'</div><div class="box" style="margin:0;padding:6px">XP +'+r.xp+(r.up?' · LEVEL UP!':'')+'</div><div class="box" style="margin:0;padding:6px">'+esc(TOPICS[topic].n)+' '+Math.round(S.km[topic])+' ('+(dk>=0?'+':'')+dk.toFixed(1)+')</div></div>';}

/* ===================== GAMEPLAY 2: KONSULTASI ===================== */
function runKonsultasi(t){const c=getCase(t);if(!c){finishTask(t,'ok');office();return;}const look=t.look;let hints=hintsFor();sceneMeet();
  say([{look,w:'client',name:t.client.name,ex:'talk',t:'Selamat siang. Saya dari '+t.client.name+'. '+c.scenario},{look,w:'client',name:t.client.name,ex:'think',t:c.question}],()=>{
    setChars([{look,pos:'right',ex:'neutral'},{w:'me',pos:'left',ex:'think'}]);const opts=shuffle(c.options.slice());
    P('<div class="box"><h3><span>💬 '+esc(t.client.name)+'</span>'+gBadge(t.grade,t.stars)+'</h3><div class="mut" style="margin-bottom:4px">'+esc(c.scenario)+'</div><b>'+esc(c.question)+'</b>'+
      '<div>'+opts.map((o,i)=>'<button class="opt" data-o="'+esc(o.id)+'"><b>'+'ABCDE'[i]+'.</b>'+esc(o.text)+'</button>').join('')+'</div>'+calcHTML()+
      '<div class="row wrap" style="margin-top:8px"><button class="btn sm ghost" id="hin" '+(hints>0?'':'disabled')+'>💡 Petunjuk ('+hints+')</button>'+statChip('ANL','petunjuk '+hints+'×')+statChip('KAR','fee ×'+feeMult().toFixed(2))+(c.statCheck?statChip(c.statCheck.stat,eff(c.statCheck.stat)>=c.statCheck.threshold?'bonus aktif':'butuh '+c.statCheck.threshold):'')+'</div></div>');
    bindCalc($('#panel'));
    on('#hin',()=>{if(hints<=0)return;const w=[...document.querySelectorAll('.opt:not(.elim)')].filter(b=>c.options.find(o=>o.id===b.dataset.o).quality==='wrong');if(!w.length)return;pick(w).classList.add('elim');hints--;$('#hin').textContent='💡 Petunjuk ('+hints+')';if(!hints)$('#hin').disabled=true;});
    on('.opt',e=>{const o=c.options.find(x=>x.id===e.dataset.o);const q=o.quality;const ef=o.effects||{};
      document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.dataset.o===c.correct)b.classList.add('good');else if(b===e)b.classList.add('bad');});
      let r=payout(t,q);if(q==='wrong'&&ef.feeMultiplier){const temp=Math.round(FEE.konsultasi*GMULT[gI(t.grade)]*ef.feeMultiplier*(S.track==='emp'?0.05:0.8)/1000)*1000;if(S.track==='emp')S.bonusM+=temp;else S.money+=temp;r.money+=temp;}
      if(ef.integrity)S.stats.INT=clamp(S.stats.INT+ef.integrity,0,999);if(ef.risk)S.risk+=ef.risk;if(ef.rep)S.rep=Math.max(0,S.rep+ef.rep);
      if(q==='best'&&c.statCheck&&eff(c.statCheck.stat)>=c.statCheck.threshold){S.rep+=c.statCheck.bonusRep||0;r.rep+=c.statCheck.bonusRep||0;}
      srsUpdate(c.id,q);const dk=addKM(c.topic,q==='best'?1:q==='ok'?.4:q==='risky'?0:-1);finishTask(t,q);
      setChars([{look,pos:'right',ex:q==='best'?'smile':q==='ok'?'neutral':q==='risky'?'think':'angry'},{w:'me',pos:'left',ex:q==='best'?'smile':q==='wrong'?'shock':'neutral'}]);
      const fin=()=>{if(r.money)floater('+'+fmtRp(r.money));const d=document.createElement('div');d.innerHTML='<div class="verdict v-'+q+'">'+({best:'TEPAT!',ok:'CUKUP',risky:'BERISIKO',wrong:'KELIRU'})[q]+'</div>'+(o.feedback?'<div class="stmt">'+esc(o.feedback)+'</div>':'')+
        rewardHTML(r,c.topic,dk)+'<p style="font-size:13px"><b>Penjelasan.</b> '+esc(c.explanation)+'</p><div class="legal">'+c.legalBasis.map(l=>'<span>§ '+esc(l)+'</span>').join('')+'</div><button class="btn gold" id="cl" style="width:100%;margin-top:10px">Kembali ke inbox</button>';
        $('#panel .box').appendChild(d);d.scrollIntoView({behavior:'smooth'});on('#cl',office);(q==='best'||q==='ok')?SFX.ok():SFX.bad();};
      if(q==='best')cutin('TEPAT!','#d6ffe4',fin);else fin();});});}

/* ===================== GAMEPLAY 3: PENDAMPINGAN ===================== */
function runPendampingan(t){const A=ARCS.get(t.data.arcId);const st=S.arcState[A.id];const stg=A.stages[t.data.stage];const off=stg.officer;sceneKPP();
  let findings=[...st.carried.map(id=>findF(A,id)),...stg.findings].filter(Boolean);const res={};let pat=patienceFor(),fir=firasatFor();
  say(stg.intro.map((x,i)=>({w:off,ex:i?'talk':'neutral',t:x})),()=>{
    if(!findings.length){wrap();return;}draw();});
  function draw(){setChars([{w:off,pos:'right',ex:'neutral'},{w:'me',pos:'left',ex:'think'}]);
    P('<div class="box"><h3><span>🗂️ '+esc(stg.name)+'</span>'+gBadge(t.grade,t.stars)+'</h3><div class="mut">'+esc(A.client.name)+' · '+esc(NPC[off].n)+' ('+esc(NPC[off].role)+')</div>'+
     '<div style="margin:6px 0">Kesabaran <span class="hearts">'+'♥'.repeat(pat)+'</span> '+statChip('KOM','kesabaran '+patienceFor())+statChip('ANL','firasat '+fir+'×')+'</div>'+
     findings.map(f=>'<div class="item'+(res[f.id]?'':'')+'"><div>'+esc(f.text)+'</div><div class="mut">Potensi koreksi '+fmtRp(f.amount)+'</div>'+(res[f.id]?'<div style="margin-top:4px">'+res[f.id].tag+'</div>':'<div class="row wrap" style="margin-top:6px"><button class="btn sm" data-ev="'+f.id+'" '+(pat>0?'':'disabled')+'>📁 Ajukan bukti</button><button class="btn sm ghost" data-ag="'+f.id+'">✋ Akui temuan</button>'+(fir>0?'<button class="btn sm ghost" data-fi="'+f.id+'">🔮 Firasat</button>':'')+'</div>')+'</div>').join('')+
     (findings.every(f=>res[f.id])||pat<=0?'<button class="btn gold" id="wr" style="width:100%">Tutup pembahasan</button>':'')+'</div>');
    on('[data-ev]',e=>pickEv(findF(A,e.dataset.ev)));on('[data-ag]',e=>agree(findF(A,e.dataset.ag)));on('#wr',wrap);
    on('[data-fi]',e=>{fir--;const f=findF(A,e.dataset.fi);toast(f.valid?'🔮 Firasat: temuan ini tampaknya memang benar.':'🔮 Firasat: '+(A.evidence.find(x=>x.id===f.evidence)||{}).n+' bisa jadi kuncinya.');draw();});}
  function pickEv(f){const m=modal('<h3>📁 Berkas klien</h3>'+A.evidence.map(ev=>'<button class="opt" data-e="'+ev.id+'"><b>'+esc(ev.n)+'</b><br><span class="mut">'+esc(ev.d)+'</span></button>').join('')+'<button class="btn ghost" id="x" style="width:100%">Batal</button>');
    on('#x',closeModal,m);on('[data-e]',e=>{closeModal();if(!f.valid&&e.dataset.e===f.evidence){res[f.id]={ok:1,tag:'✅ Koreksi batal<div class="mut">📘 '+esc(f.lesson)+'</div>',saved:f.amount};say([{w:'me',pos:'left',ex:'smile',t:'Mohon lihat dokumen ini, '+NPC[off].n+'.'},{w:off,ex:'shock',t:f.win,fx:()=>cutin('TEPAT!','#d6ffe4')}],draw);}
      else{pat--;say([{w:off,ex:'angry',t:f.valid?'Dokumen itu tidak mengubah fakta temuan ini.':'Dokumen ini tidak relevan dengan temuan tersebut.',fx:shake}],()=>{if(pat<=0)findings.forEach(x=>{if(!res[x.id])res[x.id]={ok:0,tag:'⛔ Tetap dikoreksi (kesabaran habis)',stand:1};});draw();});SFX.bad();}},m);}
  function agree(f){if(f.valid){res[f.id]={ok:1,tag:'🤝 Disetujui & dibetulkan<div class="mut">📘 '+esc(f.lesson)+'</div>',settled:1};say([{w:'me',pos:'left',ex:'neutral',t:'Kami mengakui temuan ini dan akan melakukan pembetulan.'},{w:off,ex:'smile',t:f.win}],draw);}
    else{res[f.id]={ok:0,tag:'⚠️ Diakui, padahal bisa dibantah<div class="mut">📘 '+esc(f.lesson)+'</div>',settled:1};say([{w:off,ex:'smile',t:'Baik, koreksi kami catat.'}],draw);}}
  function wrap(){const tot=findings.length;const good=findings.filter(f=>res[f.id]&&res[f.id].ok).length;const acc=tot?good/tot:1;const q=acc>=.99?'best':acc>=.6?'ok':acc>=.34?'risky':'wrong';
    const carried=findings.filter(f=>res[f.id]&&res[f.id].stand).map(f=>f.id);st.carried=carried;st.saved+=findings.reduce((a,f)=>a+(res[f.id]&&res[f.id].saved||0),0);
    const r=payout(t,q);const dk=addKM(A.topic,acc);finishTask(t,q);const nextI=t.data.stage+1;let nextTxt='';
    if(nextI<A.stages.length&&(A.stages[nextI].findings.length||carried.length)){S.tasks.push({id:S.nid++,type:'pendampingan',grade:A.grade,stars:A.stars,title:A.title+' · '+A.stages[nextI].name,client:A.client,look:t.look,hours:HOURS.pendampingan,due:S.day+3,data:{arcId:A.id,stage:nextI}});nextTxt='Tahap berikutnya ('+A.stages[nextI].name+') masuk inbox.';}
    else nextTxt=carried.length?'Masih ada pos yang disengketakan: bisa diajukan banding ke Pengadilan Pajak (3 bulan sejak keputusan keberatan diterima).':'Kasus selesai. Total koreksi yang berhasil dibatalkan: '+fmtRp(st.saved)+'.';
    if(r.money)floater('+'+fmtRp(r.money));
    P('<div class="box"><h3>Hasil '+esc(stg.name)+'</h3><div class="verdict v-'+q+'">'+good+'/'+tot+' temuan ditangani tepat</div>'+rewardHTML(r,A.topic,dk)+'<div class="stmt">'+esc(stg.note)+'</div><p class="mut">'+esc(nextTxt)+'</p><button class="btn gold" id="cl" style="width:100%">Kembali ke inbox</button></div>');on('#cl',office);}}
function findF(A,id){for(const s of A.stages)for(const f of s.findings)if(f.id===id)return f;return null;}

/* ===================== GAMEPLAY 4: LITIGASI ===================== */
function runLitigasi(t){const TR=TRIALS.get(t.data.trialId);setMusic('court');const presider=TR.kind==='arbitrase'?'arb_chair':(TR.kind==='apa'||TR.kind==='map')?'kartika':'hakim';
  const bgJ=TR.kind==='arbitrase'?courtBG('arb'):(TR.kind==='apa'||TR.kind==='map')?courtBG('apa'):courtBG('judge',TR.venue==='Mahkamah Agung'?'MAHKAMAH AGUNG':'PENGADILAN PAJAK');
  const bgO=(TR.kind==='apa'||TR.kind==='map')?courtBG('apa'):TR.kind==='arbitrase'?courtBG('arb'):courtBG('opp');const bgD=(TR.kind==='apa'||TR.kind==='map')?courtBG('apa'):TR.kind==='arbitrase'?courtBG('arb'):courtBG('def');
  let hearts=heartsFor(),fir=firasatFor(),i=0;const done={},warn={};const need=TR.statements.filter(s=>s.contra).length;
  setVeh(false);setBg(bgJ);
  say([{w:presider,ex:'neutral',t:TR.intro[0],bg:bgJ},...TR.intro.slice(1).map(x=>({w:presider,ex:'talk',t:x})),{w:'me',pos:'left',ex:'smirk',t:'Kuasa hukum '+(S.track==='own'?S.brand:'Nusantara Tax Advisory')+' siap, Yang Mulia.',bg:bgD}],()=>{cross();});
  function cross(){setBg(bgO);const s=TR.statements[i];setChars([{w:TR.opp,ex:done[i]?'sad':'neutral'}]);
    P('<div class="box"><h3><span>⚖️ '+esc(TR.title)+'</span>'+gBadge(t.grade,t.stars)+'</h3><div class="row sp"><span>Kredibilitas <span class="hearts">'+'♥'.repeat(hearts)+'</span></span><span class="mut">'+Object.keys(done).length+'/'+need+' dalil terpatahkan</span></div>'+
     '<div style="margin:4px 0">'+statChip('KOM','kredibilitas '+heartsFor())+statChip('ANL','firasat '+fir+'×')+'</div>'+
     '<div class="mut">Dalil '+(i+1)+'/'+TR.statements.length+' — '+esc(NPC[TR.opp].n)+'</div><div class="stmt '+(done[i]?'done':'')+(warn[i]?' warn':'')+'">'+esc(s.text)+'</div>'+
     '<div class="grid2"><button class="btn ghost" id="pv">◀ Sebelumnya</button><button class="btn ghost" id="nx">Berikutnya ▶</button><button class="btn" id="pr" '+(done[i]?'disabled':'')+'>🗣️ Tekan</button><button class="btn red" id="ob" '+(done[i]?'disabled':'')+'>📁 Sanggah!</button></div>'+
     (fir>0?'<button class="btn sm ghost" id="fi" style="margin-top:8px">🔮 Firasat (tandai dalil yang janggal)</button>':'')+'</div>');
    on('#pv',()=>{i=(i-1+TR.statements.length)%TR.statements.length;cross();});on('#nx',()=>{i=(i+1)%TR.statements.length;cross();});
    on('#pr',()=>say([{w:'me',pos:'left',ex:'angry',t:'Mohon dijelaskan lebih rinci!',bg:bgD,fx:()=>cutin('TUNGGU!','#e7f1ff')},{w:TR.opp,ex:'talk',t:s.press,bg:bgO}],cross));
    on('#ob',()=>evid());on('#fi',()=>{fir--;TR.statements.forEach((x,k)=>{if(x.contra&&!done[k])warn[k]=1;});toast('🔮 Dalil yang janggal ditandai');cross();});}
  function evid(){const m=modal('<h3>📁 Bukti di tangan</h3>'+TR.evidence.map(ev=>'<button class="opt" data-e="'+ev.id+'"><b>'+esc(ev.n)+'</b><br><span class="mut">'+esc(ev.d)+'</span></button>').join('')+'<button class="btn ghost" id="x" style="width:100%">Batal</button>');
    on('#x',closeModal,m);on('[data-e]',e=>{closeModal();const s=TR.statements[i];
      if(s.contra&&s.contra===e.dataset.e){done[i]=1;setBg(bgD);setChars([{w:'me',pos:'left',ex:'angry'}]);
        cutin('INTERUPSI!','#fff',()=>say([{w:'me',pos:'left',ex:'smirk',t:s.win,bg:bgD},{w:TR.opp,ex:'shock',t:pick(['A-apa?! Itu…','Tidak mungkin…','Saya… perlu meninjau ulang.']),bg:bgO}],()=>{if(Object.keys(done).length>=need)verdict(true);else{i=(i+1)%TR.statements.length;cross();}}));}
      else{hearts--;shake();SFX.bad();say([{w:presider,ex:'angry',t:pick(['Bukti itu tidak relevan dengan dalil ini!','Kuasa hukum, jangan membuang waktu sidang.','Majelis tidak melihat kaitannya.']),bg:bgJ}],()=>{if(hearts<=0)verdict(false);else cross();});}},m);}
  function verdict(win){setBg(bgJ);setChars([{w:presider,ex:win?'neutral':'angry'}]);const q=win?'best':'wrong';const r=payout(t,q);if(win&&hearts>=heartsFor()){S.rep+=2;r.rep+=2;}
    const dk=addKM(TR.topic,win?1:-1);finishTask(t,q);
    $('#fx').innerHTML='<div style="font-size:54px;font-weight:800;color:#ffe27a;text-shadow:0 4px 0 #000">🔨 TOK! TOK! TOK!</div>';shake();SFX.gavel();setTimeout(()=>{$('#fx').innerHTML='';
      say([{w:presider,ex:'talk',t:win?TR.verdictWin:TR.verdictLose},{w:'me',pos:'left',ex:win?'smile':'sad',t:win?'Terima kasih, Yang Mulia.':'Kami menghormati putusan ini.',bg:bgD}],()=>{if(r.money)floater('+'+fmtRp(r.money));
        P('<div class="box"><h3>'+(win?'🏆 Menang!':'Kalah')+'</h3><div class="verdict v-'+q+'">'+(win?'DIKABULKAN':'DITOLAK')+'</div>'+rewardHTML(r,TR.topic,dk)+'<div class="legal">'+TR.legal.map(l=>'<span>§ '+esc(l)+'</span>').join('')+'</div><button class="btn gold" id="cl" style="width:100%;margin-top:10px">Kembali ke kantor</button></div>');on('#cl',()=>{sceneOffice('smile');office();});});},1200);}}

/* ===================== PENDIDIKAN (Persona-style) ===================== */
function classDay(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);const lect=pr.lect;
  if(S.study.exam){finalExam(cb);return;}
  const tv=progTrivia(pr.id)[S.study.i];if(!tv){S.study.exam=true;finalExam(cb);return;}
  sceneClass(pr.n);P('<div class="box mut">🎓 Kelas pagi sedang berlangsung. Ketuk layar cerita.</div>');
  say([{w:lect,ex:'talk',t:'Selamat pagi. Pertemuan '+(S.study.i+1)+' dari '+progTrivia(pr.id).length+' kelas '+pr.n+'.'},{w:lect,ex:'talk',t:tv.f},{w:lect,ex:'smirk',t:S.name+', coba jawab: '+tv.q}],()=>{
    const opts=shuffle(tv.o.map((x,k)=>({x,k})));P('<div class="box"><h3><span>🎓 '+esc(pr.n)+'</span>'+gBadge(pr.g)+'</h3><b>'+esc(tv.q)+'</b>'+opts.map((o,k)=>'<button class="opt" data-k="'+o.k+'"><b>'+'ABCD'[k]+'.</b>'+esc(o.x)+'</button>').join('')+'</div>');
    on('.opt',e=>{const ok=+e.dataset.k===tv.a;S.notes.push({p:pr.id,f:tv.f,ok});const st=Object.keys(pr.eff)[0];if(ok)S.stats[st]++;S.study.i++;if(S.study.i>=progTrivia(pr.id).length)S.study.exam=true;save();
      document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(+b.dataset.k===tv.a)b.classList.add('good');else if(b===e)b.classList.add('bad');});
      say([{w:lect,ex:ok?'smile':'sad',t:ok?'Tepat sekali! Catat baik-baik, ini akan keluar di ujian akhir. ('+st+' +1)':'Kurang tepat. Jawabannya: '+tv.o[tv.a]+'. Catat ya, ini akan keluar di ujian.'}],()=>{if(ok)SFX.ok();else SFX.bad();cb();});});});}
function finalExamV2(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);const qs=progTrivia(pr.id).map(t=>({q:t.q,o:t.o,a:t.a,f:t.f}));sceneClass('UJIAN AKHIR — '+pr.n);
  say([{w:pr.lect,ex:'neutral',t:'Hari ini ujian akhir '+pr.n+'. Soal diambil dari materi harian. Semoga catatanmu lengkap!'}],()=>{
    runQuiz({title:'Ujian akhir '+pr.n,qs,secPerQ:45},(score)=>{const pass=score>=60;
      if(pass){S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];S.study=null;log('Lulus '+pr.n);setChars([{w:'me',ex:'smile'}]);cutin('LULUS!','#ffe27a');}
      else{S.study.i=0;S.study.exam=false;S.study.retake=true;log('Gagal ujian '+pr.n);}
      save();modal('<h3>'+(pass?'🎓 Sertifikat diperoleh':'Belum lulus')+'</h3><p>Skor '+score+' (ambang 60).</p>'+(pass?'<p>'+gBadge(pr.g)+' <b>'+esc(pr.n)+'</b><br><span class="mut">'+Object.entries(pr.eff).map(x=>x[0]+' +'+x[1]).join(' · ')+' · '+esc(pr.perk)+'</span></p>':'<p class="mut">Kelas diulang dari pertemuan pertama tanpa biaya tambahan. Perhatikan materi harian.</p>')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();cb();});});});}
let QT=null;
function runQuiz(cfg,done){const st={i:0,ans:{},end:Date.now()+cfg.qs.length*cfg.secPerQ*1000};const order=cfg.qs.map(q=>({q,opts:shuffle(q.o.map((x,k)=>({x,k})))}));
  const r=()=>{const it=order[st.i];const left=Math.max(0,Math.round((st.end-Date.now())/1000));
    P('<div class="box"><h3><span>'+esc(cfg.title)+' · '+(st.i+1)+'/'+order.length+'</span><span id="tm" style="color:var(--red)">⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</span></h3>'+(it.q.sc?'<div class="mut">'+esc(it.q.sc)+'</div>':'')+(it.q.clue?'<div class="clue">'+esc(it.q.clue)+'</div>':'')+'<b>'+esc(it.q.q)+'</b>'+
      it.opts.map((o,k)=>'<button class="opt '+(st.ans[st.i]===o.k?'good':'')+((it.q.strike||[]).includes(o.k)?' elim':'')+'" data-k="'+o.k+'"><b>'+'ABCDE'[k]+'.</b>'+esc(o.x)+'</button>').join('')+calcHTML()+
      '<div class="row sp" style="margin-top:8px"><button class="btn sm ghost" id="pv" '+(st.i?'':'disabled')+'>◀</button><span class="mut">Terjawab '+Object.keys(st.ans).length+'/'+order.length+'</span>'+(st.i<order.length-1?'<button class="btn sm" id="nx">▶</button>':'<button class="btn sm green" id="sb">Kirim & selesai</button>')+'</div></div>');
    bindCalc($('#panel'));on('.opt',e=>{st.ans[st.i]=+e.dataset.k;if(st.i<order.length-1){st.i++;}r();});on('#pv',()=>{st.i--;r();});on('#nx',()=>{st.i++;r();});on('#sb',fin);};
  const fin=()=>{clearInterval(QT);QT=null;let ok=0;order.forEach((it,k)=>{if(st.ans[k]===it.q.a)ok++;});const score=Math.round(ok/order.length*100);(score>=60?SFX.lv:SFX.bad)();cfg.after&&cfg.after(order,st.ans);done(score,order,st.ans);};
  clearInterval(QT);QT=setInterval(()=>{const left=Math.max(0,Math.round((st.end-Date.now())/1000));const e=$('#tm');if(e)e.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0)fin();},500);r();}
function caseQ(c){return{q:c.question,sc:c.scenario,o:c.options.map(o=>o.text),a:c.options.findIndex(o=>o.id===c.correct),c};}
function takeExamV2(ex){if(S.money<ex.fee){toast('Biaya kurang');return;}S.money-=ex.fee;useSlot();let pool;
  if(ex.lvl)pool=activeCases().filter(c=>['A','B','C'].includes(c.ukpLevel)&&LVL_TOPICS[ex.lvl].includes(c.topic));else if(ex.id==='asosiasi')pool=activeCases().filter(c=>c.topic==='etika');else pool=activeCases().filter(c=>c.topic==='kup_pp'&&c.tier>=2);
  const qs=shuffle(pool.slice()).slice(0,ex.lvl?10:8).map(caseQ);sceneClass(ex.n);
  runQuiz({title:ex.n,qs,secPerQ:60},(score,order,ans)=>{const pass=score>=60;order.forEach((it,k)=>{const c=it.q.c;S.km[c.topic]=clamp(S.km[c.topic]+(ans[k]===it.q.a?2*learnMult(c.topic):-1),0,100);});
    if(pass){S.certs[ex.id]=true;if(ex.id==='asosiasi')S.stats.INT+=5;log('Lulus '+ex.n);cutin('LULUS!','#ffe27a');}else S.cool[ex.id]=S.day+DPM;save();
    modal('<h3>'+esc(ex.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div>'+(pass?'<p>'+gBadge(ex.g)+' sertifikat diperoleh.'+(ex.id==='ukpA'&&S.track==='emp'?' <b>Opsi membuka praktik sendiri kini terbuka</b> (menu Karier).':'')+'</p>':'<p class="mut">Daftar ulang sebagai peserta baru pada periode berikutnya (1 bulan game).</p>')+
      '<details><summary>Pembahasan</summary>'+order.map((it,k)=>'<div style="margin:6px 0;font-size:12.5px">'+(ans[k]===it.q.a?'✅':'❌')+' '+esc(it.q.q)+'<br>Kunci: <b>'+esc(it.q.o[it.q.a])+'</b><br><span class="mut">'+esc(it.q.c.explanation)+'</span></div>').join('')+'</details><button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});}
function useSlot(){if(S.phase==='malam'||S.phase==='libur')S.eve=Math.max(0,S.eve-1);}

/* ===================== MALAM: kegiatan & side income ===================== */
function eveningV2(){if(S.eve<=0)return;const gi=pGradeI();
  const base=[{id:'rest',ic:'🛌',n:'Istirahat total',d:'Besok +1 jam kerja'},{id:'gym',ic:'🏋️',n:'Olahraga',d:'STA +1 (peluang 60%) · Rp200 rb',cost:2e5},{id:'self',ic:'📖',n:'Belajar mandiri',d:'3 soal kasus · penguasaan topik naik'},{id:'net',ic:'🥂',n:'Networking',d:'NET +1, reputasi +1 · '+fmtRp(1e6*(1+gi)),cost:1e6*(1+gi)}];
  const sj=SIDE.map(s=>({id:'sj_'+s.id,ic:s.ic,n:s.n,d:(s.req(S)?'Fee ~'+fmtRp(s.base*GMULT[gi]*(s.id==='saksi'&&S.certs.s3?2:1))+' · '+s.d||'':'🔒 '+s.reqT),lock:!s.req(S)}));
  sceneLobby('neutral');P('<div class="box"><h3><span>'+(S.phase==='libur'?'🏖️ Akhir pekan':'🌙 Malam')+'</span><span class="mut">'+S.eve+' slot · '+statChip('STA','slot '+eveSlots())+'</span></h3>'+
    [...base,...sj].map(a=>'<button class="opt" data-a="'+a.id+'" '+(a.lock?'disabled style="opacity:.5"':'')+'><b>'+a.ic+'</b>'+esc(a.n)+'<br><span class="mut">'+esc(a.d)+'</span></button>').join('')+'<button class="btn ghost" id="bk" style="width:100%">Kembali</button></div>');
  on('#bk',lobby);on('[data-a]',e=>doEve(e.dataset.a));}
function doEve(id){const gi=pGradeI();
  if(id==='rest'){S.flags.restNext=true;useSlot();toast('🛌 Besok kamu lebih segar (+1 jam kerja)');return lobby();}
  if(id==='gym'){if(S.money<2e5)return toast('Uang kurang');S.money-=2e5;useSlot();if(Math.random()<.6){S.stats.STA++;toast('💪 STA +1');}else toast('Latihan ringan hari ini');return lobby();}
  if(id==='net'){const c=1e6*(1+gi);if(S.money<c)return toast('Uang kurang');S.money-=c;useSlot();S.stats.NET++;S.rep++;toast('🥂 NET +1, reputasi +1');return lobby();}
  if(id==='self'){useSlot();const tiers=GRADE_TIERS[GRADES[Math.min(pGradeI()+1,4)]].concat(GRADE_TIERS.C);const pool=activeCases().filter(c=>c.tier<=Math.max(...tiers));const gp=tplPool({maxG:Math.min(4,pGradeI()+1),noEtc:true});const qs=[...shuffle(pool.slice()).slice(0,1).map(caseQ),...[0,1,2,3].map(()=>{const t=pickTpl(gp,3);return t?genCase(t):null;}).filter(Boolean).map(genExamQ)].slice(0,5);sceneClass('Belajar mandiri');
    return runQuiz({title:'Belajar mandiri',qs,secPerQ:120},(sc,order,ans)=>{order.forEach((it,k)=>{const c=it.q.c;const ok=ans[k]===it.q.a;addKM(c.topic,ok?.8:-1);srsUpdate(c.id,ok?'best':'wrong');});addXP(10);save();modal('<h3>📖 Belajar mandiri</h3><p>Skor '+sc+'. Penguasaan topik diperbarui.</p><details><summary>Pembahasan</summary>'+order.map((it,k)=>'<div style="font-size:12.5px;margin:5px 0">'+(ans[k]===it.q.a?'✅':'❌')+' '+esc(it.q.q)+'<br><span class="mut">'+esc(it.q.c.explanation)+'</span></div>').join('')+'</details><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});}
  const sj=SIDE.find(s=>'sj_'+s.id===id);if(!sj||!sj.req(S))return;useSlot();let fee=Math.round(sj.base*GMULT[gi]*(sj.id==='saksi'&&S.certs.s3?2:1));
  const after=bonus=>{fee=Math.round(fee*(bonus?1.5:1));S.money+=fee;S.rep+=sj.rep;if(sj.net)S.stats.NET+=sj.net;
    if(sj.id==='artikel'){S.side.articles++;if(S.side.articles%10===0){S.side.books++;toast('📚 Bukumu terbit! Royalti bulanan bertambah');}}
    if(sj.id==='konten')S.side.followers+=Math.round(rnd(200,800)*(1+eff('KOM')/30)*(1+S.rep/200));
    log(sj.n+' +'+fmtRp(fee));save();modal('<h3>'+sj.ic+' '+esc(sj.n)+'</h3><p>Honor: <b>'+fmtRp(fee)+'</b>'+(bonus?' (bonus jawaban tepat ×1,5)':'')+' · Reputasi +'+sj.rep+'</p>'+(sj.id==='konten'?'<p class="mut">Pengikut: '+S.side.followers.toLocaleString('id-ID')+'</p>':'')+(sj.id==='artikel'?'<p class="mut">Artikel: '+S.side.articles+' · Buku: '+S.side.books+'</p>':'')+'<button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});};
  if(!sj.q){if(sj.id==='konten')sceneSeminar('KANAL PAJAK '+S.name.toUpperCase());return after(false);}
  if(sj.bg==='seminar')sceneSeminar('SEMINAR PERPAJAKAN');else if(sj.bg==='court')setBg(courtBG('judge'));else sceneClass(sj.n);setChars([{w:'me',ex:'talk'}]);
  const pool=activeCases().filter(c=>c.tier<=Math.min(7,(pGradeI()+1)*2));const gpl=tplPool({maxG:Math.min(4,pGradeI()+1),noEtc:true});const c=(gpl.length&&Math.random()<.7?genCase(pick(gpl)):null)||pick(pool);
  say([{w:'me',ex:'talk',t:sj.id==='saksi'?'Yang Mulia, izinkan saya menyampaikan keterangan ahli.':'Terima kasih atas undangannya. Mari kita mulai.'},{w:'narr',t:(sj.id==='saksi'?'Hakim anggota bertanya: ':'Seorang peserta bertanya: ')+c.question}],()=>{
    runQuiz({title:'Pertanyaan audiens',qs:[caseQ(c)],secPerQ:90},(sc)=>{addKM(c.topic,sc===100?.6:-1);after(sc===100);});});}

/* ===================== MENUS ===================== */
const MENUS={
 inv(){setBg(room({wall:'#1b2233',floor:'#2a2f3a',win:'pano',night:true,desk:'glass',deskX:75,props:['plant']}));setVeh(false);setChars([{w:'sasha',pos:'right',ex:'smile'}]);
  const pv=portfolio();const cfa=!!S.certs.cfa;
  const row=i=>{const p=S.prices[i.s],h=S.hist[i.s],ch=h.length>1?(p/h[h.length-2]-1)*100:0,qty=S.hold[i.s]||0;const mom=h.length>6?(p/h[h.length-6]-1):0;
    const mn=Math.min(...h),mx=Math.max(...h);const pts=h.map((v,k)=>(k/(h.length-1||1)*100).toFixed(1)+','+(30-(mx>mn?(v-mn)/(mx-mn)*26:13)).toFixed(1)).join(' ');
    return '<div class="item"><div class="row sp"><b>'+i.s+'</b><span>'+(i.k==='dep'||i.k==='bond'?(i.mu*100).toFixed(1)+'%/thn':fmtRp(p))+' <span style="color:'+(ch>=0?'var(--green)':'var(--red)')+'">'+(i.vol?(ch>=0?'▲':'▼')+Math.abs(ch).toFixed(2)+'%':'')+'</span></span></div><div class="mut">'+esc(i.n)+'</div>'+
     (i.vol?'<svg class="spark" viewBox="0 0 100 32" preserveAspectRatio="none"><polyline points="'+pts+'" fill="none" stroke="'+(ch>=0?'#4ade80':'#ff5a6e')+'" stroke-width="1.5"/></svg>':'')+
     (cfa&&i.vol?'<div class="mut">📊 Pandangan analis: '+(mom>.03?'Bullish':mom<-.03?'Bearish':'Netral')+'</div>':'')+
     '<div class="mut">Dimiliki: '+(qty?(i.k==='dep'||i.k==='bond'?fmtRp(qty):qty.toLocaleString('id-ID',{maximumFractionDigits:4})+' unit · '+fmtRp(qty*p)):'-')+'</div><div class="mut">🧾 '+esc(i.tax)+'</div>'+
     '<div class="row" style="margin-top:6px"><button class="btn sm green" data-b="'+i.s+'">Beli</button><button class="btn sm red" data-s="'+i.s+'" '+(qty?'':'disabled')+'>Jual</button></div></div>';};
  P('<div class="box"><h3><span>📈 Investasi</span><span class="mut">Portofolio '+fmtRp(pv)+'</span></h3><div class="mut">Kas: '+fmtRp(S.money)+(cfa?' · CFA: biaya transaksi −50%':'')+'</div>'+(S.news.length?'<div class="stmt">'+esc(S.news[0])+'</div>':'')+INSTR.map(row).join('')+'<button class="btn ghost" id="bk" style="width:100%">Kembali</button></div>');
  on('#bk',lobby);on('[data-b]',e=>trade(e.dataset.b,'buy'));on('[data-s]',e=>trade(e.dataset.s,'sell'));},
 edu(){sceneClass('Pendidikan & Sertifikasi');setChars([{w:'dosen_m',pos:'right',ex:'smile'}]);
  const prog=p=>{const done=S.certs[p.id],lock=p.req&&!p.req(S),busy=!!S.study;return '<div class="item"><div class="row sp"><b>'+esc(p.n)+'</b>'+gBadge(p.g)+'</div><div class="mut">'+fmtRp(p.cost)+' · '+progN(p.id)+' pertemuan pagi + ujian akhir · '+Object.entries(p.eff).map(x=>x[0]+'+'+x[1]).join(' ')+'<br>'+esc(p.perk)+(lock?'<br>🔒 Syarat: '+esc(p.reqT):'')+'</div>'+(done?'<div style="color:var(--green)">✔ Tersertifikasi</div>':'<button class="btn sm" data-p="'+p.id+'" '+(lock||busy||S.money<p.cost?'disabled':'')+'>Daftar</button>')+'</div>';};
  const exam=x=>{const done=S.certs[x.id];const el=x.lvl?avgKM(x.lvl)>=x.elig:(!x.req||x.req(S));const cd=(S.cool[x.id]||0)>S.day;const slot=(S.phase==='malam'||S.phase==='libur')&&S.eve>0;
    return '<div class="item"><div class="row sp"><b>'+esc(x.n)+'</b>'+gBadge(x.g)+'</div><div class="mut">'+(x.lvl?'Rata-rata penguasaan materi '+x.lvl+': '+Math.round(avgKM(x.lvl))+' / syarat '+x.elig+' · 10 soal kasus, lulus ≥60':'Syarat: '+esc(x.reqT))+' · '+fmtRp(x.fee)+(cd?' · daftar lagi '+(S.cool[x.id]-S.day)+' hari':'')+'</div>'+(done?'<div style="color:var(--green)">✔ Lulus</div>':'<button class="btn sm gold" data-x="'+x.id+'" '+(el&&!cd&&slot?'':'disabled')+'>Ikuti ujian'+(slot?'':' (malam/akhir pekan)')+'</button>')+'</div>';};
  P((S.study?'<div class="box"><h3>Sedang belajar</h3><b>'+esc(CERT_NAME[S.study.id])+'</b><div class="mut">Pertemuan '+S.study.i+'/'+studyN()+(S.study.exam?' · ujian akhir di sesi kelas malam':'')+'</div></div>':'')+
    '<div class="box"><h3>Uji kompetensi & lisensi</h3>'+EXAMS.map(exam).join('')+'</div><div class="box"><h3>Program pendidikan (kelas pagi ala Persona)</h3>'+PROGRAMS.map(prog).join('')+'</div>'+
    '<div class="box"><h3>📒 Buku catatan ('+S.notes.length+')</h3>'+(S.notes.slice(-12).reverse().map(n=>'<div class="mut" style="margin:4px 0">'+(n.ok?'✅':'📝')+' ['+esc(CERT_NAME[n.p]||n.p)+'] '+esc(n.f)+'</div>').join('')||'<span class="mut">Kosong</span>')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-p]',e=>{const p=PROGRAMS.find(x=>x.id===e.dataset.p);if(S.money<p.cost)return;S.money-=p.cost;S.study={id:p.id,i:0,exam:false,n:progN(p.id)};log('Daftar '+p.n);toast('🎓 Kelas '+p.n+' mulai besok pagi');save();MENUS.edu();});
  on('[data-x]',e=>takeExam(EXAMS.find(x=>x.id===e.dataset.x)));},
 car(){S.flags.soloSeen=1;sceneLobby('smile');const pg=pGrade();const nx=RANKS[S.rank+1];
  P('<div class="box"><h3><span>👔 '+esc(S.name)+'</span>'+gBadge(pg.g,pg.st)+'</h3><div class="mut">'+(S.track==='emp'?esc(RANKS[S.rank].n)+' · Nusantara Tax Advisory · gaji '+fmtRp(RANKS[S.rank].sal)+'/bln':'Owner & Managing Partner '+esc(S.brand)+' · '+esc(firmStage()))+'<br>Usia '+S.age+' · Lv '+S.level+' (XP '+S.xp+'/'+xpNeed(S.level)+') · Reputasi '+S.rep+' · Prestise '+prestige()+'</div>'+
   (S.track==='emp'?'<div style="margin-top:8px">KPI '+S.kpi+(nx?' / '+nx.kpi+' → <b>'+esc(nx.n)+'</b>':'')+'</div><div class="bar"><i style="width:'+(nx?Math.min(100,S.kpi/nx.kpi*100):100)+'%"></i></div>'+(nx&&nx.req?'<div class="mut">'+nx.req(S).map(x=>(x[0]?'✅ ':'⬜ ')+esc(x[1])).join('<br>')+'</div>':'')+'<div class="mut">Promosi otomatis saat evaluasi akhir bulan.</div>':'')+'</div>'+
   (S.track==='emp'?'<div class="box"><h3>🚀 Buka praktik sendiri</h3><div class="mut">Syarat: lulus UKP Tingkat A. Kamu berhenti menerima gaji, tim kantor tetap di kantor lama, dan mulai dari home office. Nama brand dipakai sampai firmamu mendunia.</div>'+(canGoSolo()?'<input class="txt" id="br" maxlength="20" placeholder="Nama brand, mis. ARYA TAX" style="margin-top:8px"><button class="btn gold" id="go" style="width:100%;margin-top:8px">Dirikan firma</button>':'<div style="margin-top:6px">🔒 Lulus UKP A dulu</div>')+'</div>':'')+
   '<div class="box"><h3><span>Stat soft-skill</span><span class="mut">'+(S.statPts?'Poin: '+S.statPts:'')+'</span></h3>'+[['ANL','Analisis','petunjuk konsultasi (1/12), firasat pendampingan & sidang (1/15)'],['TEL','Ketelitian','cek ulang kepatuhan (1+1/20); ≥40: kepatuhan 1,5 jam'],['KOM','Komunikasi','kesabaran pemeriksa (2+1/15), kredibilitas sidang (3+1/20)'],['KAR','Karisma','fee ×(1+KAR/200), peluang rekrut grade tinggi'],['INT','Integritas','menekan konsekuensi tertunda; syarat saksi ahli'],['NET','Jejaring','jumlah klien (owner), peluang rekrut'],['STA','Stamina','jam kerja (8+1/15), slot malam (≥30)']].map(x=>'<div class="statline"><span><b>'+x[0]+' '+eff(x[0])+'</b> '+x[1]+'<br><span class="mut">'+x[2]+'</span></span>'+(S.statPts?'<button class="btn sm green" data-st="'+x[0]+'">+1</button>':'')+'</div>').join('')+'</div>'+
   '<div class="box"><h3>Sertifikasi</h3>'+(Object.keys(S.certs).map(k=>gBadge(CERT_GRADE[k])+' '+esc(CERT_NAME[k])).join('<br>')||'<span class="mut">Belum ada</span>')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('[data-st]',e=>{S.stats[e.dataset.st]++;S.statPts--;save();MENUS.car();});on('#go',()=>{const b=($('#br').value||'').trim().toUpperCase();if(b.length<2)return toast('Isi nama brand');goSolo(b);});},
 hr(){sceneOffice('neutral');const own=S.track==='own';const cap=own?staffCap():RANKS[S.rank].team.length;const cost=2e6*(1+S.office);
  const card=s=>'<div class="item"><div class="row"><div style="width:48px;height:58px">'+portrait(s.look,'neutral')+'</div><div style="flex:1"><div class="row sp"><b>'+esc(s.name)+'</b>'+gBadge(s.grade,s.lv)+'</div><div class="mut">'+Object.entries(s.stats).map(x=>x[0]+' '+x[1]).join(' · ')+'</div><div class="mut">XP '+s.xp+'/'+(s.lv<5?100*s.lv:'MAX')+' · batas stat '+SCAP[s.grade]+(own?' · gaji '+fmtRp(s.salary):'')+'</div></div></div>'+
    '<div class="row wrap" style="margin-top:6px">'+(own?'<button class="btn sm" data-tr="'+s.id+'">Latih '+fmtRp(SSAL[s.grade]*0.4)+'</button>'+(s.lv>=5&&s.grade!=='SS'?'<button class="btn sm gold" data-pg="'+s.id+'">Naik grade '+fmtRp(SSAL[GRADES[gI(s.grade)+1]]*3)+'</button>':'')+'<button class="btn sm red" data-fi="'+s.id+'">Ganti (pesangon '+fmtRp(s.salary*Math.max(1,Math.floor((S.day-s.hired)/DPY)))+')</button>':'<button class="btn sm" data-tr="'+s.id+'" '+(S.mflags.train?'disabled':'')+'>Pelatihan kantor (gratis, 1×/bln)</button><button class="btn sm ghost" data-sw="'+s.id+'" '+(S.mflags.swap?'disabled':'')+'>Minta pengganti (1×/bln)</button>')+'</div></div>';
  P('<div class="box"><h3><span>👥 Tim & SDM</span><span class="mut">'+S.staff.length+'/'+cap+'</span></h3><div class="mut">'+(own?'Staf tumbuh sendiri lewat pengalaman (gratis, lambat), lebih cepat dengan pelatihan (berbayar), atau ganti lewat headhunter untuk mengejar grade tertinggi.':(S.rank<4?'Tim kantor diberikan mulai jabatan Supervisor.':'Tim ditetapkan kantor sesuai jabatanmu. Grade anggota naik seiring promosimu.'))+'</div></div>'+
   (own?'<div class="box"><h3><span>🎯 Headhunter</span><span class="mut">pity '+S.pity+'/30</span></h3><div class="mut">Peluang dasar: C 55% · B 28% · A 12% · S 4,5% · SS 0,5%. KAR, NET, dan prestise kantor menggeser peluang ke grade tinggi. Dijamin S+ tiap 30 tarikan.</div><div class="row" style="margin-top:8px"><button class="btn gold" id="h1">Cari 1 kandidat '+fmtRp(cost)+'</button><button class="btn" id="h10">Cari 10 '+fmtRp(cost*9)+'</button></div></div>':'')+
   S.staff.map(card).join('')+'<button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('#h1',()=>headhunt(1,cost));on('#h10',()=>headhunt(10,cost*9));
  on('[data-tr]',e=>{const s=S.staff.find(x=>x.id===+e.dataset.tr);if(own){const c=SSAL[s.grade]*0.4;if(S.money<c)return toast('Uang kurang');S.money-=c;}else S.mflags.train=1;const up=staffGain(s,60);toast('📚 '+s.name+' +60 XP'+(up?' · naik ke ★'+s.lv:''));save();MENUS.hr();});
  on('[data-pg]',e=>{const s=S.staff.find(x=>x.id===+e.dataset.pg);const ng=GRADES[gI(s.grade)+1];const c=SSAL[ng]*3;if(S.money<c)return toast('Uang kurang');S.money-=c;s.grade=ng;s.lv=1;s.xp=0;s.salary=SSAL[ng];for(const k in s.stats)s.stats[k]=Math.max(s.stats[k],SRANGE[ng][0]);cutin(ng+'!','#ffe27a');save();MENUS.hr();});
  on('[data-fi]',e=>{const s=S.staff.find(x=>x.id===+e.dataset.fi);const sev=s.salary*Math.max(1,Math.floor((S.day-s.hired)/DPY));S.money-=sev;S.staff=S.staff.filter(x=>x!==s);log('Memberhentikan '+s.name+' (pesangon '+fmtRp(sev)+')');save();MENUS.hr();});
  on('[data-sw]',e=>{const i=S.staff.findIndex(x=>x.id===+e.dataset.sw);S.staff[i]=genStaff(S.staff[i].grade,true);S.mflags.swap=1;save();MENUS.hr();});},
 asset(){sceneLobby('smile');let tab=S.flags.atab||'home';
  const L={home:HOMES.map((h,i)=>({n:h.n,p:h.p,own:S.home>=i,cur:S.home===i,d:(h.rent!=null?(h.p?'Pindah '+fmtRp(h.p)+' · ':'')+'sewa '+fmtRp(h.rent)+'/bln':'Beli '+fmtRp(h.p)+' · perawatan 0,5%/bln')+' · STA +'+h.sta*2+' · prestise '+h.pr,act:'h'+i,dis:S.money<h.p})),
   veh:VEH.map((v,i)=>({n:v.n,p:v.p,own:S.vehicle>=i,cur:S.vehicle===i,d:fmtRp(v.p)+' · prestise '+v.pr+(Object.keys(v.b).length?' · '+Object.entries(v.b).map(x=>x[0]+'+'+x[1]).join(' '):'')+' · perawatan 1%/bln',act:'v'+i,dis:S.money<v.p})),
   off:S.track==='own'?OWN_OFF.map((o,i)=>({n:o.n,p:o.move,own:S.office>=i,cur:S.office===i,d:'Pindah '+fmtRp(o.move)+' · '+fmtRp(o.rent)+'/bln · kapasitas '+o.cap+' staf · prestise '+o.pr,act:'o'+i,dis:S.money<o.move})):[]}[tab];
  P('<div class="box"><div class="row wrap" style="margin-bottom:8px"><span class="pill '+(tab==='home'?'on':'')+'" data-t="home">🏠 Hunian</span><span class="pill '+(tab==='veh'?'on':'')+'" data-t="veh">🚗 Kendaraan</span>'+(S.track==='own'?'<span class="pill '+(tab==='off'?'on':'')+'" data-t="off">🏢 Kantor</span>':'')+'</div>'+
   L.map(x=>'<div class="item"><div class="row sp"><b>'+esc(x.n)+'</b>'+(x.cur?'<span style="color:var(--green)">● dipakai</span>':x.own?'<span class="mut">terlampaui</span>':'<button class="btn sm" data-a="'+x.act+'" '+(x.dis?'disabled':'')+'>'+(tab==='off'?'Pindah':'Beli')+'</button>')+'</div><div class="mut">'+esc(x.d)+'</div></div>').join('')+'<button class="btn ghost" id="bk" style="width:100%">Kembali</button></div>');
  on('#bk',lobby);on('[data-t]',e=>{S.flags.atab=e.dataset.t;MENUS.asset();});
  on('[data-a]',e=>{const k=e.dataset.a[0],i=+e.dataset.a.slice(1);if(k==='h'){const h=HOMES[i];if(S.money<h.p)return;S.money-=h.p;S.home=i;S.flags.atab='home';log('Pindah ke '+h.n);}
    if(k==='v'){const v=VEH[i];if(S.money<v.p)return;S.money-=v.p;S.vehicle=i;log('Membeli '+v.n);}
    if(k==='o'){const o=OWN_OFF[i];if(i>=2&&!S.firm){toast('Bentuk firma bersama partner dulu (menu Karier) untuk pindah ke kantor sebesar ini');return;}if(S.money<o.move)return;S.money-=o.move;S.office=i;log('Pindah kantor: '+o.n);}
    save();hud();sceneLobby('smile');cutin(k==='h'?'RUMAH BARU!':k==='v'?'KENDARAAN BARU!':'KANTOR BARU!','#ffe27a',()=>MENUS.asset());});},
 kodeks(){sceneClass('Kodeks & Penguasaan');setChars([{w:'ratna',pos:'right',ex:'smile'}]);
  const bars=TOPIC_KEYS.map(k=>'<div style="margin:6px 0"><div class="row sp"><span>'+esc(TOPICS[k].n)+' <span class="mut">'+TOPICS[k].lvl+'</span></span><b>'+Math.round(S.km[k])+'</b></div><div class="bar"><i style="width:'+S.km[k]+'%;background:'+TOPICS[k].c+'"></i></div></div>').join('');
  P('<div class="box"><h3>Penguasaan topik</h3><div class="grid3 mut" style="margin-bottom:6px">'+['A','B','C'].map(L=>'<div>Prediksi UKP '+L+': <b style="color:'+(avgKM(L)>=60?'var(--green)':'var(--red)')+'">'+Math.round(avgKM(L))+'</b></div>').join('')+'</div>'+bars+'</div>'+
   '<div class="box"><h3>Kitab aturan</h3>'+CODEX.map(x=>'<details style="margin:4px 0"><summary>'+esc(x.title)+'</summary><div class="mut">'+esc(x.body)+'</div></details>').join('')+'</div>'+
   '<div class="box"><h3>Patch konten</h3><div class="mut">Pack terpasang: '+[CORE,CORE2,...S.packs].map(p=>esc(p.manifest.packId)+' v'+esc(p.manifest.version)).join(' · ')+'<br>Kasus aktif '+activeCases().length+' · trivia '+TRIVIA.length+' · item kepatuhan '+COMPL.length+' · arc '+ARCS.size+' · sidang '+TRIALS.size+'</div>'+
   '<label class="btn sm" style="display:inline-block;margin-top:6px">📂 Pilih file .json<input type="file" id="fp" accept=".json,application/json" hidden></label><textarea id="tp" style="width:100%;min-height:70px;margin-top:6px;background:#0a1433;color:var(--ink);border:1px solid #3a56b8;border-radius:8px" placeholder="atau tempel JSON pack"></textarea><button class="btn sm green" id="imp">Validasi & impor</button><div id="im" class="mut" style="margin-top:6px"></div></div>'+
   '<div class="box"><h3>Pengaturan</h3><div class="row wrap"><button class="btn sm ghost" id="snd">Suara: '+(S.settings.sound?'ON':'OFF')+'</button><button class="btn sm ghost" id="cp">Salin save</button><button class="btn sm ghost" id="dls">Unduh save</button><button class="btn sm ghost" id="rsv">Pulihkan save dari kotak teks</button><button class="btn sm red" id="rs">Mulai ulang</button></div>'+
   '<label class="mut" style="display:block;margin-top:8px"><input type="checkbox" id="dv" '+(S.settings.dev?'checked':'')+'> Mode uji (kasus draft ikut muncul + tombol uji)</label>'+(S.settings.dev?'<div class="row wrap" style="margin-top:6px"><button class="btn sm" data-d="m">+Rp10 M</button><button class="btn sm" data-d="k">+500 KPI</button><button class="btn sm" data-d="r">+100 ★</button><button class="btn sm" data-d="km">+20 topik</button><button class="btn sm" data-d="c">UKP A/B/C + kuasa</button><button class="btn sm" data-d="ss">ADIT+LL.M+S2</button><button class="btn sm" data-d="sat">Lompat ke akhir bulan</button></div>':'')+'</div><button class="btn ghost" id="bk" style="width:100%">Kembali</button>');
  on('#bk',lobby);on('#snd',()=>{S.settings.sound=!S.settings.sound;MENUS.kodeks();});on('#rs',()=>{if(confirmReset())0;});
  on('#dls',downloadSave);on('#rsv',()=>{const t=$('#tp').value;if(!t.trim())return toast('Tempel teks save ke kotak teks dulu');modal('<h3>Pulihkan save?</h3><p class="mut">Progres sekarang diganti dengan save dari kotak teks.</p><div class="row"><button class="btn gold" id="ry">Pulihkan</button><button class="btn ghost" id="rn">Batal</button></div>');on('#ry',()=>{closeModal();restoreSave(t);});on('#rn',closeModal);});
  on('#cp',()=>{try{navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast('Save disalin'),()=>{$('#tp').value=JSON.stringify(S);toast('Save ditaruh di kotak teks');});}catch(e){$('#tp').value=JSON.stringify(S);}});
  const fp=$('#fp');fp.onchange=()=>{const f=fp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{$('#tp').value=rd.result;importPack(rd.result);};rd.readAsText(f);};on('#imp',()=>importPack($('#tp').value));
  $('#dv').onchange=e=>{S.settings.dev=e.target.checked;MENUS.kodeks();};
  on('[data-d]',e=>{const d=e.dataset.d;if(d==='m')S.money+=1e10;if(d==='k')S.kpi+=500;if(d==='r')S.rep+=100;if(d==='km')TOPIC_KEYS.forEach(k=>S.km[k]=Math.min(100,S.km[k]+20));if(d==='c'){['ukpA','ukpB','ukpC','kuasa','asosiasi','brevetAB'].forEach(k=>S.certs[k]=true);}if(d==='ss'){['adit','llm','s2','brevetC'].forEach(k=>S.certs[k]=true);}
    if(d==='sat'){S.day=Math.floor(S.day/DPM)*DPM+DPM-1;S.phase='malam';S.eve=0;}save();hud();toast('Mode uji: diterapkan');MENUS.kodeks();});}};
function confirmReset(){const m=modal('<h3>Mulai ulang?</h3><p class="mut">Semua progres dan pack yang diimpor akan dihapus.</p><div class="row"><button class="btn red" id="y">Hapus</button><button class="btn ghost" id="n">Batal</button></div>');on('#n',closeModal,m);on('#y',()=>{try{localStorage.removeItem(SAVE_KEY);}catch(e){}closeModal();title();},m);}
function canGoSolo(){return S.track==='emp'&&!!S.certs.ukpA;}
function goSolo(brand){S.track='own';S.brand=brand;S.office=0;S.staff=[];spJoinAll();S.tasks=[];S.flags.soloDay=S.day;log('Mendirikan '+brand);save();hud();setBg(ownRoom(0));setChars([{w:'me',ex:'smile'}]);
  say([{w:'me',ex:'talk',t:'Mulai hari ini aku berdiri sendiri. '+brand+'... nama ini akan dikenal dunia.'},{w:'ratna',ex:'smile',t:'Aku bangga padamu, '+S.name+'. Ingat: integritas lebih mahal dari fee apa pun.'},{w:'narr',t:'Kamu kini Owner '+brand+'. Klien datang dari reputasi dan jejaring. Rekrut staf lewat headhunter dan pindah kantor saat firmamu tumbuh.',fx:()=>cutin(brand.length>9?'BERDIRI!':brand+'!','#ffe27a')}],()=>lobby());}
function trade(sym,side){const i=INSTR.find(x=>x.s===sym);const p=S.prices[sym];const cfa=S.certs.cfa?0.5:1;
  const m=modal('<h3>'+(side==='buy'?'Beli ':'Jual ')+esc(i.n)+'</h3><div class="mut">Harga '+(i.k==='dep'||i.k==='bond'?'nominal':fmtRp(p))+' · '+esc(i.tax)+'</div><div class="grid2" style="margin-top:8px">'+[10,25,50,100].map(x=>'<button class="btn sm" data-x="'+x+'">'+x+'% '+(side==='buy'?'kas':'kepemilikan')+'</button>').join('')+'</div><button class="btn ghost" id="x" style="width:100%;margin-top:8px">Batal</button>');
  on('#x',closeModal,m);on('[data-x]',e=>{const f=+e.dataset.x/100;
    if(side==='buy'){const amt=S.money*f;if(amt<1e4)return toast('Kas terlalu kecil');const fee=(i.k==='stock'?0.0015:i.k==='crypto'?0.001:0)*cfa;const unitP=i.k==='gold'?p*1.03:p;const qty=amt*(1-fee)/unitP;S.money-=amt;S.hold[sym]=(S.hold[sym]||0)+qty;S.cost[sym]=(S.cost[sym]||0)+amt;log('Beli '+sym+' '+fmtRp(amt));toast('✅ Beli '+sym+' '+fmtRp(amt));}
    else{const qty=(S.hold[sym]||0)*f;const gross=qty*p;let tax=0,fee=0;if(i.k==='stock'){tax=gross*0.001;fee=gross*0.0015*cfa;}if(i.k==='crypto'){tax=gross*0.0021;fee=gross*0.001*cfa;}
      const net=gross-tax-fee;S.money+=net;S.cost[sym]=(S.cost[sym]||0)*(1-f);S.hold[sym]-=qty;if(S.hold[sym]<1e-9)S.hold[sym]=0;log('Jual '+sym+' '+fmtRp(net));toast('💰 Jual '+sym+': bruto '+fmtRp(gross)+(tax?' · pajak final '+fmtRp(tax):'')+' · diterima '+fmtRp(net));}
    closeModal();save();hud();MENUS.inv();},m);}
function headhunt(n,cost){if(S.track!=='own')return;if(S.money<cost)return toast('Uang kurang');S.money-=cost;const cands=[];for(let k=0;k<n;k++){const g=rollGrade();cands.push(genStaff(g,false));}S.nid+=0;save();hud();
  setChars([{w:'kevin',pos:'right',ex:'smile'}]);const cap=staffCap();
  const m=modal('<h3>🎯 Kandidat dari Kevin</h3><div class="mut">Ketuk kartu untuk membuka. Kapasitas kantor: '+S.staff.length+'/'+cap+'</div><div class="grid3 card3" style="margin-top:8px">'+cands.map((c,k)=>'<div class="gcard rar-'+c.grade+'" data-k="'+k+'"><div class="back">?</div><div class="front">'+portrait(c.look,'smile')+'<div>'+gBadge(c.grade,1)+'</div><div style="font-size:11px">'+esc(c.name)+'</div></div></div>').join('')+'</div><div id="cd" style="margin-top:8px"></div><button class="btn ghost" id="x" style="width:100%;margin-top:8px">Selesai</button>');
  on('#x',()=>{closeModal();MENUS.hr();},m);
  m.querySelectorAll('.gcard').forEach(el=>el.onclick=()=>{const c=cands[+el.dataset.k];if(!el.classList.contains('flip')){el.classList.add('flip');if(gI(c.grade)>=3){SFX.lv();cutin(c.grade+'!',c.grade==='SS'?'#ffd6f5':'#ffe27a');}else SFX.coin();}
    m.querySelector('#cd').innerHTML='<div class="item"><div class="row sp"><b>'+esc(c.name)+'</b>'+gBadge(c.grade,1)+'</div><div class="mut">'+Object.entries(c.stats).map(x=>x[0]+' '+x[1]).join(' · ')+' · gaji '+fmtRp(c.salary)+'/bln</div>'+(c.hiredNow?'<div style="color:var(--green)">✔ Bergabung</div>':'<button class="btn sm green" id="hire" '+(S.staff.length>=cap||S.money<c.salary?'disabled':'')+'>Rekrut (bayar 1 bulan gaji)</button>'+(S.staff.length>=cap?' <span class="mut">kantor penuh</span>':''))+'</div>';
    const hb=m.querySelector('#hire');if(hb)hb.onclick=()=>{S.money-=c.salary;c.hired=S.day;S.staff.push(c);c.hiredNow=1;log('Merekrut '+c.name+' ('+c.grade+')');save();hud();toast('👋 '+c.name+' bergabung!');el.click();};});}
function importPack(text){const out=$('#im');let p;try{p=JSON.parse(text);}catch(e){out.innerHTML='<span style="color:var(--red)">JSON tidak valid: '+esc(e.message)+'</span>';return;}
  const E=[];if(!p.manifest||!/^[a-z0-9][a-z0-9_-]{1,40}$/.test(p.manifest.packId||''))E.push('manifest.packId tidak valid');if(p.manifest&&['core','core2','core3','core31','core32','core33','core34','core35','core40','core50'].includes(p.manifest.packId))E.push('packId bawaan tidak boleh dipakai');
  if(p.manifest&&!/^\d+\.\d+\.\d+$/.test(p.manifest.version||''))E.push('manifest.version harus semver');
  (p.cases||[]).forEach((c,i)=>{if(!c.id||!c.options||!c.options.some(o=>o.id===c.correct))E.push('cases['+i+'] tidak lengkap / correct tidak cocok');if(c.topic&&!TOPICS[c.topic])E.push('cases['+i+'] topic tidak dikenal');});
  (p.trivia||[]).forEach((t,i)=>{if(!PROGRAMS.find(x=>x.id===t.program)||!Array.isArray(t.o)||t.a==null||!t.o[t.a])E.push('trivia['+i+'] tidak valid');});
  (p.compliance||[]).forEach((t,i)=>{if(!TPL[t.template]||!TPL[t.template].cats.some(c=>c.id===t.c))E.push('compliance['+i+'] template/kategori tidak valid');});
  const npcOk=k=>!!NPC[k]||(p.npcs||[]).some(n=>n.id===k);
  (p.npcs||[]).forEach((n,i)=>{if(!n.id||!/^[a-z][a-z0-9_]{1,30}$/.test(n.id)||!n.n||!n.look||!['m','f'].includes(n.look.g))E.push('npcs['+i+'] tidak valid (id, n, look.g wajib)');});
  (p.trials||[]).forEach((t,i)=>{if(!t.id||!Array.isArray(t.statements)||!t.statements.length)E.push('trials['+i+'] tidak lengkap');if(t.opp&&!npcOk(t.opp))E.push('trials['+i+'] opp "'+t.opp+'" tidak dikenal');});
  (p.arcs||[]).forEach((a,i)=>{if(!a.id||!Array.isArray(a.stages)||!a.stages.length)E.push('arcs['+i+'] tidak lengkap');(a.stages||[]).forEach(st=>{if(st.officer&&!npcOk(st.officer))E.push('arcs['+i+'] officer "'+st.officer+'" tidak dikenal');(st.findings||[]).forEach(fd=>{if(fd.evidence&&!(a.evidence||[]).some(e=>e.id===fd.evidence))E.push('arcs['+i+'] temuan '+fd.id+' merujuk bukti yang tidak ada');});});});
  (p.trials||[]).forEach((t,i)=>{(t.statements||[]).forEach(s=>{if(s.contra&&!(t.evidence||[]).some(e=>e.id===s.contra))E.push('trials['+i+'] contra tanpa bukti');});});
  v3ValidatePack(p,E);v31ValidatePack(p,E);
  if(E.length){out.innerHTML='<b style="color:var(--red)">Ditolak:</b><br>'+E.slice(0,12).map(esc).join('<br>');return;}
  S.packs=S.packs.filter(x=>x.manifest.packId!==p.manifest.packId);S.packs.push(p);buildRegistry();save();out.innerHTML='<b style="color:var(--green)">Terpasang '+esc(p.manifest.packId)+' v'+esc(p.manifest.version)+'</b>';SFX.lv();}

