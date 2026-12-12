/* ===================== TaxPro Story v3.4 — SENI: sprite chibi, equipment terlihat, tampilan khusus ===================== */
/* 1) Equipment pemain kini terlihat di potret & sprite.  2) Karakter Penting & Bintang Firma punya desain khas (aura, aksesori, properti).
   3) Sprite chibi seluruh badan untuk battle, lemari, dan daftar relasi. */
const EQV={kac_baca:{gl:'#4b4b4b'},kac_antibiru:{gl:'#3b82f6',tint:'rgba(120,170,255,.25)'},kac_titan:{gl:'#a8b0bb'},kac_fokus:{gl:'#a855f7',tint:'rgba(200,150,255,.22)'},kac_hakim_agung:{gl:'#d4a017',tint:'rgba(255,220,120,.2)'},
 dasi_polos:{tie:'#34507a'},dasi_sutra:{tie:'#8e2b4f'},dasi_desainer:{tie:'#c0392b',stripe:'#f1c40f'},dasi_hakim:{tie:'#4a235a',stripe:'#d4ac0d'},
 jas_rak:{suit:'#4b5563'},jas_jahit:{suit:'#243b6b'},jas_wol:{suit:'#1c2b45',lpin:'#9fb3d1'},jas_gala:{suit:'#151515',lapel:'#3a3a3a'},jas_bigfour:{suit:'#0b1d33',btn:'#d4af37',lpin:'#d4af37'},
 kemeja_putih:{shirt:'#ffffff'},kemeja_oxford:{shirt:'#d6e6ff'},
 jam_digital:{watch:'#222'},jam_smart:{watch:'#0ea5e9'},jam_otomatis:{watch:'#c0c0c0'},jam_kalk:{watch:'#10b981'},jam_partner:{watch:'#d4af37'},
 cincin_perak:{ring:'#cfd8dc'},cincin_emas:{ring:'#f1c40f'},cincin_merger:{ring:'#2dd4bf'},
 pena_biru:{pen:'#1d4ed8'},pena_gel:{pen:'#111111'},pena_celup:{pen:'#1f1f1f',cap:'#d4af37'},pena_klinik:{pen:'#16a34a'},pena_ttd:{pen:'#7c3aed',cap:'#d4af37'},pena_diplomat:{pen:'#0b3d91',cap:'#ffd700'},
 hp_bekas:{phone:'#6b7280'},hp_mid:{phone:'#1f2937'},hp_flagship:{phone:'#111827',pglow:'#60a5fa'},hp_emas:{phone:'#d4af37'},
 laptop_bekas:{lap:'#6b7280'},laptop_ultra:{lap:'#cbd5e1'},laptop_pro:{lap:'#9ca3af'},laptop_audit:{lap:'#334155'},laptop_coretax:{lap:'#0f172a',lglow:'#22d3ee'},
 tas_ransel:{bag:'#556b2f',ransel:1},tas_kerja:{bag:'#3f3f46'},tas_briefcase:{bag:'#7c4a1e'},tas_notaris:{bag:'#3b0d0c',trim:'#d4af37'},
 sepatu_sintetis:{shoe:'#1f2937'},sepatu_kulit:{shoe:'#3f2a1d'},sepatu_oxford:{shoe:'#5a2e0e'},sepatu_lari:{shoe:'#e11d48'},
 parfum_isi:{spark:'#f9a8d4',sn:2},parfum_edt:{spark:'#f0abfc',sn:3},parfum_niche:{spark:'#c4b5fd',sn:4},
 pusaka_tubruk:{relic:'coffee'},kitab_nusantara:{relic:'book'},lencana_dirjen:{relic:'medal'}};
const RAR_ORDER=['common','uncommon','rare','epic','unique','legendary','mythic'];
/* tampilan khas: aura, busana, aksesori, properti */
const SIG={
 raka:{aura:'#4f9dff',vest:'#8a6d3b',pocketsq:'#f2c14e',prop:'calc',title:'Raja Payroll'},
 nadia:{aura:'#ff6b9a',scarf:'#e74c3c',brooch:'#f2c14e',prop:'tablet',title:'Mantan AR Legendaris'},
 bima:{aura:'#ff9f43',coat:'#232323',prop:'law',title:'Singa Pengadilan Pajak'},
 clara:{aura:'#2dd4bf',turtle:'#0f766e',earring:'#e5e7eb',prop:'chart',title:'Ratu Benchmark'},
 ayu:{aura:'#4f9dff',scarf:'#2563eb',brooch:'#93c5fd',prop:'globe',title:'Diplomat P3B'},
 yusuf:{aura:'#a3e635',vest:'#3b3b5c',pocketsq:'#e5e7eb',prop:'ledger',title:'Auditor Bermata Elang'},
 dewi:{aura:'#84cc16',hat:'safari',hatc:'#c8b27a',vest:'#6b8e23',prop:'map',title:'Penjelajah P5L'},
 hendra:{aura:'#f59e0b',coat:'#5b4128',hat:'fedora',hatc:'#3f2e1f',prop:'magnifier',title:'Veteran Pemeriksa'},
 sp_darto:{aura:'#94a3b8',suit:'#2f3e5c',hat:'cap',hatc:'#1f2a44',prop:'flashlight',title:'Penjaga Gerbang'},
 sp_sri:{aura:'#fb923c',apron:'#f97316',prop:'ladle',title:'Dapur Ajaib'},
 sp_ujang:{aura:'#38bdf8',suit:'#0e7490',prop:'tray',title:'Kurir Kopi'},
 sp_wati:{aura:'#4ade80',apron:'#22c55e',prop:'broom',title:'Penjaga Kebersihan'},
 sp_slamet:{aura:'#a8a29e',hat:'cap',hatc:'#111111',prop:'keys',title:'Sopir Kilat'},
 sp_lina:{aura:'#f472b6',headset:'#e5e7eb',scarf:'#be185d',title:'Suara Pertama'},
 sp_dina:{aura:'#fda4af',vest:'#fb7185',prop:'clipboard',title:'Arsip Hidup'},
 sp_sinta:{aura:'#f43f5e',scarf:'#f43f5e',earring:'#fde047',prop:'mic',title:'Pemikat Klien'},
 sp_bayu:{aura:'#22d3ee',turtle:'#334155',hood:'#334155',headset:'#94a3b8',prop:'laptop',title:'Arsitek Sistem'},
 sp_rina:{aura:'#a78bfa',coat:'#111827',brooch:'#d4af37',prop:'law',title:'Penjaga Kontrak'},
 sp_hana:{aura:'#c084fc',scarf:'#a78bfa',prop:'clipboard',title:'Pencari Bakat'},
 sp_oki:{aura:'#60a5fa',vest:'#1e3a8a',prop:'calc',title:'Penjaga Arus Kas'},
 sp_jo:{aura:'#fbbf24',headband:'#ef4444',prop:'coffee',title:'Si Semangat'},
 sp_maya:{aura:'#fb923c',coat:'#7c2d12',prop:'ledger',title:'Senior Teliti'},
 sp_teguh:{aura:'#fbbf24',vest:'#374151',pocketsq:'#fbbf24',prop:'tablet',title:'Manajer Tenang'},
 sp_laras:{aura:'#c084fc',coat:'#4c1d95',brooch:'#d4af37',earring:'#f5f5f4',prop:'book',title:'Direktur Visioner',star:1},
 sp_kenzo:{aura:'#2dd4bf',coat:'#0f766e',scarf:'#99f6e4',prop:'chart',title:'Arsitek Harga Transfer',star:1},
 sp_puspa:{aura:'#fbbf24',coat:'#1e1b4b',stole:'#fbbf24',earring:'#fde68a',prop:'globe',title:'Maestro Pajak Internasional',star:2}};
function applySig(){const y=ICS.get('yusuf');if(y&&/CA, CPA/.test(y.n)){y.n=y.n.replace('CA, CPA','Ak., CPA');if(NPC.yusuf)NPC.yusuf.n=y.n;}for(const ic of ICS.values())if(SIG[ic.id]&&ic.look)ic.look.sig=SIG[ic.id];for(const sp of SPECIALS.values())if(SIG['sp_'+sp.id]&&sp.look)sp.look.sig=SIG['sp_'+sp.id];}
/* equipment pemain -> properti visual */
function eqVisual(){const out={};let best=-1;if(!S||!S.eq)return out;
  for(const slot in S.eq){const it=S.inv.find(x=>x.u===S.eq[slot]);if(!it)continue;const d=itemDef(it.id);if(!d)continue;const v=EQV[d.id]||{};const rc=RAR_C[d.r]||'#bbb';const ri=RAR_ORDER.indexOf(d.r);if(ri>best)best=ri;
    if(slot==='kacamata'){out.gl=v.gl||rc;out.tint=v.tint;}else if(slot==='dasi'){out.tie=v.tie||rc;out.stripe=v.stripe;}else if(slot==='jas'){out.suit=v.suit||shade(rc,-0.55);out.lapel=v.lapel;out.btn=v.btn;out.lpin=v.lpin;}
    else if(slot==='kemeja')out.shirt=v.shirt||shade(rc,0.75);else if(slot==='jam')out.watch=v.watch||rc;else if(slot==='cincin')out.ring=v.ring||rc;else if(slot==='pena'){out.pen=v.pen||rc;out.pcap=v.cap;}
    else if(slot==='ponsel'){out.phone=v.phone||'#222';out.pglow=v.pglow;}else if(slot==='laptop'){out.lap=v.lap||'#9ca3af';out.lglow=v.lglow;}else if(slot==='tas'){out.bag=v.bag||shade(rc,-0.4);out.ransel=v.ransel;out.trim=v.trim;}
    else if(slot==='sepatu')out.shoe=v.shoe||shade(rc,-0.5);else if(slot==='parfum'){out.spark=v.spark||rc;out.sn=v.sn||3;}else if(slot==='pusaka'){out.relic=v.relic||'orb';out.relicC=rc;}}
  if(best>=4)out.rc=RAR_C[RAR_ORDER[best]];return out;}
const _lookOf34=lookOf;
lookOf=function(w){const l=_lookOf34(w);if(w!=='me'||!l||!S)return l;const e=eqVisual();const o=Object.assign({},l,{eqv:e});if(e.suit)o.suit=e.suit;if(e.tie)o.tie=e.tie;if(e.shirt)o.shirt=e.shirt;if(e.gl)o.glasses=true;return o;};
/* lapisan tambahan potret (200x240) */
let _sg=0;
function sigBack(p){const g=p.sig||{},e=p.eqv||{};const c=g.aura||e.rc;if(!c)return'';const id='ag'+(++_sg);
  let s='<defs><radialGradient id="'+id+'" cx="50%" cy="52%" r="50%"><stop offset="0" stop-color="'+c+'" stop-opacity=".55"/><stop offset=".55" stop-color="'+c+'" stop-opacity=".16"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="120" r="118" fill="url(#'+id+')"/>';
  s+='<g opacity=".13" fill="'+c+'">'+[0,30,60,90,120,150].map(a=>'<rect x="97" y="-10" width="6" height="260" transform="rotate('+a+' 100 120)"/>').join('')+'</g>';
  if(g.star)s+='<g fill="#fff8c4" class="cb-spark">'+starPath(30,40,5)+starPath(170,60,4)+(g.star>1?starPath(160,180,5)+starPath(36,170,3.5):'')+'</g>';return s;}
function starPath(x,y,r){return '<path d="M'+x+' '+(y-r)+' L'+(x+r*0.28)+' '+(y-r*0.28)+' L'+(x+r)+' '+y+' L'+(x+r*0.28)+' '+(y+r*0.28)+' L'+x+' '+(y+r)+' L'+(x-r*0.28)+' '+(y+r*0.28)+' L'+(x-r)+' '+y+' L'+(x-r*0.28)+' '+(y-r*0.28)+'Z"/>';}
function sigFront(p){const g=p.sig||{},e=p.eqv||{};const sw='stroke="'+INK+'" stroke-width="2" stroke-linejoin="round"';let s='';const hij=p.hair==='hijab';
  if(g.turtle)s+='<path d="M84 160 C90 170 110 170 116 160 L121 198 C108 206 92 206 79 198Z" fill="'+g.turtle+'" '+sw+'/><path d="M86 174 Q100 180 114 174 M84 186 Q100 193 116 186" stroke="'+shade(g.turtle,-0.3)+'" stroke-width="2" fill="none"/>';
  if(g.vest)s+='<path d="M91 198 L100 226 L109 198 L113 240 L87 240Z" fill="'+g.vest+'" '+sw+'/><circle cx="100" cy="233" r="2.2" fill="#f2c14e"/>';
  if(g.apron)s+='<path d="M80 204 L120 204 L124 240 L76 240Z" fill="'+g.apron+'" '+sw+'/><path d="M86 204 L93 188 M114 204 L107 188" stroke="'+shade(g.apron,-0.35)+'" stroke-width="3"/><rect x="92" y="216" width="16" height="9" rx="2" fill="'+shade(g.apron,0.25)+'" '+sw+'/>';
  if(g.coat)s+='<path d="M70 200 L58 176 L86 188Z" fill="'+g.coat+'" '+sw+'/><path d="M130 200 L142 176 L114 188Z" fill="'+g.coat+'" '+sw+'/>';
  if(g.scarf)s+='<path d="M76 186 C88 198 112 198 124 186 L128 198 C112 212 88 212 72 198Z" fill="'+g.scarf+'" '+sw+'/><path d="M106 202 L116 236 L102 230Z" fill="'+shade(g.scarf,-0.15)+'" '+sw+'/>';
  if(g.stole)s+='<path d="M72 198 L84 240 L94 240 L86 194Z M128 198 L116 240 L106 240 L114 194Z" fill="'+g.stole+'" '+sw+'/>';
  if(g.pocketsq)s+='<path d="M118 211 L131 208 L130 216 L119 218Z" fill="'+g.pocketsq+'" '+sw+'/>';
  if(g.brooch)s+='<circle cx="76" cy="214" r="5" fill="'+g.brooch+'" '+sw+'/><circle cx="74.6" cy="212.4" r="1.6" fill="#fff"/>';
  if(g.earring&&!hij)s+='<circle cx="54" cy="130" r="3.3" fill="'+g.earring+'" stroke="'+INK+'" stroke-width="1.2"/><circle cx="146" cy="130" r="3.3" fill="'+g.earring+'" stroke="'+INK+'" stroke-width="1.2"/>';
  if(g.headband)s+='<path d="M58 76 Q100 56 142 76 L142 84 Q100 64 58 84Z" fill="'+g.headband+'" '+sw+'/>';
  if(g.headset)s+='<path d="M54 100 C54 36 146 36 146 100" fill="none" stroke="'+INK+'" stroke-width="6"/><path d="M54 100 C54 36 146 36 146 100" fill="none" stroke="'+g.headset+'" stroke-width="3.4"/><rect x="45" y="92" width="12" height="26" rx="5" fill="'+g.headset+'" '+sw+'/><rect x="143" y="92" width="12" height="26" rx="5" fill="'+g.headset+'" '+sw+'/><path d="M150 116 Q150 140 120 146" fill="none" stroke="'+INK+'" stroke-width="2.4"/><circle cx="119" cy="146" r="3.5" fill="#333"/>';
  if(g.hat)s+=hatP(g.hat,g.hatc||'#333',sw);
  /* equipment pemain */
  if(e.gl)s+='<g fill="'+(e.tint||'rgba(200,230,255,.12)')+'" stroke="'+e.gl+'" stroke-width="2.6"><rect x="61" y="96" width="40" height="29" rx="8"/><rect x="99" y="96" width="40" height="29" rx="8"/></g>';
  if(e.stripe)s+='<path d="M98 210 L104 206 M97 218 L105 213 M96 226 L106 220" stroke="'+e.stripe+'" stroke-width="2"/>';
  if(e.btn)s+='<circle cx="95" cy="236" r="2.6" fill="'+e.btn+'" stroke="'+INK+'" stroke-width="1"/><circle cx="105" cy="236" r="2.6" fill="'+e.btn+'" stroke="'+INK+'" stroke-width="1"/>';
  if(e.lpin)s+='<circle cx="124" cy="206" r="3" fill="'+e.lpin+'" stroke="'+INK+'" stroke-width="1"/>';
  if(e.pen)s+='<rect x="70" y="203" width="4" height="20" rx="1.6" fill="'+e.pen+'" stroke="'+INK+'" stroke-width="1"/><rect x="69.4" y="201" width="5.2" height="7" rx="1.6" fill="'+(e.pcap||shade(e.pen,0.35))+'" stroke="'+INK+'" stroke-width="1"/>';
  if(e.relic)s+=relicP(e.relic,e.relicC,80,214,1);
  if(e.spark)s+='<g fill="'+e.spark+'" class="cb-spark">'+[[44,176,5],[158,168,4.5],[150,212,4],[40,214,3.5]].slice(0,e.sn||3).map(a=>starPath(a[0],a[1],a[2])).join('')+'</g>';
  return s;}
function hatP(k,c,sw){if(k==='fedora')return '<ellipse cx="100" cy="46" rx="64" ry="10" fill="'+c+'" '+sw+'/><path d="M64 46 C62 12 138 12 136 46Z" fill="'+c+'" '+sw+'/><rect x="64" y="34" width="72" height="7" fill="'+shade(c,-0.45)+'"/>';
  if(k==='safari')return '<ellipse cx="100" cy="52" rx="70" ry="11" fill="'+c+'" '+sw+'/><path d="M60 52 C58 14 142 14 140 52Z" fill="'+c+'" '+sw+'/><rect x="60" y="42" width="80" height="6" fill="'+shade(c,-0.35)+'"/>';
  if(k==='cap')return '<path d="M62 52 C60 22 140 22 138 52Z" fill="'+c+'" '+sw+'/><path d="M64 52 Q100 70 136 52 L134 60 Q100 78 66 60Z" fill="#111" '+sw+'/><circle cx="100" cy="38" r="6" fill="#f2c14e" stroke="'+INK+'" stroke-width="1.4"/>';
  if(k==='beret')return '<ellipse cx="88" cy="34" rx="48" ry="16" fill="'+c+'" '+sw+' transform="rotate(-10 88 34)"/>';return '';}
function relicP(k,c,x,y,sc){sc=sc||1;const T=(s)=>'<g transform="translate('+x+' '+y+') scale('+sc+')">'+s+'</g>';
  if(k==='coffee')return T('<rect x="-5" y="-6" width="10" height="12" rx="2" fill="#7c4a1e" stroke="'+INK+'" stroke-width="1"/><path d="M-2 -9 Q0 -13 2 -9" stroke="#e5e7eb" stroke-width="1.2" fill="none"/>');
  if(k==='book')return T('<rect x="-6" y="-7" width="12" height="14" rx="1.5" fill="#b45309" stroke="'+INK+'" stroke-width="1"/><rect x="-4" y="-5" width="8" height="2" fill="#fde68a"/><circle cx="0" cy="0" r="9" fill="none" stroke="#fde68a" stroke-width="1" opacity=".7" class="cb-spark"/>');
  if(k==='medal')return T('<path d="M-4 -10 L0 -2 L4 -10Z" fill="#b91c1c"/><circle cx="0" cy="2" r="6" fill="#facc15" stroke="'+INK+'" stroke-width="1"/>'+starPath(0,2,3.4).replace('<path','<path fill="#fff7"'));
  return T('<circle r="5" fill="'+(c||'#c084fc')+'" stroke="'+INK+'" stroke-width="1"/><circle r="8" fill="none" stroke="'+(c||'#c084fc')+'" opacity=".6" class="cb-spark"/>');}
const _portrait34=portrait;
portrait=function(p,expr,opts){if(!p||(!p.sig&&!p.eqv))return _portrait34(p,expr,opts);let q=p;const g=p.sig||{};
  if(g.suit||g.coat)q=Object.assign({},q,{suit:g.coat||g.suit});if(g.turtle)q=Object.assign({},q,{tie:'none',shirt:g.turtle});if(p.eqv&&p.eqv.gl)q=Object.assign({},q,{glasses:true});
  if(CHIBI_CTX&&p.sig)return '<div class="uqf" style="--uc:'+(g.aura||'#ffd765')+'">'+chibi(p,{ex:expr})+'</div>';
  let s=_portrait34(q,expr,opts);const back=sigBack(q),front=sigFront(q);
  if(back)s=s.replace('<g class="breathe">',back+'<g class="breathe">');if(front)s=s.replace(/<\/g><\/svg>$/,front+'</g></svg>');return s;};
let CHIBI_CTX=false;
/* ---------- sprite chibi seluruh badan (viewBox 120x172) ---------- */
function chibi(p,o){o=o||{};p=p||{};const g=p.sig||{},e=p.eqv||{};const skin=p.skin||SKINS[1],hc=p.hc||HAIRC[0],ey=p.eye||EYEC[0];
  const fem=p.g==='f',hs=p.hair||(fem?'long':'spiky');const suit=g.coat||g.suit||p.suit||'#2e3f66',shirt=g.turtle||p.shirt||'#ffffff',tie=p.tie||'#b33a3a';const hj=p.hij||'#5b7fa6';
  const sw='stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"';const ex=o.ex||'neutral';
  let s='<svg viewBox="0 0 120 172" class="chibi" xmlns="http://www.w3.org/2000/svg">';const ring=g.aura||e.rc;
  if(ring)s+='<ellipse cx="60" cy="164" rx="35" ry="7" fill="'+ring+'" opacity=".22"/><ellipse cx="60" cy="164" rx="35" ry="7" fill="none" stroke="'+ring+'" stroke-width="2.4" class="cb-ring"/>';
  s+='<ellipse cx="60" cy="165" rx="23" ry="4" fill="#000" opacity=".35"/><g class="cb-body">';
  if(g.star)s+='<g fill="#fff8c4" class="cb-spark">'+starPath(14,40,4)+starPath(106,30,3.5)+(g.star>1?starPath(104,120,4)+starPath(12,110,3):'')+'</g>';
  /* rambut belakang / hijab / tudung */
  if(g.hood)s+='<path d="M33 66 C28 34 92 34 87 66 L86 90 L34 90Z" fill="'+g.hood+'" '+sw+'/>';
  if(hs==='hijab')s+='<path d="M31 56 C29 26 45 15 60 15 C75 15 91 26 89 56 C91 78 84 92 74 98 L46 98 C36 92 29 78 31 56Z" fill="'+shade(hj,-0.12)+'" '+sw+'/>';
  else if(hs==='long')s+='<path d="M35 48 C33 24 47 14 60 14 C73 14 87 24 85 48 L88 98 C80 102 74 100 72 94 L72 66 L48 66 L48 94 C46 100 40 102 32 98Z" fill="'+shade(hc,-0.2)+'" '+sw+'/>';
  else if(hs==='bob')s+='<path d="M35 50 C33 24 47 14 60 14 C73 14 87 24 85 50 L86 74 C80 78 74 76 72 70 L48 70 C46 76 40 78 34 74Z" fill="'+shade(hc,-0.2)+'" '+sw+'/>';
  else if(hs==='pony')s+='<path d="M79 30 C98 34 100 60 90 80 C88 66 86 52 77 43Z" fill="'+shade(hc,-0.2)+'" '+sw+'/>';
  else if(hs==='bun')s+='<circle cx="60" cy="15" r="9" fill="'+shade(hc,-0.2)+'" '+sw+'/>';
  if(e.ransel)s+='<rect x="34" y="90" width="52" height="34" rx="7" fill="'+e.bag+'" '+sw+'/>';
  /* kaki & sepatu */
  const tr=shade(suit,-0.28),shoe=e.shoe||'#1f2937';
  if(fem&&!g.coat)s+='<path d="M47 140 L46 157 L53 157 L54 140Z M66 140 L67 157 L74 157 L73 140Z" fill="'+skin+'" '+sw+'/><path d="M38 123 L82 123 L87 144 L33 144Z" fill="'+shade(suit,-0.1)+'" '+sw+'/>';
  else s+='<path d="M44 124 L42 157 L53 157 L58 124Z M62 124 L67 157 L78 157 L76 124Z" fill="'+tr+'" '+sw+'/>';
  s+='<path d="M40 156 L54 156 L55 161 C50 163.5 42 163.5 38 161Z M66 156 L80 156 L82 161 C78 163.5 70 163.5 65 161Z" fill="'+shoe+'" '+sw+'/>';
  /* mantel panjang / jas */
  if(g.coat)s+='<path d="M38 89 C45 84 53 83 60 83 C67 83 75 84 82 89 L90 150 L64 150 L60 112 L56 150 L30 150Z" fill="'+g.coat+'" '+sw+'/>';
  else s+='<path d="M40 90 C46 85 53 84 60 84 C67 84 74 85 80 90 L84 127 L36 127Z" fill="'+suit+'" '+sw+'/>';
  s+='<path d="M53 85 L60 103 L67 85Z" fill="'+shirt+'" '+sw+'/>';
  if(g.vest)s+='<path d="M55 92 L60 103 L65 92 L66 125 L54 125Z" fill="'+g.vest+'" '+sw+'/><circle cx="60" cy="116" r="1.2" fill="#f2c14e"/>';
  const lap=e.lapel||shade(suit,-0.22);s+='<path d="M53 85 L46 92 L56 110 L60 103Z M67 85 L74 92 L64 110 L60 103Z" fill="'+lap+'" '+sw+'/>';
  if(g.turtle)s+='<path d="M53 79 L67 79 L69 90 L51 90Z" fill="'+g.turtle+'" '+sw+'/>';
  else if(fem)s+='<path d="M60 89 L54 85.5 L54 92.5Z M60 89 L66 85.5 L66 92.5Z" fill="'+tie+'" '+sw+'/><circle cx="60" cy="89" r="1.6" fill="'+shade(tie,-0.3)+'"/>';
  else s+='<path d="M58 87 L62 87 L61.3 90.5 L58.7 90.5Z" fill="'+shade(tie,-0.2)+'" '+sw+'/><path d="M58.7 90.5 L61.3 90.5 L63 106 L60 110 L57 106Z" fill="'+tie+'" '+sw+'/>'+(e.stripe?'<path d="M58.5 96 L61.8 94 M58 101 L62.5 98.5" stroke="'+e.stripe+'" stroke-width="1.1"/>':'');
  if(e.btn)s+='<circle cx="57" cy="118" r="1.4" fill="'+e.btn+'"/><circle cx="63" cy="118" r="1.4" fill="'+e.btn+'"/>';
  if(g.apron)s+='<path d="M47 95 L73 95 L77 142 L43 142Z" fill="'+g.apron+'" '+sw+'/><path d="M50 95 L54 86 M70 95 L66 86" stroke="'+shade(g.apron,-0.35)+'" stroke-width="2"/>';
  if(g.stole)s+='<path d="M49 86 L44 128 L50 128 L54 88Z M71 86 L76 128 L70 128 L66 88Z" fill="'+g.stole+'" '+sw+'/>';
  if(g.scarf)s+='<path d="M49 82 C54 89 66 89 71 82 L73 88 C66 95 54 95 47 88Z" fill="'+g.scarf+'" '+sw+'/><path d="M63 91 L67 105 L61 102Z" fill="'+shade(g.scarf,-0.15)+'" '+sw+'/>';
  if(g.pocketsq)s+='<path d="M68 94 L74 92.5 L73.6 96.6 L68.6 97Z" fill="'+g.pocketsq+'" '+sw+'/>';
  if(g.brooch)s+='<circle cx="49" cy="97" r="2.4" fill="'+g.brooch+'" '+sw+'/>';
  if(e.lpin)s+='<circle cx="71" cy="94" r="1.5" fill="'+e.lpin+'"/>';
  if(e.pen)s+='<rect x="47" y="93" width="2" height="9" rx=".8" fill="'+e.pen+'" stroke="'+INK+'" stroke-width=".7"/><rect x="46.7" y="92" width="2.6" height="3.4" rx=".8" fill="'+(e.pcap||shade(e.pen,0.35))+'"/>';
  if(e.ransel)s+='<path d="M46 88 L44 121 M74 88 L76 121" stroke="'+shade(e.bag,-0.3)+'" stroke-width="3"/>';
  /* lengan & tangan */
  const arm=g.coat||suit;s+='<path d="M41 90 C35 96 33 108 33 121 L39.5 122 C39.5 111 41.5 101 45 95Z" fill="'+arm+'" '+sw+'/><path d="M79 90 C85 96 89 104 88 114 L82 116 C83 108 81 100 76 95Z" fill="'+arm+'" '+sw+'/>';
  if(e.lap)s+='<g transform="rotate(-10 87 100)"><rect x="76" y="98" width="22" height="4" rx="1.2" fill="'+e.lap+'" '+sw+'/>'+(e.lglow?'<rect x="78" y="98.6" width="18" height="1.2" fill="'+e.lglow+'"/>':'')+'</g>';
  s+='<circle cx="36" cy="124" r="3.7" fill="'+skin+'" '+sw+'/><circle cx="85" cy="116" r="3.7" fill="'+skin+'" '+sw+'/>';
  if(e.watch)s+='<rect x="80.6" y="111.2" width="6.6" height="3.6" rx="1" fill="'+e.watch+'" stroke="'+INK+'" stroke-width=".8"/>';
  if(e.ring)s+='<circle cx="37.6" cy="125.6" r="1.4" fill="none" stroke="'+e.ring+'" stroke-width="1.2"/><g fill="#fff" class="cb-spark">'+starPath(41,128,2)+'</g>';
  if(e.bag&&!e.ransel)s+='<path d="M28 125 Q32 118 36 125" fill="none" stroke="'+INK+'" stroke-width="1.6"/><rect x="24" y="124" width="20" height="14" rx="2" fill="'+e.bag+'" '+sw+'/>'+(e.trim?'<rect x="24" y="129" width="20" height="2" fill="'+e.trim+'"/>':'')+'<rect x="32.5" y="126.5" width="3" height="2.4" fill="#d4af37"/>';
  if(e.phone)s+='<rect x="84" y="106" width="6.4" height="10.5" rx="1.2" fill="'+e.phone+'" stroke="'+INK+'" stroke-width=".9"/><rect x="85" y="107.3" width="4.4" height="7" fill="'+(e.pglow||'#93c5fd')+'" opacity=".85"/>';
  else if(g.prop)s+=propP(g.prop);
  /* leher & kepala */
  s+='<path d="M55 76 L65 76 L65 86 L55 86Z" fill="'+skin+'" '+sw+'/>';
  if(hs!=='hijab')s+='<ellipse cx="36.5" cy="53" rx="3" ry="5" fill="'+skin+'" '+sw+'/><ellipse cx="83.5" cy="53" rx="3" ry="5" fill="'+skin+'" '+sw+'/>';
  s+='<path d="M37 50 C37 30 47 21 60 21 C73 21 83 30 83 50 C83 66 73 77 60 79 C47 77 37 66 37 50Z" fill="'+skin+'" '+sw+'/>';
  const brow=hs==='hijab'?'#3b2620':shade(hc,-0.25);const ang=ex==='angry';
  s+='<path d="'+(ang?'M46 42 L55 45':'M46 44 Q51 41.5 55 43.5')+'" stroke="'+brow+'" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="'+(ang?'M74 42 L65 45':'M65 43.5 Q69 41.5 74 44')+'" stroke="'+brow+'" stroke-width="1.9" fill="none" stroke-linecap="round"/>';
  const eh=ex==='shock'?3.4:4.6;s+='<ellipse cx="51" cy="53" rx="3.3" ry="'+eh+'" fill="'+ey+'"/><ellipse cx="69" cy="53" rx="3.3" ry="'+eh+'" fill="'+ey+'"/><circle cx="52.2" cy="51.2" r="1.3" fill="#fff"/><circle cx="70.2" cy="51.2" r="1.3" fill="#fff"/>';
  s+='<path d="M47 49.5 Q51 47 55 49.5 M65 49.5 Q69 47 73 49.5" stroke="'+INK+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  s+='<ellipse cx="46" cy="60.5" rx="3.4" ry="1.6" fill="#ff8a8a" opacity="'+(fem?.5:.25)+'"/><ellipse cx="74" cy="60.5" rx="3.4" ry="1.6" fill="#ff8a8a" opacity="'+(fem?.5:.25)+'"/>';
  const MO={smile:'M55 64 Q60 68.5 65 64',happy:'M55 63.5 Q60 69.5 65 63.5',sad:'M55 67 Q60 63.5 65 67',angry:'M55.5 66 Q60 63.5 64.5 66',think:'M56 66 L64 65',smirk:'M55 65.5 Q61 67.5 65 63.5'};
  if(ex==='talk'||ex==='shock')s+='<ellipse cx="60" cy="66" rx="'+(ex==='shock'?2.2:3)+'" ry="'+(ex==='shock'?2.6:2.2)+'" fill="#7a2a2a" stroke="'+INK+'" stroke-width="1"/>';
  else s+='<path d="'+(MO[ex]||'M56 65.5 Q60 67 64 65.5')+'" stroke="'+INK+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  if(p.age==='o')s+='<path d="M44 57 L47.5 58 M76 57 L72.5 58" stroke="'+shade(skin,-0.35)+'" stroke-width="1"/>';
  if(p.beard)s+='<path d="M45 64 C48 79 72 79 75 64 C68 72 52 72 45 64Z" fill="'+hc+'" '+sw+'/>';
  /* rambut depan */
  const HF={spiky:'M36 48 C34 26 46 16 60 16 C74 16 86 26 84 48 L81 40 L78 33 L74 41 L69 30 L64 39 L58 28 L52 39 L47 31 L44 41 L40 34Z',side:'M36 50 C34 28 46 17 61 17 C76 17 86 28 84 48 C79 36 70 31 57 34 C49 36 41 42 36 50Z',
    slick:'M36 47 C35 27 47 17 60 17 C73 17 85 27 84 47 C80 34 71 28 60 28 C49 28 40 34 36 47Z',short:'M36 46 C35 26 47 18 60 18 C73 18 85 26 84 46 C80 36 71 31 60 31 C49 31 40 36 36 46Z',
    fringe:'M36 49 C37 28 49 19 60 19 C71 19 83 28 84 49 C77 39 69 35 61 37 C54 35 44 39 36 49Z'};
  if(hs==='hijab')s+='<path d="M38 44 C42 30 51 25 60 25 C69 25 78 30 82 44 C76 37 68 34 60 34 C52 34 44 37 38 44Z" fill="'+hj+'" '+sw+'/><path d="M37 46 C34 60 38 74 48 82 M83 46 C86 60 82 74 72 82" fill="none" stroke="'+INK+'" stroke-width="1.5"/><path d="M40 80 C48 92 72 92 80 80 L86 96 C76 104 44 104 34 96Z" fill="'+hj+'" '+sw+'/>';
  else{const fd=HF[hs]||HF.fringe;s+='<path d="'+fd+'" fill="'+hc+'" '+sw+'/><path d="M46 26 Q52 22 58 23" stroke="'+shade(hc,0.45)+'" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>';}
  if(p.glasses||e.gl){const gc=e.gl||INK;s+='<g fill="'+(e.tint||'rgba(200,230,255,.15)')+'" stroke="'+gc+'" stroke-width="1.6"><rect x="44.5" y="47.5" width="13" height="10" rx="3"/><rect x="62.5" y="47.5" width="13" height="10" rx="3"/></g><path d="M57.5 51.5 L62.5 51.5" stroke="'+gc+'" stroke-width="1.4"/>';}
  if(g.earring&&hs!=='hijab')s+='<circle cx="36.5" cy="59.5" r="1.8" fill="'+g.earring+'" stroke="'+INK+'" stroke-width=".8"/><circle cx="83.5" cy="59.5" r="1.8" fill="'+g.earring+'" stroke="'+INK+'" stroke-width=".8"/>';
  if(g.headband)s+='<path d="M37 37 Q60 28 83 37 L83 41 Q60 32 37 41Z" fill="'+g.headband+'" '+sw+'/>';
  if(g.headset)s+='<path d="M35 50 C35 14 85 14 85 50" fill="none" stroke="'+INK+'" stroke-width="3.4"/><path d="M35 50 C35 14 85 14 85 50" fill="none" stroke="'+g.headset+'" stroke-width="1.8"/><rect x="31" y="45" width="6.4" height="12" rx="2.5" fill="'+g.headset+'" '+sw+'/><rect x="82.6" y="45" width="6.4" height="12" rx="2.5" fill="'+g.headset+'" '+sw+'/><path d="M86 56 Q85 66 70 66.5" fill="none" stroke="'+INK+'" stroke-width="1.2"/>';
  if(g.hat){const c=g.hatc||'#333';if(g.hat==='fedora')s+='<ellipse cx="60" cy="25" rx="31" ry="5" fill="'+c+'" '+sw+'/><path d="M44 25 C43 7 77 7 76 25Z" fill="'+c+'" '+sw+'/><rect x="44" y="19" width="32" height="3.2" fill="'+shade(c,-0.45)+'"/>';
    else if(g.hat==='safari')s+='<ellipse cx="60" cy="27" rx="33" ry="5.6" fill="'+c+'" '+sw+'/><path d="M41 27 C40 7 80 7 79 27Z" fill="'+c+'" '+sw+'/><rect x="41" y="22" width="38" height="3" fill="'+shade(c,-0.35)+'"/>';
    else if(g.hat==='cap')s+='<path d="M41 28 C40 12 80 12 79 28Z" fill="'+c+'" '+sw+'/><path d="M42 28 Q60 36 78 28 L77 31.5 Q60 39.5 43 31.5Z" fill="#111" '+sw+'/><circle cx="60" cy="20" r="3" fill="#f2c14e" stroke="'+INK+'" stroke-width=".8"/>';}
  if(e.relic)s+='<g class="cb-float">'+relicP(e.relic,e.relicC,96,70,0.95)+'</g>';
  if(e.spark)s+='<g fill="'+e.spark+'" class="cb-spark">'+[[22,70,3.5],[98,48,3],[100,96,3.2],[18,104,2.8]].slice(0,e.sn||3).map(a=>starPath(a[0],a[1],a[2])).join('')+'</g>';
  s+='</g></svg>';return s;}
function propP(k){const sw='stroke="'+INK+'" stroke-width="1" stroke-linejoin="round"';
  const P={calc:'<rect x="84" y="104" width="9" height="12" rx="1.2" fill="#374151" '+sw+'/><rect x="85.4" y="105.4" width="6.2" height="2.6" fill="#a7f3d0"/><path d="M86 110 h1.4 M88.6 110 h1.4 M86 113 h1.4 M88.6 113 h1.4" stroke="#e5e7eb" stroke-width="1"/>',
    tablet:'<rect x="82" y="101" width="12" height="16" rx="1.6" fill="#111827" '+sw+'/><rect x="83.4" y="102.6" width="9.2" height="12.4" fill="#7dd3fc"/>',
    law:'<rect x="80" y="102" width="14" height="17" rx="1.2" fill="#7c2d12" '+sw+'/><rect x="80" y="102" width="3" height="17" fill="#d4af37"/><path d="M85 108 h7 M85 111 h7" stroke="#fde68a" stroke-width="1"/>',
    chart:'<rect x="82" y="101" width="12" height="16" rx="1.6" fill="#0f172a" '+sw+'/><path d="M84.5 114 v-3 M87.5 114 v-6 M90.5 114 v-9" stroke="#2dd4bf" stroke-width="2"/>',
    globe:'<circle cx="89" cy="106" r="7" fill="#60a5fa" '+sw+'/><path d="M82 106 h14 M89 99 C85 103 85 109 89 113 C93 109 93 103 89 99" stroke="#1e3a8a" stroke-width=".9" fill="none"/><path d="M86 113 L92 113 L91 116 L87 116Z" fill="#d4af37" '+sw+'/>',
    ledger:'<rect x="81" y="103" width="13" height="16" rx="1.4" fill="#166534" '+sw+'/><rect x="82.6" y="105" width="2" height="12" fill="#bbf7d0"/>',
    map:'<rect x="80" y="105" width="15" height="10" fill="#fef3c7" '+sw+' transform="rotate(-12 87 110)"/><path d="M82 110 Q86 106 90 110 T94 108" stroke="#16a34a" stroke-width="1" fill="none"/>',
    magnifier:'<circle cx="91" cy="104" r="5.5" fill="rgba(200,230,255,.4)" stroke="#78350f" stroke-width="2"/><path d="M87 108 L83 114" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>',
    flashlight:'<rect x="84" y="102" width="5" height="14" rx="1.5" fill="#1f2937" '+sw+'/><path d="M84 102 L80 95 L93 95 L89 102Z" fill="#fde047" opacity=".7"/>',
    ladle:'<path d="M86 116 L94 96" stroke="#9ca3af" stroke-width="2"/><ellipse cx="95" cy="95" rx="4" ry="2.6" fill="#9ca3af" '+sw+'/>',
    tray:'<ellipse cx="90" cy="105" rx="10" ry="2.6" fill="#d1d5db" '+sw+'/><rect x="86" y="98" width="6" height="6.5" rx="1" fill="#fff" '+sw+'/><path d="M88 96 Q89 94 90 96" stroke="#9ca3af" stroke-width=".8" fill="none"/>',
    broom:'<path d="M88 104 L98 160" stroke="#a16207" stroke-width="2.2"/><path d="M93 152 L104 152 L108 166 L91 166Z" fill="#facc15" '+sw+'/>',
    keys:'<circle cx="88" cy="120" r="3" fill="none" stroke="#d4af37" stroke-width="1.4"/><path d="M89 122 l2 5 M87 123 l-1 5" stroke="#9ca3af" stroke-width="1.6"/>',
    clipboard:'<rect x="81" y="101" width="12" height="16" rx="1.2" fill="#b45309" '+sw+'/><rect x="82.6" y="103.6" width="8.8" height="12" fill="#fff"/><rect x="84.5" y="100" width="5" height="3" rx="1" fill="#9ca3af"/>',
    mic:'<rect x="86" y="104" width="3.2" height="10" rx="1.2" fill="#111" '+sw+'/><circle cx="87.6" cy="102.5" r="3.4" fill="#9ca3af" '+sw+'/>',
    coffee:'<rect x="84" y="106" width="8" height="9" rx="1.4" fill="#fff" '+sw+'/><rect x="84" y="108" width="8" height="2.6" fill="#7c4a1e"/><path d="M86 103 Q87 100 88 103" stroke="#d1d5db" stroke-width=".9" fill="none"/>',
    laptop:'<g transform="rotate(-10 87 100)"><rect x="76" y="98" width="22" height="4" rx="1.2" fill="#9ca3af" '+sw+'/></g>',
    book:'<rect x="81" y="103" width="12" height="15" rx="1.2" fill="#4c1d95" '+sw+'/><rect x="83" y="106" width="8" height="2" fill="#fde68a"/>'};return P[k]||'';}
/* ---------- CSS: sprite, bingkai unik, battle ---------- */
(function css34(){const st=document.createElement('style');st.textContent=`
.chibi{width:100%;height:100%;display:block;overflow:visible}
.chibi .cb-body{animation:cbBob 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
@keyframes cbBob{50%{transform:translateY(-1.6px)}}
.cb-ring{animation:cbRing 2.2s linear infinite}@keyframes cbRing{50%{opacity:.3}}
.cb-spark{animation:cbSp 1.7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes cbSp{0%,100%{opacity:.25;transform:scale(.6)}50%{opacity:1;transform:scale(1.05)}}
.cb-float{animation:cbFl 2.8s ease-in-out infinite}@keyframes cbFl{50%{transform:translateY(-3px)}}
.uqf{position:relative;width:100%;height:100%;border-radius:12px;background:radial-gradient(circle at 50% 72%,color-mix(in srgb,var(--uc) 40%,transparent),transparent 72%);box-shadow:0 0 0 1.5px var(--uc) inset,0 0 10px color-mix(in srgb,var(--uc) 60%,transparent)}
.uqf::after{content:'★ UNIK';position:absolute;top:-7px;left:50%;transform:translateX(-50%);font-size:8.5px;font-weight:800;background:var(--uc);color:#1a1300;padding:0 5px;border-radius:6px;white-space:nowrap}
.doll{display:flex;gap:10px;align-items:flex-end;margin:6px 0 8px}.doll .fig{width:128px;height:184px;flex:none;border-radius:14px;background:radial-gradient(ellipse at 50% 85%,#2f4699aa,transparent 70%),linear-gradient(#0d1838,#0a1230);border:1px solid #2f4699}
.doll .ttl{font-size:12px;color:var(--mut)}
/* battle */
.bt{background:linear-gradient(#0d1a3d,#09122b);border:2px solid #4a63b8;border-radius:14px;padding:8px;margin-bottom:10px;box-shadow:0 0 0 2px #0a1026,0 6px 0 #0007}
.bt-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#cfe0ff;margin-bottom:6px;gap:6px}
.bt-top b{color:#ffd765}.bt-chip{background:#12224f;border:1px solid #2f4699;border-radius:8px;padding:2px 7px;white-space:nowrap}
.bt-field{position:relative;border-radius:12px;overflow:hidden;background:linear-gradient(#20366f 0%,#1a2b5a 46%,#3a3226 46.5%,#2a241b 100%);min-height:210px;padding:6px}
.bt-field.court{background:linear-gradient(#3b2416 0%,#2c1a10 46%,#5a3f26 46.5%,#3a2918 100%)}.bt-field.apa{background:linear-gradient(#123b3a 0%,#0e2e2d 46%,#2c3d3a 46.5%,#1f2b29 100%)}
.bt-en{display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap}
.bt-unit{position:relative;width:96px;background:#0b1430e6;border:1.5px solid #3c55a8;border-radius:10px;padding:4px 5px;font-size:10.5px;line-height:1.25;color:#e8efff;cursor:pointer;transition:transform .15s}
.bt-unit.sel{border-color:#ffd765;box-shadow:0 0 0 2px #ffd76588,0 0 12px #ffd76566;transform:translateY(-2px)}
.bt-unit.done{opacity:.45;filter:grayscale(.6);cursor:default}.bt-unit .nm{font-weight:800;display:block;min-height:26px}
.bt-unit .tg{position:absolute;top:-7px;right:-4px;font-size:12px}
.hpb{height:7px;border-radius:5px;background:#0006;border:1px solid #0009;overflow:hidden;margin-top:3px}.hpb i{display:block;height:100%;background:linear-gradient(90deg,#ff5d5d,#ffb84d);transition:width .45s}
.hpb.g i{background:linear-gradient(90deg,#4ade80,#a3e635)}.hpb.b i{background:linear-gradient(90deg,#60a5fa,#a78bfa)}.hpb.y i{background:linear-gradient(90deg,#fde047,#f59e0b)}
.bt-boss{display:flex;align-items:center;gap:6px;justify-content:flex-end;margin-bottom:4px;color:#fff;font-size:11.5px}.bt-boss .sp{width:44px;height:62px}
.bt-pt{display:flex;gap:8px;align-items:flex-end;margin-top:6px}.bt-pt .mem{width:58px;text-align:center;font-size:10px;color:#dbe6ff}.bt-pt .mem .sp{width:58px;height:82px}
.bt-pt .stats{flex:1;background:#0b1430e6;border:1.5px solid #3c55a8;border-radius:10px;padding:5px 7px;font-size:11px;color:#e8efff}
.bt-cmd{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px}
.bt-cmd button{background:linear-gradient(#22357a,#152457);border:2px solid #8aa2ff;border-radius:10px;color:#fff;font-weight:800;font-size:12.5px;padding:8px 4px;text-shadow:0 1px 0 #000;box-shadow:inset 0 1px 0 #ffffff33}
.bt-cmd button:disabled{opacity:.4}.bt-cmd button.hl{border-color:#ffd765;box-shadow:0 0 10px #ffd76588}
.bt-log{background:#060c1fdd;border:1px solid #2f4699;border-radius:10px;padding:6px 8px;margin-top:8px;font-size:12px;min-height:44px;color:#e6edff}
.bt-log div{margin:2px 0}.bt-log .c{color:#ffd765;font-weight:800}.bt-log .r{color:#ff8a8a}.bt-log .gd{color:#86efac}
.dmg{position:absolute;left:50%;top:4px;transform:translateX(-50%);font-weight:900;font-size:17px;color:#fff;text-shadow:0 2px 0 #000,0 0 6px #000;animation:dmgUp 1s ease-out forwards;pointer-events:none;z-index:3}
.dmg.crit{color:#ffd765;font-size:21px}.dmg.heal{color:#86efac}.dmg.miss{color:#cbd5e1;font-size:13px}
@keyframes dmgUp{0%{opacity:0;transform:translate(-50%,6px) scale(.7)}20%{opacity:1;transform:translate(-50%,-4px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-26px) scale(1)}}
.hit{animation:hitS .35s}@keyframes hitS{25%{transform:translateX(-5px)}50%{transform:translateX(4px)}75%{transform:translateX(-2px)}}
.bt-sub .opt{font-size:12.5px}.lockr{opacity:.55}.lockr .rq{color:#fca5a5;font-size:11px}
.meter{height:12px;border-radius:7px;background:#0007;border:1px solid #000;overflow:hidden;position:relative}.meter i{display:block;height:100%;background:linear-gradient(90deg,#ef4444,#f59e0b 45%,#22c55e 60%);transition:width .5s}
.meter b{position:absolute;left:60%;top:-2px;bottom:-2px;width:2px;background:#fff}
.pt-card{background:#0b1430;border:1px solid #2f4699;border-radius:10px;padding:6px 8px;margin:5px 0;font-size:12px}
.judges{display:flex;justify-content:center;gap:4px}.judges .sp{width:54px;height:76px}
.letter{background:#fbf7ea;color:#2a1c0e;border-radius:6px;padding:10px 12px;font-family:Georgia,serif;font-size:12.5px;line-height:1.45;box-shadow:0 2px 0 #0006;margin:6px 0}
.letter h4{margin:0 0 6px;text-align:center;font-size:13px;letter-spacing:.5px}.letter .k{color:#7c2d12;font-weight:700}
.tl{display:flex;gap:3px;flex-wrap:wrap;margin:4px 0}.tl span{font-size:10.5px;padding:2px 6px;border-radius:6px;background:#12224f;border:1px solid #2f4699;color:#9fb0d9}.tl span.on{background:#3b2f00;border-color:#ffd765;color:#ffd765}.tl span.ok{color:#86efac;border-color:#14532d}
`;document.head.appendChild(st);})();
/* sinkronkan tampilan khas setiap registry dibangun ulang */
const _buildV334=buildV3;buildV3=function(){_buildV334();applySig();};
/* daftar relasi: Karakter Penting & Bintang Firma tampil sebagai sprite unik */
const _rel34=MENUS.rel;MENUS.rel=function(tab){CHIBI_CTX=true;try{_rel34(tab);}finally{CHIBI_CTX=false;}
  document.querySelectorAll('#panel .uqf').forEach(el=>{const box=el.parentElement;if(box){box.style.width='64px';box.style.height='92px';box.style.flex='none';}});};
