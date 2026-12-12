/* Ledger & Legacy v6.0 — pemuat mesin game.
   Meniru build.py prototipe: isi tiap <script type="application/json" id="pack-…"> dari data/packs/*.json,
   lalu jalankan art.js sebagai satu skrip dan SEMUA engine/game_*.js digabung berurutan sebagai satu skrip
   (urutan penting: berkas yang lebih baru membungkus fungsi berkas sebelumnya).
   Jangan mengubah urutan, jangan memecah menjadi <script> terpisah, jangan mengubahnya menjadi ES module
   tanpa memindahkan seluruh mesin sekaligus. */
(function(){
  'use strict';
  var PACKS=[['pack-core','pack_core_v1.json'],['pack-core2','pack_core2_v2.json'],['pack-core3','pack_core3_v3.json'],
    ['pack-core31','pack_core31_v31.json'],['pack-core32','pack_core32_v32.json'],['pack-core33','pack_core33_v33.json'],
    ['pack-core34','pack_core34_v34.json'],['pack-core35','pack_core35_v35.json'],['pack-core40','pack_core40_v40.json'],
    ['pack-core50','pack_core50_v50.json'],['pack-core60','pack_core60_v60.json'],['uu-teks60','uu_teks60.json']];
  var ART='art.js';
  var ENGINE=['game_core.js','game_ui.js','game_v3.js','game_v31.js','game_v32.js','game_v33.js','game_v33_quest.js','game_v34_art.js','game_v34.js','game_v34_court.js','game_v34_mapapa.js','game_v34_misc.js','game_v35_biz.js','game_v35_biz2.js','game_v35_proj.js','game_v35_prof.js','game_v35_chars.js','game_v35_bd.js','game_v35_job.js','game_v35_anim.js','game_v35_misc.js','game_v40_core.js','game_v40_law.js','game_v40_edu.js','game_v40_gear.js','game_v40_home.js','game_v40_anim.js','game_v40_sim.js','game_v50_core.js','game_v50_mobile.js','game_v50_ui.js','game_v50_jobs.js','game_v50_proj.js','game_v50_edu.js','game_v50_shop.js','game_v60_core.js','game_v60_disp.js','game_v60_edu.js','game_v603.js','game_boot.js'];
  window.LL_ENGINE_FILES=[ART].concat(ENGINE);
  // AIS-A1r: lepas slot antrean sebelum menunggu retry agar 6 error 429 serentak tidak deadlock
  var _q=[],_act=0,_MAX_CON=6;
  function _pump(){while(_act<_MAX_CON&&_q.length){var j=_q.shift();_act++;var done=function(){_act--;_pump();};j().then(done,done);}}
  function _runQ(fn){return new Promise(function(res,rej){_q.push(function(){return fn().then(res,rej);});_pump();});}
  function _waitMs(ms){return new Promise(function(ok){setTimeout(ok,ms);});}
  function get(u,tries){
    tries=tries||0;
    return _runQ(function(){
      return fetch(u,{cache:'no-cache'}).then(function(r){
        if((r.status===429||r.status===502||r.status===503||r.status===504)&&tries<5){
          var ra=parseInt(r.headers&&r.headers.get('Retry-After'),10);
          var wait=(!isNaN(ra)&&ra>0?ra*1000:350*Math.pow(2,tries))+Math.floor(Math.random()*160);
          return {__retry:wait};
        }
        if(!r.ok)throw new Error(u+' → HTTP '+r.status);
        return r.text().then(function(txt){return {__ok:txt};});
      },function(err){
        if(tries<4){
          return {__retry:350*Math.pow(2,tries)+Math.floor(Math.random()*160)};
        }
        throw err;
      });
    }).then(function(res){
      if(res&&res.__retry!=null){
        return _waitMs(res.__retry).then(function(){return get(u,tries+1);});
      }
      return res.__ok;
    });
  }
  function run(code,name){var s=document.createElement('script');s.textContent=code+'\n//# sourceURL='+name;document.body.appendChild(s);}
  function fail(e){console.error(e);var d=document.createElement('pre');d.style.cssText='position:fixed;inset:0;z-index:99999;margin:0;padding:16px;background:#1b1020;color:#ffd7d7;font:13px/1.5 monospace;white-space:pre-wrap;overflow:auto';d.textContent='Gagal memuat game:\n'+(e&&e.stack||e);document.body.appendChild(d);}
  Promise.all(PACKS.map(function(p){return get('data/packs/'+p[1]).then(function(txt){
      var el=document.getElementById(p[0]);if(!el){el=document.createElement('script');el.type='application/json';el.id=p[0];document.head.appendChild(el);}
      el.textContent=txt;});}))
  .then(function(){return Promise.all([get('engine/'+ART)].concat(ENGINE.map(function(f){return get('engine/'+f);})));})
  .then(function(src){
      run(src[0],'engine/'+ART);
      var all=ENGINE.map(function(f,i){return '/* ==================== engine/'+f+' ==================== */\n'+src[i+1];}).join('\n');
      run(all,'ledger-engine.js');
      window.dispatchEvent(new Event('ll-engine-ready'));
      if(/[?&]parity\b/.test(location.search)||/parity/.test(location.hash)) setTimeout(showParity,600);
      window.addEventListener('keydown',function(e){if(e.ctrlKey&&e.shiftKey&&(e.key==='P'||e.key==='p')){e.preventDefault();showParity();}});
  }).catch(fail);

  /* ---------- PARITY: jumlah isi game wajib >= data/parity.json ---------- */
  function sz(v){if(v==null)return 0;if(Array.isArray(v))return v.length;if(v instanceof Map||v instanceof Set)return v.size;if(typeof v==='object')return Object.keys(v).length;return 0;}
  function val(name){try{return (0,eval)(name);}catch(e){return undefined;}}
  var COUNTERS={
    SIMS_ITEMS:function(){var s=val('SIMS');return s?s.reduce(function(a,g){return a+(g.items||[]).length;},0):0;},
    CAMPUS_ALL:function(){var c=val('CAMPUS');return c?Object.keys(c).reduce(function(a,k){return a+(c[k]||[]).length;},0):0;},
    UU60_PASAL:function(){var u=val('UU60');return u&&u.laws?u.laws.reduce(function(a,l){return a+(l.ps||[]).length;},0):0;},
    ITEMS_EQUIP:function(){var m=val('ITEMS');var n=0;if(m)m.forEach(function(x){if(x.kind==='equip')n++;});return n;},
    MYTHIC_SLOTS:function(){var m=val('ITEMS'),sl=val('SLOTS');if(!m||!sl)return 0;var has={};m.forEach(function(x){if(x.kind==='equip'&&x.r==='mythic')has[x.slot]=1;});return sl.filter(function(s){return has[s[0]];}).length;}
  };
  function ensureRegistry(){var T=window.__T;if(!T||sz(val('FACTS'))>0)return;var keep=T.S;
    try{if(!keep)T.S=T.newGame({name:'_parity',g:'m',look:{g:'m'}});T.buildRegistry();}catch(e){console.warn('buildRegistry gagal',e);}finally{T.S=keep;}}
  window.__showParity=function(){showParity();};
  window.__parity=function(target){ensureRegistry();
    var out=[];(target||[]).forEach(function(t){var n=COUNTERS[t.k]?COUNTERS[t.k]():sz(val(t.k));out.push({k:t.k,label:t.label,min:t.min,now:n,ok:n>=t.min});});
    return out;};
  window.__parityCounts=function(){ensureRegistry();var o={};['FACTS','TEMPLATES','CASES','ICS','SPECIALS','NPC','QUESTS','EVENTS','ITEMS','SLOTS','RAR_ORDER','TROPHIES','PROGRAMS','CERT_PROGS','CERT_NAME','EXAMS','SYLLABUS','SUBJ','SKILLS','DISPUTES','LIB','REGS','JOBS','RANKS','HOMES','VEH','OWN_OFF','BIZ_T','SOFT50','CHAINS','TRACKS','STAT8','TRAITS','LOC_BG','SIDE','NEWS','TPL','ORG50'].forEach(function(k){o[k]=sz(val(k));});Object.keys(COUNTERS).forEach(function(k){o[k]=COUNTERS[k]();});return o;};
  function showParity(){
    get('data/parity.json').then(JSON.parse).then(function(P){
      var r=window.__parity(P.items),bad=r.filter(function(x){return !x.ok;}).length;
      var h='<div style="position:fixed;inset:0;z-index:99999;overflow:auto;background:rgba(10,12,24,.96);color:#eef;font:14px/1.45 system-ui;padding:16px">'+
        '<h2 style="margin:0 0 8px">Cek kelengkapan isi (parity) — '+(bad?'<span style="color:#ff8a8a">'+bad+' KURANG</span>':'<span style="color:#8dffb0">SEMUA LENGKAP</span>')+'</h2>'+
        '<p style="margin:0 0 12px;opacity:.8">Target dari data/parity.json (prototipe v'+P.version+'). Angka "sekarang" dihitung dari isi game yang sedang berjalan.</p>'+
        '<table style="border-collapse:collapse;width:100%;max-width:820px">'+'<tr><th align=left>Isi</th><th align=right>Target min.</th><th align=right>Sekarang</th><th></th></tr>'+
        r.map(function(x){return '<tr style="border-top:1px solid #334"><td>'+x.label+' <span style="opacity:.5">('+x.k+')</span></td><td align=right>'+x.min+'</td><td align=right>'+x.now+'</td><td>'+(x.ok?'✅':'❌')+'</td></tr>';}).join('')+
        '</table><p><button onclick="this.closest(\'div\').remove()" style="margin-top:12px;padding:10px 16px;font:inherit">Tutup</button></p></div>';
      var d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d.firstChild);
      console.log('PARITY',bad?'KURANG '+bad:'OK',r);
    }).catch(function(e){console.warn('Parity tidak bisa dicek:',e);});}
})();
