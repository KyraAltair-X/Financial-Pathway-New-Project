/* ===================== Chibi pahlawan v2 — Satya & Aruna (selaras sheet.png) =====================
   chibiHero(id, eqv, opts) -> string SVG (viewBox 120x172), id: 'satya' | 'aruna'
   eqv: properti visual perlengkapan (sama dengan eqVisual(): gl,tint,tie,stripe,lapel,btn,lpin,shirt,
        watch,ring,pen,pcap,phone,pglow,lap,lglow,bag,ransel,trim,shoe,spark,sn,relic,relicC,rc)
   opts: {ex:'neutral'|'smile'|'happy'|'sad'|'angry'|'think'|'smirk'|'talk'|'shock', myth:bool}
*/
(function(root){
let _uid=0;
function hx(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.substr(i,2),16));}
function sh(h,a){if(!h||h[0]!=='#')return h;const[r,g,b]=hx(h);const f=v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));return'#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('');}
function star4(x,y,r,k){k=k||0.3;return 'M'+x+' '+(y-r)+' L'+(x+r*k)+' '+(y-r*k)+' L'+(x+r)+' '+y+' L'+(x+r*k)+' '+(y+r*k)+' L'+x+' '+(y+r)+' L'+(x-r*k)+' '+(y+r*k)+' L'+(x-r)+' '+y+' L'+(x-r*k)+' '+(y-r*k)+'Z';}

const PAL={
  satya:{skin:'#fde6d6',skinS:'#f2c3ad',skinL:'#8a4f43',hair:'#1d2436',hairS:'#0f131e',hairL:'#4a5878',streak:'#c39a45',
    iris1:'#4a230e',iris2:'#d99a3e',suit:'#a01d2e',suitS:'#741522',suitL:'#c13a4a',pipe:'#d9b061',vest:'#5c1622',vestS:'#3e0f17',
    shirt:'#fdfbf7',shirtS:'#e4ddd3',tie:'#cda349',tieS:'#9e7a2f',coat:'#92192a',coatS:'#66111d',lining:'#e38a2f',liningS:'#b45f1a',
    pants:'#8d1828',pantsS:'#651120',shoe:'#5b3a25',port:'#3b2b25',pen:'#d4af37'},
  aruna:{skin:'#fde6d6',skinS:'#f2c3ad',skinL:'#8a4f43',hair:'#b48d70',hairS:'#8b6a53',hairL:'#dcc2a8',tip:'#e8bd82',
    iris1:'#5e3216',iris2:'#e6b25c',jacket:'#24325c',jacketS:'#172042',jacketL:'#3a4c80',pipe:'#d4ad5e',cuff:'#a6cdf0',cuffS:'#7fb0de',
    shirt:'#fdfbf7',shirtS:'#e4ddd3',ribbon:'#24325c',coat:'#1f2b52',coatS:'#141c38',lining:'#b3d6f4',liningS:'#88b7e2',
    skirt:'#24325c',skirtS:'#172042',sheer:'#c3e2ff',tights:'#2a2a35',tightsL:'#4a4a5c',shoe:'#27365f',tab:'#e9d2a2',tabS:'#c9ad74',screen:'#d6ecff'}
};

function chibiHero(id,e,o){
  e=e||{};o=o||{};const P=PAL[id];if(!P)return '';const ex=o.ex||'neutral';const U='ch'+(++_uid)+'_';
  const L='stroke-linejoin="round" stroke-linecap="round"';
  const ln=(c,w)=>'stroke="'+c+'" stroke-width="'+(w||1.2)+'" '+L;
  const INKS=id==='satya'?'#3a1018':'#141b33';            /* garis pakaian */
  let defs='',s='';
  /* ---------- gradien ---------- */
  defs+='<linearGradient id="'+U+'hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+P.hairS+'"/><stop offset=".45" stop-color="'+P.hair+'"/><stop offset="1" stop-color="'+(P.tip||P.hair)+'"/></linearGradient>';
  defs+='<linearGradient id="'+U+'iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+P.iris1+'"/><stop offset=".55" stop-color="'+sh(P.iris2,-0.25)+'"/><stop offset="1" stop-color="'+P.iris2+'"/></linearGradient>';
  defs+='<radialGradient id="'+U+'face" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="'+sh(P.skin,0.25)+'"/><stop offset="1" stop-color="'+P.skin+'"/></radialGradient>';
  const cloth=id==='satya'?P.suit:P.jacket;
  defs+='<linearGradient id="'+U+'cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+sh(cloth,0.12)+'"/><stop offset="1" stop-color="'+sh(cloth,-0.12)+'"/></linearGradient>';
  defs+='<linearGradient id="'+U+'coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sh(P.coat,0.08)+'"/><stop offset="1" stop-color="'+P.coatS+'"/></linearGradient>';
  if(e.rc)defs+='<radialGradient id="'+U+'aura" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="'+e.rc+'" stop-opacity=".55"/><stop offset=".6" stop-color="'+e.rc+'" stop-opacity=".14"/><stop offset="1" stop-color="'+e.rc+'" stop-opacity="0"/></radialGradient>';
  if(id==='aruna')defs+='<linearGradient id="'+U+'sheer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+P.sheer+'" stop-opacity=".95"/><stop offset="1" stop-color="'+P.sheer+'" stop-opacity=".55"/></linearGradient>';
  if(e.lglow||e.pglow)defs+='<filter id="'+U+'glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>';

  /* ---------- aura & bayangan ---------- */
  if(e.rc){s+='<ellipse cx="60" cy="96" rx="58" ry="74" fill="url(#'+U+'aura)"/>';}
  s+='<ellipse cx="60" cy="164" rx="24" ry="4.2" fill="#000" opacity=".28"/>';
  if(e.rc)s+='<ellipse cx="60" cy="163.5" rx="34" ry="6.5" fill="'+e.rc+'" opacity=".2"/><ellipse cx="60" cy="163.5" rx="34" ry="6.5" fill="none" stroke="'+e.rc+'" stroke-width="2.2" class="cb-ring"/>';
  if(e.rc&&o.myth)s+='<g fill="'+e.rc+'" class="cb-spark">'+[[16,120,2.2],[104,108,2.6],[22,80,1.8],[100,140,2],[12,150,1.6],[108,70,1.6]].map(a=>'<path d="'+star4(a[0],a[1],a[2]*1.6,.25)+'" opacity=".85"/>').join('')+'</g>';
  s+='<g class="cb-body">';

  /* ---------- rambut belakang ---------- */
  if(id==='aruna'){
    s+='<path d="M33 40 C30 20 46 8 61 8 C77 8 92 20 89 42 C92 62 95 82 97 98 C99 110 94 122 86 124 C88 114 84 108 80 112 C78 102 74 98 72 92 L48 92 C46 98 42 102 40 112 C36 108 32 114 34 124 C26 122 21 110 23 98 C25 82 29 62 33 40Z" fill="url(#'+U+'hair)" '+ln(P.hairS,1.1)+'/>';
    s+='<path d="M30 92 C28 104 30 114 34 122 M90 92 C92 104 90 114 86 122 M27 70 C25 80 26 88 28 96 M93 70 C95 80 94 88 92 96" fill="none" stroke="'+P.hairS+'" stroke-width=".9" opacity=".55"/>';
  } else {
    s+='<path d="M35 46 C33 30 44 16 60 15 C77 16 88 30 86 46 Q88.4 53 85.6 60 Q84 55 82.6 51 L37.4 51 Q36 55 34.4 60 Q31.6 53 35 46Z" fill="'+P.hairS+'" '+ln(P.hairS,1)+'/>';
  }

  /* ---------- ransel (punggung) ---------- */
  if(e.ransel)s+='<rect x="33" y="84" width="54" height="32" rx="8" fill="'+e.bag+'" '+ln(sh(e.bag,-0.45))+'/>';

  /* ---------- jubah belakang (lapisan dalam terlihat di antara kaki) ---------- */
  if(id==='satya'){
    s+='<path d="M40 104 L33 150 C42 153 51 152 60 150 C69 152 78 153 87 150 L80 104Z" fill="'+sh(P.liningS,-0.25)+'" '+ln(sh(P.liningS,-0.5),1)+'/>';
    s+='<path d="M38 126 Q44 130 50 126 M70 126 Q76 130 82 126 M36 140 Q43 144 50 140 M70 140 Q77 144 84 140" fill="none" stroke="'+P.lining+'" stroke-width="1.1" opacity=".55"/>';
  } else {
    s+='<path d="M36 92 L27 146 L94 146 L84 92Z" fill="'+P.lining+'" '+ln(P.liningS,1)+'/>';
    s+='<path d="M34 104 L31 144 M40 104 L38 144 M80 104 L83 144 M86 104 L89 144" stroke="'+P.liningS+'" stroke-width="1" opacity=".7"/>';
  }

  /* ---------- kaki & sepatu ---------- */
  const shoe=e.shoe||P.shoe;
  if(id==='satya'){
    s+='<path d="M45 116 L43 155 L55 155 L58 116Z" fill="'+P.pants+'" '+ln(INKS)+'/><path d="M62 116 L65 155 L77 155 L75 116Z" fill="'+P.pants+'" '+ln(INKS)+'/>';
    s+='<path d="M56 118 L55 154 M64 118 L66 154" stroke="'+P.pantsS+'" stroke-width="1.4" opacity=".6"/>';
    s+='<path d="M41 154 L56 154 L57 159.5 C51 162.5 43 162.5 39.5 160 C39 157 40 155 41 154Z" fill="'+shoe+'" '+ln(sh(shoe,-0.5))+'/><path d="M64 154 L79 154 C80 155 81 157 80.5 160 C77 162.5 69 162.5 63 159.5Z" fill="'+shoe+'" '+ln(sh(shoe,-0.5))+'/>';
    s+='<path d="M43 156.5 Q47 155.5 50 156.5 M70 156.5 Q73 155.5 77 156.5" stroke="'+sh(shoe,0.45)+'" stroke-width="1" fill="none"/>';
  } else {
    /* rok dalam transparan */
    s+='<path d="M35 124 Q60 142 85 124 L88 136 Q74 142 60 139 Q46 142 32 136Z" fill="url(#'+U+'sheer)" '+ln(P.liningS,.9)+'/>';
    s+='<g fill="#fff">'+[[42,134,1.3],[56,137,1],[72,135,1.2],[80,131,.9]].map(a=>'<path d="'+star4(a[0],a[1],a[2]*1.8,.25)+'"/>').join('')+'</g>';
    s+='<path d="M49 132 L48 154 L56 154 L57 132Z" fill="'+P.tights+'" '+ln('#151519')+'/><path d="M63 132 L64 154 L72 154 L71 132Z" fill="'+P.tights+'" '+ln('#151519')+'/>';
    s+='<path d="M51 136 L50.5 150 M66 136 L66.5 150" stroke="'+P.tightsL+'" stroke-width="1.2" opacity=".7"/>';
    s+='<path d="M46 153 L57 153 L57.5 159 C53 162 47 162 44.5 160 C44 157 45 154.5 46 153Z" fill="'+shoe+'" '+ln(sh(shoe,-0.5))+'/><path d="M63 153 L74 153 C75 154.5 76 157 75.5 160 C73 162 67 162 62.5 159Z" fill="'+shoe+'" '+ln(sh(shoe,-0.5))+'/>';
    s+='<path d="M47 155.5 L56 155.5 M64 155.5 L73 155.5" stroke="'+sh(shoe,-0.4)+'" stroke-width="1.2"/>';
    s+='<path d="'+star4(51.5,155.5,1.8,.3)+star4(68.5,155.5,1.8,.3)+'" fill="#e6c071"/>';
  }

  /* ---------- tas selempang (di belakang lengan) ---------- */
  const bagSide=id==='satya'?'L':'R';
  if(e.bag&&!e.ransel){
    if(bagSide==='L'){s+='<path d="M77 82 L41 114" stroke="'+sh(e.bag,-0.35)+'" stroke-width="2.6"/><rect x="24" y="110" width="20" height="16" rx="3" fill="'+e.bag+'" '+ln(sh(e.bag,-0.5))+'/>'+(e.trim?'<rect x="24" y="115" width="20" height="2.2" fill="'+e.trim+'"/>':'')+'<rect x="31.5" y="113" width="5" height="4" rx="1" fill="'+(e.trim||sh(e.bag,0.35))+'"/>';}
    else{s+='<path d="M43 82 L79 114" stroke="'+sh(e.bag,-0.35)+'" stroke-width="2.6"/><rect x="76" y="110" width="20" height="16" rx="3" fill="'+e.bag+'" '+ln(sh(e.bag,-0.5))+'/>'+(e.trim?'<rect x="76" y="115" width="20" height="2.2" fill="'+e.trim+'"/>':'')+'<rect x="83.5" y="113" width="5" height="4" rx="1" fill="'+(e.trim||sh(e.bag,0.35))+'"/>';}
  }

  /* ---------- badan ---------- */
  const shirt=e.shirt?mixW(e.shirt,.55):P.shirt;
  const lapel=e.lapel||null;const pipe=P.pipe;
  if(id==='satya'){
    /* jubah luar: panel kiri & kanan, terbuka di depan */
    s+='<path d="M39 80 C34 84 32 92 31 104 L27 150 C33 152 38 152 43 151 L46 116 L47 92Z" fill="url(#'+U+'coat)" '+ln(INKS)+'/>';
    s+='<path d="M81 80 C86 84 88 92 89 104 L93 150 C87 152 82 152 77 151 L74 116 L73 92Z" fill="url(#'+U+'coat)" '+ln(INKS)+'/>';
    s+='<path d="M43 151 L46 116 L47 92 M77 151 L74 116 L73 92" fill="none" stroke="'+pipe+'" stroke-width="1.3"/>';
    s+='<path d="M27.5 149.5 C33 151.5 38 151.5 43 150.6 M92.5 149.5 C87 151.5 82 151.5 77 150.6" fill="none" stroke="'+pipe+'" stroke-width="1.3"/>';
    s+='<path d="M44.5 118 L43.6 150 L46 150 L46.6 118Z M75.5 118 L76.4 150 L74 150 L73.4 118Z" fill="'+P.lining+'"/>';
    /* jas */
    s+='<path d="M42 81 C47 78 53 77 60 77 C67 77 73 78 78 81 L79 118 C72 120 66 120 60 119 C54 120 48 120 41 118Z" fill="url(#'+U+'cl)" '+ln(INKS)+'/>';
    s+='<path d="M41.5 112 L47 119 M78.5 112 L73 119" stroke="'+P.suitS+'" stroke-width="1.2" opacity=".6"/>';
    /* rompi + kemeja + dasi */
    s+='<path d="M51 80 L60 108 L69 80Z" fill="'+P.vest+'"/>';
    s+='<path d="M54 82.5 L57 104 M66 82.5 L63 104" stroke="'+P.pipe+'" stroke-width=".55" opacity=".7"/>';
    s+='<path d="M55 79 L60 93 L65 79Z" fill="'+shirt+'" '+ln(P.shirtS,.8)+'/>';
    s+='<path d="M55 78.5 L58 82.5 L60 79.5 L62 82.5 L65 78.5" fill="'+shirt+'" '+ln(P.shirtS,.8)+'/>';
    const tie=P.tie;
    s+='<path d="M58.3 81 L61.7 81 L61.2 84 L58.8 84Z" fill="'+P.tieS+'" '+ln(sh(P.tieS,-0.35),.7)+'/><path d="M58.8 84 L61.2 84 L62.6 97 L60 100.5 L57.4 97Z" fill="'+tie+'" '+ln(sh(P.tieS,-0.35),.7)+'/>';
    if(e.stripe)s+='<path d="M58.4 88 L61.6 86.4 M58 92 L62.1 90 M57.8 96 L62.4 93.8" stroke="'+e.stripe+'" stroke-width="1"/>';
    if(e.tie)s+='<rect x="56.6" y="90.6" width="6.8" height="1.7" rx=".7" fill="'+e.tie+'" stroke="'+sh(e.tie,-0.45)+'" stroke-width=".5"/>';
    /* kerah jas (lapel) */
    const lapC=lapel||P.suitS;
    s+='<path d="M51 80 L46 86 L49.5 89 L47.5 92 L57 107 L60 108 L53 82Z" fill="'+lapC+'" '+ln(INKS,.9)+'/><path d="M69 80 L74 86 L70.5 89 L72.5 92 L63 107 L60 108 L67 82Z" fill="'+lapC+'" '+ln(INKS,.9)+'/>';
    s+='<path d="M51 80 L46 86 L49.5 89 L47.5 92 L57 107 M69 80 L74 86 L70.5 89 L72.5 92 L63 107" fill="none" stroke="'+pipe+'" stroke-width="1"/>';
    /* kancing */
    const bc=e.btn||sh(P.suitS,-0.2);s+='<circle cx="60" cy="111.5" r="1.4" fill="'+bc+'" stroke="'+INKS+'" stroke-width=".5"/><circle cx="60" cy="115.8" r="1.4" fill="'+bc+'" stroke="'+INKS+'" stroke-width=".5"/>';
    /* saku dada + pena khas */
    s+='<path d="M45 95 L53 95" stroke="'+pipe+'" stroke-width=".9"/>';
    const pen=e.pen||P.pen,pcap=e.pcap||sh(pen,0.35);
    s+='<rect x="47.2" y="88" width="2.1" height="8" rx=".8" fill="'+pen+'" stroke="'+INKS+'" stroke-width=".55"/><rect x="46.9" y="87" width="2.7" height="3.4" rx=".9" fill="'+pcap+'" stroke="'+INKS+'" stroke-width=".55"/>';
    /* pin bintang khas (kanan) + pin perlengkapan (kiri) */
    s+='<path d="'+star4(71,86.5,2.6,.3)+'" fill="#e8c36a" stroke="#8a6a26" stroke-width=".4"/>';
    if(e.lpin)s+='<circle cx="51.5" cy="85.5" r="1.6" fill="'+e.lpin+'" stroke="'+INKS+'" stroke-width=".5"/>';
  } else {
    /* rok lipit navy */
    s+='<path d="M41 104 L79 104 L88 128 Q60 136 32 128Z" fill="'+P.skirt+'" '+ln(INKS)+'/>';
    s+='<path d="M48 106 L44 130 M55 106 L53 132 M60 106 L60 133 M65 106 L67 132 M72 106 L76 130" stroke="'+P.skirtS+'" stroke-width="1.3" opacity=".8"/>';
    s+='<path d="M33 127 Q60 135 87 127" fill="none" stroke="'+pipe+'" stroke-width="1.1"/>';
    /* selempang + kartu identitas di pinggul */
    s+='<path d="M75 106 L80 112 L82 134 L78.5 132 L76.5 112Z" fill="'+P.jacket+'" '+ln(INKS,.8)+'/><path d="M80 134 L82.2 137 L78.4 135Z" fill="#e6c071"/>';
    s+='<path d="M70 106 L71 113" stroke="'+P.pipe+'" stroke-width=".6"/><rect x="68" y="113" width="6.4" height="8" rx="1" fill="'+P.jacketS+'" stroke="'+P.pipe+'" stroke-width=".6"/><path d="'+star4(71.2,117,1.4,.3)+'" fill="#e6c071"/>';
    /* jaket pendek */
    s+='<path d="M42 81 C47 78 53 77 60 77 C67 77 73 78 78 81 L80 106 C73 108 66 108 60 107 C54 108 47 108 40 106Z" fill="url(#'+U+'cl)" '+ln(INKS)+'/>';
    s+='<path d="M40.3 105.5 C47 107.5 54 107.5 60 106.6 C66 107.5 73 107.5 79.7 105.5" fill="none" stroke="'+pipe+'" stroke-width="1"/>';
    s+='<path d="M53 79 L60 104 L67 79Z" fill="'+shirt+'" '+ln(P.shirtS,.8)+'/>';
    s+='<path d="M55 78.5 L58 82.5 L60 79.5 L62 82.5 L65 78.5" fill="'+shirt+'" '+ln(P.shirtS,.8)+'/>';
    s+='<circle cx="60" cy="93" r=".8" fill="#e6c071"/><circle cx="60" cy="98" r=".8" fill="#e6c071"/>';
    /* pita leher navy */
    const rb=P.ribbon;
    s+='<path d="M60 83 C56 80 53.5 81 54 83.5 C54.5 86 57.5 85.5 60 83Z M60 83 C64 80 66.5 81 66 83.5 C65.5 86 62.5 85.5 60 83Z" fill="'+rb+'" '+ln(sh(rb,-0.4),.6)+'/><path d="M59.4 83.5 L57.6 92.5 M60.6 83.5 L62.4 92.5" stroke="'+rb+'" stroke-width="1.1"/><circle cx="60" cy="83" r="1.1" fill="'+(e.tie||sh(rb,-0.2))+'" stroke="'+(e.tie?sh(e.tie,-0.45):'none')+'" stroke-width=".4"/>';
    if(e.stripe)s+='<path d="M58.3 88.5 L57.9 90.5 M61.7 88.5 L62.1 90.5" stroke="'+e.stripe+'" stroke-width="1"/>';
    /* kerah */
    const lapC=lapel||P.jacketS;
    s+='<path d="M53 80 L47 86 L50.5 88.5 L49 91 L58 103 L56 82Z" fill="'+lapC+'" '+ln(INKS,.9)+'/><path d="M67 80 L73 86 L69.5 88.5 L71 91 L62 103 L64 82Z" fill="'+lapC+'" '+ln(INKS,.9)+'/>';
    s+='<path d="M53 80 L47 86 L50.5 88.5 L49 91 L58 103 M67 80 L73 86 L69.5 88.5 L71 91 L62 103" fill="none" stroke="'+pipe+'" stroke-width="1"/>';
    s+='<path d="'+star4(70.5,87.5,2.3,.3)+'" fill="#e8c36a" stroke="#8a6a26" stroke-width=".4"/>';
    if(e.lpin)s+='<circle cx="50.5" cy="86.5" r="1.5" fill="'+e.lpin+'" stroke="'+INKS+'" stroke-width=".5"/>';
    if(e.btn)s+='<circle cx="45" cy="100" r="1.2" fill="'+e.btn+'"/><circle cx="75" cy="100" r="1.2" fill="'+e.btn+'"/>';
    if(e.pen)s+='<rect x="66.5" y="93" width="2" height="7.4" rx=".8" fill="'+e.pen+'" stroke="'+INKS+'" stroke-width=".55"/><rect x="66.2" y="92" width="2.6" height="3.2" rx=".9" fill="'+(e.pcap||sh(e.pen,0.35))+'" stroke="'+INKS+'" stroke-width=".55"/>';
    /* jubah yang disampirkan di bahu */
    s+='<path d="M41 80 C34 83 31 92 30 104 L26 146 C31 148 35 148 39 147 L42 110 L44 90Z" fill="url(#'+U+'coat)" '+ln(INKS)+'/>';
    s+='<path d="M79 80 C86 83 89 92 90 104 L94 146 C89 148 85 148 81 147 L78 110 L76 90Z" fill="url(#'+U+'coat)" '+ln(INKS)+'/>';
    s+='<path d="M39 147 L42 110 L44 90 M81 147 L78 110 L76 90 M26.5 145.5 C31 147.5 35 147.5 39 146.6 M93.5 145.5 C89 147.5 85 147.5 81 146.6" fill="none" stroke="'+pipe+'" stroke-width="1.1"/>';
    s+='<path d="M27 146 L25.5 150.5 L28.5 150.5Z M39 147 L37.6 151.5 L40.6 151.5Z M81 147 L79.6 151.5 L82.6 151.5Z M93 146 L91.5 150.5 L94.5 150.5Z" fill="#e6c071" stroke="#8a6a26" stroke-width=".35"/>';
    s+='<path d="M28 132 Q31 120 31.5 104 M92 132 Q89 120 88.5 104" fill="none" stroke="'+P.coatS+'" stroke-width="1.2" opacity=".7"/>';
  }

  /* ---------- lengan, tangan, properti ---------- */
  const sk=P.skin;
  const sleeve=id==='satya'?P.coat:P.jacket;
  if(id==='satya'){
    /* lengan kiri (layar) menjuntai, tangan kanan (layar) memegang map/laptop */
    s+='<path d="M39 82 C33 87 31 98 31 112 L31.5 119 L38.5 119 L38 108 C38 99 40 92 44 88Z" fill="'+sleeve+'" '+ln(INKS)+'/>';
    s+='<path d="M31.3 117 L38.7 117" stroke="'+pipe+'" stroke-width="1.1"/>';
    s+='<path d="M81 82 C87 87 89 96 89 106 L88.5 112 L81.5 112 L81.5 104 C81 97 79 92 76 88Z" fill="'+sleeve+'" '+ln(INKS)+'/>';
    s+='<path d="M81.3 110.2 L88.7 110.2" stroke="'+pipe+'" stroke-width="1.1"/>';
    /* properti kanan: laptop atau map kulit */
    if(e.lap){s+='<g transform="rotate(6 90 116)"><rect x="83" y="100" width="16" height="23" rx="2" fill="'+e.lap+'" '+ln(sh(e.lap,-0.5),.9)+'/><rect x="84.5" y="101.5" width="13" height="20" rx="1.2" fill="'+sh(e.lap,0.22)+'" opacity=".55"/>'+(e.lglow?'<rect x="83.5" y="120.6" width="15" height="1.6" fill="'+e.lglow+'" filter="url(#'+U+'glow)"/><rect x="83.5" y="120.6" width="15" height="1" fill="'+e.lglow+'"/>':'')+'<circle cx="91" cy="111" r="1.6" fill="'+sh(e.lap,0.45)+'"/></g>';}
    else s+='<g transform="rotate(6 90 116)"><rect x="83" y="101" width="15" height="21" rx="2" fill="'+P.port+'" '+ln('#1b1310',.9)+'/><path d="M83 106 L98 106" stroke="#5a443b" stroke-width="1"/><rect x="89" y="104.5" width="3" height="3" rx=".6" fill="#c9a04a"/></g>';
    s+=hand(85.2,112.6,-10,P,false);
    /* tangan kiri: kosong / ponsel */
    if(e.phone){s+='<rect x="30.5" y="114" width="6.2" height="10.4" rx="1.3" fill="'+e.phone+'" stroke="#111" stroke-width=".7" transform="rotate(-8 33.6 119)"/>'+(e.pglow?'<rect x="31.4" y="115.2" width="4.4" height="7.6" rx=".8" fill="'+e.pglow+'" opacity=".9" transform="rotate(-8 33.6 119)"/>':'<rect x="31.4" y="115.2" width="4.4" height="7.6" rx=".8" fill="#9fc3e6" opacity=".7" transform="rotate(-8 33.6 119)"/>');}
    s+=hand(35,120.4,6,P,true);
    if(e.watch)s+='<rect x="31.6" y="116.4" width="6.8" height="2.6" rx="1" fill="'+e.watch+'" stroke="#222" stroke-width=".5"/><rect x="33.6" y="116" width="2.8" height="3.4" rx=".8" fill="'+sh(e.watch,0.4)+'" stroke="#222" stroke-width=".5"/>';
    if(e.ring)s+='<circle cx="36.8" cy="123.4" r="1.1" fill="none" stroke="'+e.ring+'" stroke-width="1"/><path d="'+star4(39.4,125.6,2,.25)+'" fill="#fff" class="cb-spark"/>';
  } else {
    /* lengan kiri (layar) memeluk tablet di dada, lengan kanan menjuntai */
    s+='<path d="M41 82 C35 86 33 95 34 103 C35 107 39 108 44 106.5 L46.5 102.6 C43 102 40.6 101 40.2 99 C40 93 42 89 45 87Z" fill="'+sleeve+'" '+ln(INKS)+'/>';
    /* tablet (warna cangkang dari slot laptop) */
    const tab=e.lap||P.tab,scr=e.lglow||P.screen;
    s+='<g transform="rotate(-14 52 98)"><rect x="43" y="86" width="17" height="23" rx="2.4" fill="'+tab+'" '+ln(sh(tab,-0.45),.9)+'/><rect x="44.6" y="87.6" width="13.8" height="19.8" rx="1.4" fill="'+scr+'" opacity=".95"/>'+(e.lglow?'<rect x="44.6" y="87.6" width="13.8" height="19.8" rx="1.4" fill="'+scr+'" opacity=".6" filter="url(#'+U+'glow)"/>':'')+'<path d="M46.5 92 L55 92 M46.5 95 L53 95 M46.5 98 L56 98" stroke="'+sh(scr,-0.35)+'" stroke-width=".8"/></g>';
    s+='<path d="M41.6 101.4 L47.4 102.4 L46 107.6 L40.4 106.8Z" fill="'+P.cuff+'" '+ln(P.cuffS,.8)+'/>';
    s+=hand(49.6,104.2,-70,P,false);
    if(e.ring)s+='<circle cx="50.8" cy="106.6" r="1" fill="none" stroke="'+e.ring+'" stroke-width=".9"/><path d="'+star4(53.4,108.6,1.9,.25)+'" fill="#fff" class="cb-spark"/>';
    s+='<path d="M79 82 C85 87 87 96 87 106 L87 111 L80.6 111 L80.6 104 C80.4 97 78.6 92 75.6 88Z" fill="'+sleeve+'" '+ln(INKS)+'/>';
    s+='<path d="M80.4 106 L87.2 106 L87.6 111.5 L80 111.5Z" fill="'+P.cuff+'" '+ln(P.cuffS,.8)+'/>';
    if(e.phone){s+='<rect x="81.4" y="112" width="6.2" height="10.4" rx="1.3" fill="'+e.phone+'" stroke="#111" stroke-width=".7" transform="rotate(8 84.5 117)"/><rect x="82.3" y="113.2" width="4.4" height="7.6" rx=".8" fill="'+(e.pglow||'#9fc3e6')+'" opacity=".85" transform="rotate(8 84.5 117)"/>';}
    s+=hand(83.8,114.2,-4,P,false);
    if(e.watch)s+='<rect x="80.4" y="108.8" width="7" height="2.6" rx="1" fill="'+e.watch+'" stroke="#222" stroke-width=".5"/><rect x="82.5" y="108.4" width="2.8" height="3.4" rx=".8" fill="'+sh(e.watch,0.4)+'" stroke="#222" stroke-width=".5"/>';
  }
  if(e.ransel)s+='<path d="M47 82 L45 113 M73 82 L75 113" stroke="'+sh(e.bag,-0.3)+'" stroke-width="2.8"/>';

  /* ---------- leher & kepala ---------- */
  s+='<path d="M55.5 70 L64.5 70 L64.5 80 Q60 82 55.5 80Z" fill="'+P.skin+'" '+ln(P.skinL,.8)+'/><path d="M55.5 74 Q60 77 64.5 74 L64.5 77 Q60 80 55.5 77Z" fill="'+P.skinS+'"/>';
  /* telinga */
  s+='<ellipse cx="35.4" cy="51" rx="3.2" ry="5" fill="'+P.skin+'" '+ln(P.skinL,.8)+'/><ellipse cx="84.6" cy="51" rx="3.2" ry="5" fill="'+P.skin+'" '+ln(P.skinL,.8)+'/>';
  /* wajah */
  s+='<path d="M36 44 C36 29 47 21 60 21 C73 21 84 29 84 44 C84 58 76 69 60 73 C44 69 36 58 36 44Z" fill="url(#'+U+'face)" '+ln(P.skinL,1)+'/>';
  /* bayangan poni di dahi */
  s+='<path d="M37 40 C44 46 52 44 60 42 C68 44 76 46 83 40 L83 36 L37 36Z" fill="'+P.skinS+'" opacity=".75"/>';
  /* ---------- mata ---------- */
  const happy=ex==='happy',ang=ex==='angry',sad=ex==='sad',shock=ex==='shock',think=ex==='think';
  const eye=(cx,flip)=>{let t='';
    if(happy){return '<path d="M'+(cx-5)+' 54 Q'+cx+' 47.5 '+(cx+5)+' 54" fill="none" stroke="#2a1410" stroke-width="2.1" stroke-linecap="round"/>';}
    const sat=id==='satya';const top=ang?50:(sad?50.5:(sat?49.4:48.6)),h=ang?8.6:(shock?11.6:(sat?10:11));
    t+='<path d="M'+(cx-5.4)+' '+(top+2)+' C'+(cx-4)+' '+(top-0.6)+' '+(cx+4)+' '+(top-0.6)+' '+(cx+5.4)+' '+(top+2)+' L'+(cx+5)+' '+(top+h-2)+' C'+(cx+3)+' '+(top+h+0.6)+' '+(cx-3)+' '+(top+h+0.6)+' '+(cx-5)+' '+(top+h-2)+'Z" fill="#fff"/>';
    const ir=shock?2.8:(sat?3.9:4.3),iry=shock?3.6:(sat?4.8:5.4),icy=top+h/2+0.6,icx=cx+(think?1.6:0)*(flip?1:1);
    t+='<ellipse cx="'+icx+'" cy="'+icy+'" rx="'+ir+'" ry="'+iry+'" fill="url(#'+U+'iris)"/>';
    t+='<ellipse cx="'+icx+'" cy="'+(icy+0.6)+'" rx="'+(ir*0.48)+'" ry="'+(iry*0.5)+'" fill="#24110a"/>';
    t+='<ellipse cx="'+(icx+1.4)+'" cy="'+(icy-2)+'" rx="1.5" ry="1.9" fill="#fff"/><circle cx="'+(icx-1.6)+'" cy="'+(icy+2.6)+'" r=".8" fill="#fff" opacity=".9"/>';
    /* garis bulu mata atas */
    const o1=flip?1:-1;
    t+='<path d="M'+(cx-5.8)+' '+(top+2.4)+' C'+(cx-4)+' '+(top-1.2)+' '+(cx+4)+' '+(top-1.2)+' '+(cx+5.8)+' '+(top+2.4)+'" fill="none" stroke="#2a1410" stroke-width="2" stroke-linecap="round"/>';
    t+='<path d="M'+(cx+o1*5.6)+' '+(top+2.2)+' L'+(cx+o1*7.2)+' '+(top+0.8)+'" stroke="#2a1410" stroke-width="1.3" stroke-linecap="round"/>';
    if(id==='aruna')t+='<path d="M'+(cx+o1*5.4)+' '+(top+3.6)+' L'+(cx+o1*7)+' '+(top+3.2)+'" stroke="#2a1410" stroke-width="1" stroke-linecap="round"/>';
    t+='<path d="M'+(cx-3)+' '+(top+h+0.3)+' Q'+cx+' '+(top+h+1.1)+' '+(cx+3)+' '+(top+h+0.3)+'" stroke="#9a5a48" stroke-width=".8" fill="none" opacity=".8"/>';
    return t;};
  s+=eye(49.5,false)+eye(70.5,true);
  /* alis */
  const bc2=id==='satya'?'#1d2436':sh(P.hairS,-0.15);
  const brow=ang?['M44 44.5 L54 47','M76 44.5 L66 47']:sad?['M44.5 46 Q50 43.5 54.5 43.8','M75.5 46 Q70 43.5 65.5 43.8']:think?['M44.5 44 Q50 42 54.5 43.5','M65.5 42.5 Q70.5 40 75.5 42']:['M44.5 44.6 Q49.5 42.6 54.5 44','M65.5 44 Q70.5 42.6 75.5 44.6'];
  s+='<path d="'+brow[0]+'" stroke="'+bc2+'" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="'+brow[1]+'" stroke="'+bc2+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  /* pipi, hidung, mulut */
  s+='<ellipse cx="44" cy="61.5" rx="4" ry="1.9" fill="#ff8f8f" opacity="'+(id==='aruna'?.45:.28)+'"/><ellipse cx="76" cy="61.5" rx="4" ry="1.9" fill="#ff8f8f" opacity="'+(id==='aruna'?.45:.28)+'"/>';
  if(id==='aruna')s+='<path d="M41.5 61 L43 59.6 M44.5 61 L46 59.6 M74 61 L75.5 59.6 M77 61 L78.5 59.6" stroke="#f08a8a" stroke-width=".6" opacity=".7"/>';
  s+='<path d="M60.2 59.6 L59.4 61.4" stroke="#c98b78" stroke-width=".9" stroke-linecap="round"/>';
  const MO={neutral:'M57.5 66 Q60 67 62.5 66',smile:'M56.5 65.4 Q60 68.6 63.5 65.4',happy:'M56 64.8 Q60 70 64 64.8',sad:'M57 67.4 Q60 65 63 67.4',angry:'M57 67 Q60 65.4 63 67',think:'M57.5 66.4 L62 65.8',smirk:'M57 66.2 Q61 67.6 63.4 64.6'};
  if(ex==='talk'||ex==='shock')s+='<path d="M57.4 65 Q60 64.2 62.6 65 Q62.4 69 60 69.2 Q57.6 69 57.4 65Z" fill="#a2413f" stroke="#5a1f1f" stroke-width=".8"/><path d="M58.4 67.8 Q60 66.8 61.6 67.8 Q60.8 69 60 69 Q59.2 69 58.4 67.8Z" fill="#f08b8b"/>';
  else if(ex==='happy')s+='<path d="M56 64.8 Q60 70.4 64 64.8 Q60 66 56 64.8Z" fill="#a2413f" stroke="#5a1f1f" stroke-width=".8" stroke-linejoin="round"/>';
  else s+='<path d="'+(MO[ex]||MO.neutral)+'" stroke="#6b2a26" stroke-width="1.2" fill="none" stroke-linecap="round"/>';

  /* ---------- rambut depan ---------- */
  if(id==='satya'){
    /* massa atas dengan poni berlapis (menyamping ke kanan layar) */
    s+='<path d="M34 48 C31 28 42 12 60 11 C79 12 90 28 86 48 Q86 53 84.5 58 Q83.4 50 82 44.5 Q81.2 48 79.8 50 Q78.2 45 76.6 42 Q75.6 47 73.4 51 Q71.6 45 68.8 40.5 Q67.6 45 65.6 49.5 Q64 45 61.6 41.2 Q61.2 49 59.4 57.5 Q57.6 49 55 40.6 Q53.8 45.5 51.6 49.8 Q50.2 44.6 48.2 41.4 Q47.2 46.6 44.8 51 Q43.4 46.4 41.4 43.6 Q40.2 50.6 38.6 57.6 Q37.4 52 35.4 50Z" fill="url(#'+U+'hair)" '+ln(P.hairS,1.1)+'/>';
    /* helai emas khas: satu helai poni */
    s+='<path d="M68.6 21 C70.6 28 71.4 35 72 41 Q72.8 46 73.4 50.6 Q74.4 45.4 73.8 40.6 C73.2 34 71.8 27 69.6 21.2Z" fill="'+P.streak+'" stroke="'+sh(P.streak,-0.35)+'" stroke-width=".45" opacity=".95"/>';
    /* garis helai */
    s+='<path d="M44.8 51 C45.4 42 46.6 34 49 26 M51.6 49.8 C52 40 53 32 55 24 M59.4 57.5 C59.6 44 59.6 32 60.4 22 M65.6 49.5 C65.4 40 65 32 64 24 M79.8 50 C79.6 42 78.4 34 76 27" stroke="'+P.hairS+'" stroke-width=".85" fill="none" opacity=".85"/>';
    /* kilau cincin */
    s+='<path d="M42 27 Q50 20 60 19.4 Q70 20 77 26" stroke="'+P.hairL+'" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/><path d="M45.6 31 Q52 26.6 58 26 M63 26 Q69 26.6 74 30" stroke="'+P.hairL+'" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".55"/>';
    /* ahoge */
    s+='<path d="M58.6 12.4 C55 4 61.6 0.6 67 3 C62 3.4 60 6.4 61.4 12Z" fill="'+P.hair+'" '+ln(P.hairS,.9)+'/>';
  } else {
    /* rambut samping yang jatuh ke depan bahu */
    s+='<path d="M36.6 46 C33.4 58 35 68 33.4 78 C32 86 34.6 92 32.4 100 C31.6 103 30.4 105 29 106.6 C34 105 37 101 37.6 95 C38.2 88 36.6 82 38 75 C39.4 66 38.6 56 40.6 48Z" fill="url(#'+U+'hair)" '+ln(P.hairS,.9)+'/>';
    s+='<path d="M83.4 46 C86.6 58 85 68 86.6 78 C88 86 85.4 92 87.6 100 C88.4 103 89.6 105 91 106.6 C86 105 83 101 82.4 95 C81.8 88 83.4 82 82 75 C80.6 66 81.4 56 79.4 48Z" fill="url(#'+U+'hair)" '+ln(P.hairS,.9)+'/>';
    /* massa atas + poni menyamping (ke kanan layar) */
    s+='<path d="M34 46 C31 25 44 10 61 10 C78 10 90 25 86 46 Q86.6 54 85.2 61 Q83.6 52 81.4 46.6 Q80.8 50 79.6 52.4 Q78.2 45 75.4 40 Q75 44.6 73.4 48 Q71.6 41.6 68.2 37.4 Q67.8 42.6 66.2 48.4 Q64 41.2 60.6 37 Q59.8 43 57.8 49 Q56.6 42 53.6 37.6 Q52.8 42.6 50.6 48.6 Q49.2 42.6 46.8 39 Q45.6 44 43.4 50.4 Q42 45.4 40.2 43 Q39.2 51 38.6 60.6 Q37 53 35.4 49Z" fill="url(#'+U+'hair)" '+ln(P.hairS,1.1)+'/>';
    s+='<path d="M43.4 50.4 C44.6 42 47 35 51 28 M50.6 48.6 C52 40 55 33 59 27 M57.8 49 C59.6 41 62.6 33 67 27 M66.2 48.4 C68 41 70.4 35 74 30 M73.4 48 C75.6 42 77.6 37 80 33" stroke="'+P.hairS+'" stroke-width=".8" fill="none" opacity=".75"/>';
    s+='<path d="M42 24 Q51 16 63 16.4 Q72 17.6 78 23" stroke="'+P.hairL+'" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M45 28.6 Q51 24.6 57 24.4 M65 24.6 Q71 25.6 75 29" stroke="'+P.hairL+'" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".6"/>';
    /* sanggul + pita navy + jepit bintang */
    s+='<circle cx="71" cy="12.6" r="6" fill="'+P.hair+'" '+ln(P.hairS,1)+'/><path d="M66.6 11 Q71 7.4 75.4 11 M67 14.6 Q71 11.6 75 14.6" stroke="'+P.hairS+'" stroke-width=".8" fill="none"/>';
    s+='<path d="M77 17 C81 12 86 13 85 17 C84.4 20 80 20 77 17Z M77 17 C79 21 78 25 75 24 C72.6 23 74 19 77 17Z" fill="'+P.ribbon+'" '+ln(sh(P.ribbon,-0.4),.7)+'/><circle cx="77" cy="17" r="1.3" fill="'+sh(P.ribbon,-0.25)+'"/>';
    s+='<path d="M78 18 C84 26 86 34 88 44 L86 45 C84.6 36 82 28 77.4 19.4Z M77 18.4 C80 28 80 36 81.6 46 L79.6 46.4 C78.4 37 77.6 29 76.2 19.2Z" fill="'+P.ribbon+'" '+ln(sh(P.ribbon,-0.4),.5)+'/>';
    s+='<path d="M66 7 L57.5 3" stroke="#d6b469" stroke-width="1.2" stroke-linecap="round"/><path d="'+star4(56.5,2.8,2.6,.3)+'" fill="#f0cf7a" stroke="#8a6a26" stroke-width=".4"/>';
    /* ahoge */
    s+='<path d="M56 12 C52 4 58 0 63 2 C58 3 56.6 6 58 11.5Z" fill="'+P.hair+'" '+ln(P.hairS,.9)+'/>';
  }

  /* ---------- kacamata ---------- */
  if(e.gl){s+='<g fill="'+(e.tint||'rgba(210,235,255,.14)')+'" stroke="'+e.gl+'" stroke-width="1.5"><rect x="42.6" y="46.6" width="13.8" height="11.4" rx="3.6"/><rect x="63.6" y="46.6" width="13.8" height="11.4" rx="3.6"/></g><path d="M56.4 51 Q60 49.4 63.6 51 M42.6 50.4 L37.6 49.4 M77.4 50.4 L82.4 49.4" stroke="'+e.gl+'" stroke-width="1.3" fill="none"/><path d="M45 48.8 L48 48.8 M66 48.8 L69 48.8" stroke="#fff" stroke-width=".9" opacity=".7" stroke-linecap="round"/>';}
  s+='</g>';

  /* ---------- parfum (kilau) & pusaka ---------- */
  if(e.spark)s+='<g fill="'+e.spark+'" class="cb-spark">'+[[20,40,3.4],[100,30,3],[104,74,2.6],[16,78,2.4],[24,20,2]].slice(0,e.sn||3).map(a=>'<path d="'+star4(a[0],a[1],a[2],.25)+'"/>').join('')+'</g>';
  if(e.relic)s+=relic(e.relic,e.relicC,101,58,U);
  return '<svg viewBox="0 0 120 172" class="chibi chibi-hero" xmlns="http://www.w3.org/2000/svg"><defs>'+defs+'</defs>'+s+'</svg>';
}
function mixW(h,a){return sh(h,a);}
function hand(x,y,r,P,flip){const f=flip?-1:1;return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+f+' 1)"><path d="M-3.3 -3 C-3.9 0.8 -2.8 4.3 0 4.5 C2.8 4.5 3.9 1.4 3.4 -3Z" fill="'+P.skin+'" stroke="'+P.skinL+'" stroke-width=".8" stroke-linejoin="round"/><path d="M3.3 -0.8 C4.9 0 5 1.8 3.6 2.6" fill="'+P.skin+'" stroke="'+P.skinL+'" stroke-width=".7"/><path d="M-1.2 2.6 L-1.1 4 M0.8 2.8 L0.9 4.2" stroke="'+P.skinS+'" stroke-width=".6"/></g>';}
function relic(k,c,x,y,U){const T=b=>'<g transform="translate('+x+' '+y+')"><circle r="10" fill="'+(c||'#ff7ad9')+'" opacity=".18"/><circle r="10" fill="none" stroke="'+(c||'#ff7ad9')+'" stroke-width=".9" opacity=".6" class="cb-spark"/>'+b+'</g>';
  if(k==='coffee')return T('<path d="M-5 -5 L5 -5 L4 6 L-4 6Z" fill="#f3efe6" stroke="#5a3a24" stroke-width=".8"/><rect x="-4.4" y="-4" width="8.8" height="3" fill="#7c4a1e"/><path d="M-2 -8 Q0 -11 2 -8" stroke="#e5e7eb" stroke-width="1" fill="none"/>');
  if(k==='book')return T('<rect x="-6" y="-7" width="12" height="14" rx="1.5" fill="#8a3b12" stroke="#3a1606" stroke-width=".8"/><rect x="-4.6" y="-5.6" width="9.2" height="11.2" rx="1" fill="none" stroke="#f0cf7a" stroke-width=".8"/><path d="'+star4(0,0,3,.3)+'" fill="#f0cf7a"/>');
  if(k==='medal')return T('<path d="M-4 -9 L0 -2 L4 -9Z" fill="#b91c1c"/><circle cx="0" cy="2" r="5.6" fill="#f2c94c" stroke="#8a6a26" stroke-width=".8"/><path d="'+star4(0,2,3.4,.3)+'" fill="#fff6c8"/>');
  return T('<circle r="5" fill="'+(c||'#c084fc')+'" stroke="#fff" stroke-width=".6"/>');}
root.chibiHero=chibiHero;
})(typeof window!=='undefined'?window:globalThis);
