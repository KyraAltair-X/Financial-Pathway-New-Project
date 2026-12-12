/* ================= TaxPro Story v3.1 — generator kasus & soal ================= */
const TEMPLATES=new Map();
const MEETINGS={C:8,B:10,A:12,S:16,SS:20},EXAM_N=50,UKP_SEC=108;
/* ---- evaluator ekspresi aman (tanpa eval) ---- */
const EXF={min:Math.min,max:Math.max,abs:Math.abs,floor:Math.floor,ceil:Math.ceil,pow:Math.pow,sqrt:Math.sqrt,
  round:(x,d)=>{const m=Math.pow(10,d||0);return Math.round(x*m)/m;},
  fl1000:x=>Math.floor(x/1000)*1000,r1000:x=>Math.round(x/1000)*1000,r100:x=>Math.round(x/100)*100,
  clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),pph17:x=>pph17(Math.max(0,x)),
  ptkp:(k,t,g)=>54e6+(k?4.5e6:0)+Math.min(3,t||0)*4.5e6+(g?54e6:0),fmtrp:x=>fmtv(x,'rp'),fmtpct:x=>fmtv(x,'pct'),fmtn:x=>fmtv(x,'n')};
const EXC=new Map();
function exprCompile(src){if(EXC.has(src))return EXC.get(src);
  const re=/\s*("[^"]*"|\d+(?:\.\d+)?(?:e[+-]?\d+)?|[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*|&&|\|\||<=|>=|==|!=|[-+*/%^()<>?:,!])/y;
  const tk=[];let m;re.lastIndex=0;while(re.lastIndex<src.length){const at=re.lastIndex;m=re.exec(src);if(!m){if(/^\s*$/.test(src.slice(at)))break;throw Error('Ekspresi tidak valid: '+src);}tk.push(m[1]);}
  let p=0;const peek=()=>tk[p],eat=t=>{if(tk[p]!==t)throw Error('Butuh '+t+' di '+src);p++;};
  const tern=()=>{const c=or();if(peek()==='?'){p++;const a=tern();eat(':');const b=tern();return e=>c(e)?a(e):b(e);}return c;};
  const bin=(next,ops)=>()=>{let l=next();while(ops[peek()]){const f=ops[tk[p++]],a=l,b=next();l=e=>f(a(e),b(e));}return l;};
  const pw=()=>{const b=un();if(peek()==='^'){p++;const x=pw();return e=>Math.pow(b(e),x(e));}return b;};
  const un=()=>{if(peek()==='-'){p++;const a=un();return e=>-a(e);}if(peek()==='!'){p++;const a=un();return e=>!a(e);}return prim();};
  const mul=bin(pw,{'*':(a,b)=>a*b,'/':(a,b)=>a/b,'%':(a,b)=>a%b}),add=bin(mul,{'+':(a,b)=>a+b,'-':(a,b)=>a-b}),
    cmp=bin(add,{'<':(a,b)=>a<b,'>':(a,b)=>a>b,'<=':(a,b)=>a<=b,'>=':(a,b)=>a>=b}),eq=bin(cmp,{'==':(a,b)=>a==b,'!=':(a,b)=>a!=b}),
    and=bin(eq,{'&&':(a,b)=>a&&b}),or=bin(and,{'||':(a,b)=>a||b});
  function prim(){const t=tk[p++];if(t==='('){const a=tern();eat(')');return a;}if(t==null)throw Error('Ekspresi terpotong: '+src);
    if(t[0]==='"'){const v=t.slice(1,-1);return()=>v;}if(/^\d/.test(t)){const v=+t;return()=>v;}if(t==='true')return()=>true;if(t==='false')return()=>false;
    if(peek()==='('&&EXF[t]){p++;const args=[];if(peek()!==')'){args.push(tern());while(peek()===','){p++;args.push(tern());}}eat(')');const f=EXF[t];return e=>f(...args.map(a=>a(e)));}
    if(/^[A-Za-z_]/.test(t)){const path=t.split('.');return e=>{let v=e;for(const k of path){v=v==null?undefined:v[k];}if(v===undefined)throw Error('Variabel tidak dikenal: '+t);return v;};}
    throw Error('Token tidak dikenal: '+t);}
  const f=tern();if(p<tk.length)throw Error('Sisa token di '+src);EXC.set(src,f);return f;}
const ev=(src,env)=>exprCompile(String(src))(env);
/* ---- format ---- */
const idn=n=>Math.round(n).toLocaleString('id-ID');
function fmtv(v,f){if(typeof v!=='number')return String(v);
  switch(f){case'rp':return(v<0?'−':'')+'Rp'+idn(Math.abs(v));case'pct':return(Math.round(v*10000)/100).toString().replace('.',',')+'%';case'jt':return'Rp'+(Math.round(v/1e4)/100).toString().replace('.',',')+' juta';
    case'm':return'Rp'+(Math.round(v/1e7)/100).toString().replace('.',',')+' miliar';case'd2':return(Math.round(v*100)/100).toString().replace('.',',');case'x':return(Math.round(v*100)/100).toString().replace('.',',')+'×';default:return Number.isInteger(v)?idn(v):(Math.round(v*100)/100).toString().replace('.',',');}}
function fillT(s,env){let out=String(s==null?'':s);for(let pass=0;pass<3&&/\{[^{}]+\}/.test(out);pass++)out=out.replace(/\{([^{}]+?)(?:\|(rp|pct|jt|m|d2|x|n))?\}/g,(m0,body,f)=>{const v=ev(body.trim(),env);return fmtv(v,f);});return out;}
/* ---- RNG & nama ---- */
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const CITY=['Jakarta','Surabaya','Bandung','Medan','Semarang','Makassar','Balikpapan','Denpasar','Palembang','Batam','Yogyakarta','Pekanbaru','Manado','Pontianak','Samarinda','Kupang'];
const SECT=['Manufaktur','Distribusi','Jasa','Ritel','Konstruksi','Teknologi','Perkebunan','Logistik','Kesehatan','Pendidikan','Properti','Pertambangan','Media','Agribisnis','Otomotif','Farmasi','Perhotelan','Energi'];
const GOVU=['Dinas Pekerjaan Umum','Dinas Pendidikan','Dinas Kesehatan','Satuan Kerja Jalan Nasional','Badan Kepegawaian','Dinas Perhubungan','Sekretariat Daerah','Balai Wilayah Sungai'];
const BUMN1=['Nusa','Karya','Bina','Energi','Pelabuhan','Sarana','Graha','Tirta','Daya','Angkasa'],BUMN2=['Persada','Utama','Nusantara','Raya','Mandiri','Abadi','Prima','Sejahtera'];
function genNames(r){const pk=a=>a[Math.floor(r()*a.length)];const co=()=>pk(['PT','PT','PT','CV'])+' '+pk(CO1)+' '+pk(CO2);const pn=()=>{const g=r()<.5;return{g:g?'m':'f',n:(g?'Pak ':'Bu ')+pk(g?NAMES_M:NAMES_F)};};
  const uq=(f,seen)=>{let v=f();for(let i=0;i<12&&seen.has(v.n||v);i++)v=f();seen.add(v.n||v);return v;};const sc=new Set(),sp=new Set();const p1=uq(pn,sp),p2=uq(pn,sp);let f1=pk(FOR),f2=pk(FOR);for(let i=0;i<8&&f2===f1;i++)f2=pk(FOR);
  return{V:uq(co,sc),V2:uq(co,sc),V3:uq(co,sc),V4:uq(co,sc),P:p1.n,P2:p2.n,PG:p1.g,F:f1,F2:f2,CITY:pk(CITY),MONTH:pk(MONTHS),YEAR:2025+Math.floor(r()*2),SECTOR:pk(SECT),
    GOV:pk(GOVU)+' '+(r()<.5?'Kota ':'Kabupaten ')+pk(CITY),BUMN:'PT '+pk(BUMN1)+' '+pk(BUMN2)+' (Persero)',NAME:p1.n.replace(/^(Pak|Bu) /,'')};}
/* ---- registri ---- */
function buildV31(){TEMPLATES.clear();const ord=[CORE,CORE2,CORE3,CORE31,CORE32,CORE33,CORE34,CORE35,CORE40,CORE50,CORE60,...(S&&S.packs||[])].filter(Boolean);
  for(const p of ord){(p.templates||[]).forEach(t=>TEMPLATES.set(t.id,t));}}
const TGRADE_TIER={C:1,B:2,A:3,S:5,SS:7};
/* ---- instansiasi template → kasus ---- */
function genCase(tpl,seed){if(typeof tpl==='string')tpl=TEMPLATES.get(tpl);if(!tpl)return null;seed=seed==null?Math.floor(Math.random()*2147483647):seed;
  const cl=tpl.cl||'b';
  for(let attempt=0;attempt<25;attempt++){const r=mulberry(seed+attempt*7919);const env=genNames(r);env.r=r;
    const client=cl==='op'?{name:env.P,kind:'Orang pribadi',sector:env.SECTOR,g:env.PG}:cl==='gov'?{name:env.GOV,kind:'Instansi pemerintah',sector:'Pemerintahan'}:cl==='bumn'?{name:env.BUMN,kind:'BUMN',sector:env.SECTOR}:cl==='lnt'?{name:env.F+' Holdings Ltd.',kind:'WP luar negeri',sector:env.SECTOR}:{name:env.V,kind:'Badan',sector:env.SECTOR};
    env.CLIENT=client.name;if(cl==='op')env.P=env.P2;else if(cl==='b'){env.V=env.V2;env.V2=env.V3;env.V3=env.V4;}
    try{for(const k in (tpl.vars||{})){const s=tpl.vars[k];
        if(Array.isArray(s)){const[a,b,st]=s;const n=Math.floor((b-a)/(st||1));env[k]=a+Math.floor(r()*(n+1))*(st||1);}
        else if(s&&s.pick){env[k]=s.pick[Math.floor(r()*s.pick.length)];}
        else if(s&&s.e!=null)env[k]=ev(s.e,env);else env[k]=s;}
      for(const k in (tpl.let||{}))env[k]=ev(tpl.let[k],env);
      if(tpl.when&&!ev(tpl.when,env))continue;
      const opts=[];let ansText;const fm=tpl.fmt||'rp';
      if(tpl.ans.e!=null){const v=ev(tpl.ans.e,env);if(!isFinite(v))continue;ansText=fmtv(v,tpl.ans.fmt||fm);opts.push({text:ansText,quality:'best',feedback:fillT(tpl.fb||'Tepat.',env)});
        const seen=new Set([ansText]);const cand=[];
        (tpl.wr||[]).forEach(w=>{try{const t=w.t!=null?fillT(w.t,env):fmtv(ev(w.e,env),w.fmt||tpl.ans.fmt||fm);if(!seen.has(t)&&!/NaN|Infinity/.test(t)){seen.add(t);cand.push({text:t,quality:w.q||'wrong',feedback:fillT(w.fb||'Kurang tepat.',env)});}}catch(e){}});
        if(cand.length<3&&typeof v==='number'){[[2,'Angka ini dua kali jawaban yang benar. Periksa tarifnya.'],[0.5,'Angka ini separuh jawaban yang benar. Periksa dasar pengenaannya.'],[1.5,'Periksa kembali dasar pengenaan dan tarifnya.'],[0.1,'Tarif atau dasar pengenaan tertukar.']].forEach(([m,fb])=>{if(cand.length>=3)return;const ff=tpl.ans.fmt||fm;const vv=v===0?(env.X||1e6)*m*0.02:v*m;const t=fmtv(['x','d2','pct'].includes(ff)?vv:Math.round(vv),ff);if(!seen.has(t)){seen.add(t);cand.push({text:t,quality:'wrong',feedback:fb});}});}
        const okc=cand.filter(c=>c.quality==='ok');const wc=cand.filter(c=>c.quality!=='ok');const chosen=[];if(okc.length&&r()<.5)chosen.push(okc[0]);
        const wsh=wc.slice();for(let i=wsh.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[wsh[i],wsh[j]]=[wsh[j],wsh[i]];}
        // utamakan distraktor pertama yang ditulis (kekeliruan paling umum)
        if(wc.length&&!chosen.includes(wc[0]))chosen.push(wc[0]);for(const c of wsh){if(chosen.length>=3)break;if(!chosen.includes(c))chosen.push(c);}
        opts.push(...chosen.slice(0,3));}
      else{ansText=fillT(tpl.ans.t,env);opts.push({text:ansText,quality:'best',feedback:fillT(tpl.fb||'Tepat.',env)});const seen=new Set([ansText]);let cand=[];
        if(tpl.pool){const[vk,...path]=tpl.pool.split('.');const src=(tpl.vars[vk]||{}).pick||[];src.forEach(o=>{let v=o;for(const k of path)v=v==null?v:v[k];if(v!=null){const t=fillT(String(v),env);if(!seen.has(t)){seen.add(t);cand.push({text:t,quality:'wrong',feedback:fillT(tpl.wfb||'Kurang tepat — lihat pembahasan.',env)});}}});}
        (tpl.wr||[]).forEach(w=>{const t=fillT(w.t,env);if(!seen.has(t)){seen.add(t);cand.push({text:t,quality:w.q||'wrong',feedback:fillT(w.fb||'Kurang tepat.',env)});}});
        for(let i=cand.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]];}opts.push(...cand.slice(0,tpl.nopt?tpl.nopt-1:3));}
      if(opts.length<3)continue;
      for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]];}
      const ids='abcde';opts.forEach((o,i)=>o.id=ids[i]);const correct=opts.find(o=>o.quality==='best').id;
      return{id:'g:'+tpl.id+':'+seed,tplId:tpl.id,gen:true,version:1,topic:tpl.topic,ukpLevel:(TOPICS[tpl.topic]||{}).lvl||'A',tier:TGRADE_TIER[tpl.g]||1,difficulty:tpl.stars||Math.min(5,1+gI(tpl.g)),type:tpl.ans.e!=null?'calc':'mcq',
        client,scenario:fillT(tpl.sc,env),question:fillT(tpl.q,env),options:opts.map(o=>({id:o.id,text:o.text,quality:o.quality,feedback:o.feedback})),correct,
        explanation:fillT(tpl.ex,env),legalBasis:(tpl.basis||[]).map(b=>fillT(b,env)),regs:tpl.regs||[],tags:tpl.tags||[],reviewStatus:'reviewed'};}
    catch(e){if(attempt===24){console.warn('Template '+tpl.id+': '+e.message);}continue;}}
  return null;}
/* ---- pemilihan template ---- */
function tplPool(o){o=o||{};return [...TEMPLATES.values()].filter(t=>(!o.topics||o.topics.includes(t.topic))&&(!o.tag||(t.tags||[]).includes(o.tag))&&(o.maxG==null||gI(t.g)<=o.maxG)&&(o.g==null||t.g===o.g)&&(!o.noEtc||(t.topic!=='softskill'&&t.topic!=='bisnis')));}
function pickTpl(pool,avoidDays){if(!pool.length)return null;const d=avoidDays==null?12:avoidDays;const fresh=pool.filter(t=>((S.tplUse||{})[t.id]||-999)<S.day-d);const src=fresh.length?fresh:pool.slice().sort((a,b)=>((S.tplUse||{})[a.id]||0)-((S.tplUse||{})[b.id]||0)).slice(0,Math.max(1,Math.ceil(pool.length/3)));
  // utamakan template yang belum dikuasai
  const w=src.map(t=>{const m=(S.tplm||{})[t.id];return m?Math.max(0.35,1-m.ok*0.15):1.4;});let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<src.length;i++){if(r<w[i])return src[i];r-=w[i];}return src[src.length-1];}
function genForGrade(g,topics){const gi=gI(g);let pool=tplPool({maxG:gi,topics,noEtc:true}).filter(t=>gI(t.g)>=gi-1);if(gi>=3&&pool.length<30)pool=tplPool({maxG:gi,topics,noEtc:true}).filter(t=>gI(t.g)>=gi-2);if(!pool.length)pool=tplPool({maxG:gi,noEtc:true});const t=pickTpl(pool);if(!t)return null;S.tplUse=S.tplUse||{};S.tplUse[t.id]=S.day;return genCase(t);}
function tplNote(id,ok){S.tplm=S.tplm||{};const m=S.tplm[id]||{n:0,ok:0};m.n++;if(ok)m.ok++;m.last=S.day+1;S.tplm[id]=m;}
function getCase(t){return t&&t.data?(t.data.gcase||CASES.get(t.data.caseId)):null;}
/* ---- soal gabungan dari fakta ("manakah pernyataan yang tepat") ---- */
const stmtOK=f=>/…$/.test(f.q)&&f.q.length<150;
function factStmt(f,k){return f.q.replace(/…$/,'').trim()+' '+f.o[k]+'.';}
function compositeQ(topic,neg){const pool=shuffle([...FACTS.values()].filter(f=>stmtOK(f)&&(!topic||f.topic===topic)));if(pool.length<4)return null;const fs=pool.slice(0,4);
  if(!neg){const t=fs[0];const wrong=fs.slice(1).map(f=>({f,k:1+Math.floor(Math.random()*Math.max(1,f.o.length-1))}));
    return{id:'cmp:'+t.id,kind:'cmp',g:t.g,topic:t.topic,q:'Manakah pernyataan yang TEPAT?',o:[factStmt(t,0),...wrong.map(w=>factStmt(w.f,w.k))],f:'Pernyataan yang tepat: '+t.f+' Koreksi: '+wrong.map(w=>w.f.q.replace(/…$/,'').trim()+' '+w.f.o[0]).join('; ')+'.',src:[t.src,...wrong.map(w=>w.f.src)].join(' · '),facts:fs.map(f=>f.id),key:t.id};}
  const bad=fs[0];const k=1+Math.floor(Math.random()*Math.max(1,bad.o.length-1));
  return{id:'cmp:'+bad.id,kind:'cmp',g:bad.g,topic:bad.topic,q:'Manakah pernyataan yang TIDAK TEPAT?',o:[factStmt(bad,k),...fs.slice(1).map(f=>factStmt(f,0))],f:'Yang tidak tepat: "'+factStmt(bad,k)+'" Seharusnya: '+bad.q.replace(/…$/,'').trim()+' '+bad.o[0]+'. '+bad.f,src:fs.map(f=>f.src).join(' · '),facts:fs.map(f=>f.id),key:bad.id};}
/* ---- konversi ke item kuis interaktif (o[0] benar) ---- */
function caseItem(c){if(!c)return null;const best=c.options.find(o=>o.id===c.correct);return{id:'g:'+(c.tplId||c.id),kind:c.gen?'gen':'case',tpl:c.tplId||null,cid:c.id,g:GRADES[Math.min(4,Math.floor(c.tier/1.5))]||'C',topic:c.topic,sc:c.scenario,q:c.question,
  o:[best.text,...c.options.filter(o=>o.id!==c.correct).map(o=>o.text)],f:c.explanation,src:(c.legalBasis||[]).join('; ')};}
function genItems(topics,n,maxG){const out=[];const pool=tplPool({topics,maxG:maxG==null?4:maxG,noEtc:true});const used=new Set();for(let i=0;i<n*3&&out.length<n;i++){const t=pickTpl(pool.filter(x=>!used.has(x.id)),3);if(!t)break;used.add(t.id);const c=genCase(t);if(c)out.push(caseItem(c));}return out;}
function itemNote(it,ok){if(!it)return;if(it.kind==='gen'){tplNote(it.tpl,ok);}else if(it.kind==='cmp'){if(ok)noteFact(it.key,true);}else if(it.kind==='case'){}else noteFact(it.id,ok);}
/* ---- soal ujian: konversi ke format runQuiz + clue ---- */
function genExamQ(c){const q=caseQ(c);const m=(S.tplm||{})[c.tplId];if(m&&m.ok>=1){const wrong=q.o.map((x,k)=>k).filter(k=>k!==q.a);q.strike=shuffle(wrong).slice(0,Math.min(wrong.length-1,1+tr('clue')));q.clue='💡 Kamu pernah menangani kasus serupa.';}return q;}
function cmpExamQ(it){const q={q:it.q,o:it.o,a:0,f:{id:it.key,f:it.f,src:it.src},cmp:true};if(it.facts.filter(id=>S.clues[id]).length>=2){q.strike=[1+Math.floor(Math.random()*3)];q.clue='💡 Beberapa pernyataan ini ada di catatanmu.';}return q;}
function buildExam(o){// o:{topics,tag,n,trivia,facts,progPool,maxG,caseFilter}
  const n=o.n||EXAM_N,out=[],seen=new Set();const add=q=>{if(!q||out.length>=n)return false;const k=(q.sc||'')+'|'+q.q+'|'+q.o.join('/');if(seen.has(k))return false;seen.add(k);out.push(q);return true;};
  (o.trivia||[]).slice(0,Math.round(n*0.3)).forEach(add);
  const fpool=o.facts||[...FACTS.values()].filter(f=>(o.tag&&(f.tags||[]).includes(o.tag))||(o.topics&&o.topics.includes(f.topic)));
  shuffle(fpool.slice()).slice(0,Math.round(n*0.26)).forEach(f=>add(factQ(f)));
  if(o.topics)shuffle(activeCases().filter(c=>o.topics.includes(c.topic)&&(o.caseFilter?o.caseFilter(c):true))).slice(0,Math.round(n*0.14)).forEach(c=>add(caseClue(caseQ(c))));
  for(let i=0,k=Math.round(n*0.08);i<k*2&&k>0;i++){const it=compositeQ(o.topics?pick(o.topics):null,Math.random()<.4);if(it&&add(cmpExamQ(it))&&--k<=0)break;}
  const pool=o.progPool||[...TEMPLATES.values()].filter(t=>((o.topics&&o.topics.includes(t.topic))||(o.tag&&(t.tags||[]).includes(o.tag)))&&(o.maxG==null||gI(t.g)<=o.maxG)&&(t.topic!=='softskill'||(o.tag&&(t.tags||[]).includes(o.tag))));
  const cnt={};let guard=0;while(out.length<n&&pool.length&&guard++<n*8){const least=Math.min(...pool.map(t=>cnt[t.id]||0));const cand=pool.filter(t=>(cnt[t.id]||0)===least);const tp=pick(cand);cnt[tp.id]=(cnt[tp.id]||0)+1;const c=genCase(tp);if(c)add(genExamQ(c));}
  if(out.length<n){shuffle(fpool.slice()).forEach(f=>add(factQ(f)));}
  for(let i=0;out.length<n&&i<n*2;i++){const it=compositeQ(o.topics?pick(o.topics):null,Math.random()<.5);if(it)add(cmpExamQ(it));}
  return shuffle(out).slice(0,n);}
function examNote(order,ans){order.forEach((it,k)=>{const ok=ans[k]===it.q.a;if(it.q.c){const c=it.q.c;if(c.gen)tplNote(c.tplId,ok);if(S.km[c.topic]!=null)S.km[c.topic]=clamp(S.km[c.topic]+(ok?1.5*learnMult(c.topic):-0.5),0,100);}else if(it.q.f&&it.q.f.id&&!it.q.cmp)noteFact(it.q.f.id,ok);else if(it.q.cmp&&ok)noteFact(it.q.f.id,true);});}
function examReview(order,ans){return '<details><summary>Pembahasan ('+order.length+' soal)</summary>'+order.map((it,k)=>'<div style="margin:6px 0;font-size:12.5px">'+(ans[k]===it.q.a?'✅':'❌')+' '+esc(it.q.q)+'<br>Kunci: <b>'+esc(it.q.o[it.q.a])+'</b><br><span class="mut">'+esc(it.q.c?it.q.c.explanation:it.q.f?(it.q.f.f||''):(it.q.fx||''))+'</span></div>').join('')+'</details>';}
/* ================= v3.1: pendidikan, ujian, obrolan, quest ================= */
const PROG_TOPICS={cafb:['bisnis','akuntansi'],brevetAB:LVL_TOPICS.A,brevetC:['pph_badan','akuntansi','pbb_p5l','pph_badan_intl','pajak_intl'],speak:null,excel:null,nego:null,cpma:['akuntansi','pph_badan'],ca:['akuntansi'],cpaid:['akuntansi','etika'],acca:['akuntansi','pajak_intl'],cgma:['akuntansi'],cfa:['akuntansi'],
  s2:['kup_pp','pph_badan','ppn','pph_op','pbb_p5l','pph_potput'],adit:['pajak_intl','adv_global','pph_badan_intl'],llm:['pajak_intl','adv_global','pph_badan_intl'],s3:TOPIC_KEYS.filter(k=>k!=='etika')};
const progN=id=>{const p=PROGRAMS.find(x=>x.id===id);return MEETINGS[p?p.g:'C']||8;};
const studyN=()=>S.study?(S.study.n||(S.study.n=progN(S.study.id))):0;
function progTplPool(id,maxG){const tp=PROG_TOPICS[id];return [...TEMPLATES.values()].filter(t=>((tp&&tp.includes(t.topic))||(t.tags||[]).includes(id))&&(maxG==null||gI(t.g)<=maxG)&&(t.topic!=='softskill'||(t.tags||[]).includes(id)));}
function progFacts(id){const tp=PROG_TOPICS[id];return [...FACTS.values()].filter(f=>(f.tags||[]).includes(id)||(tp&&tp.includes(f.topic)));}
function tvItem(t,pr){const idx=TRIVIA.indexOf(t);return{id:'tv:'+pr.id+':'+idx,kind:'tv',prog:pr.id,g:pr.g,q:t.q,o:[t.o[t.a],...t.o.filter((x,k)=>k!==t.a)],f:t.f,src:'Materi kelas '+pr.n};}
/* item untuk satu pertemuan: 1 trivia/fakta yang diajarkan + 1 fakta + 1 latihan kasus */
function meetingItems(pr){const st=S.study;st.used=st.used||[];const out=[];const used=new Set(st.used);
  const tv=progTrivia(pr.id).filter(t=>!used.has('tv:'+pr.id+':'+TRIVIA.indexOf(t)));if(tv.length)out.push(tvItem(pick(tv),pr));
  const fs=shuffle(progFacts(pr.id).filter(f=>!used.has(f.id)&&gI(f.g)<=gI(pr.g)+1));const pref=fs.filter(f=>!S.clues[f.id]);for(const f of (pref.length?pref:fs)){if(out.length>=2)break;out.push(f);}
  const gp=progTplPool(pr.id,Math.min(4,gI(pr.g)+1));const t=pickTpl(gp.filter(x=>!used.has('g:'+x.id)),4)||pickTpl(gp,0);if(t){const c=genCase(t);if(c)out.push(caseItem(c));}
  for(let k=0;out.length<3&&k<6;k++){const t2=pickTpl(gp.filter(x=>!out.some(o=>o.tpl===x.id)),0);if(!t2)break;const c2=genCase(t2);if(c2)out.push(caseItem(c2));}
  if(out.length<3&&progTrivia(pr.id).length)out.push(tvItem(pick(progTrivia(pr.id)),pr));
  while(out.length<3){const f=pick([...FACTS.values()]);if(!out.includes(f))out.push(f);}
  out.forEach(it=>st.used.push(it.id));if(st.used.length>400)st.used=st.used.slice(-400);return out.slice(0,3);}
/* kuis interaktif v3.1: fakta, trivia, kasus generator, soal gabungan */
function v3Quiz(cfg,done){const items=cfg.items.filter(Boolean);let i=0,ok=0,expertWrong=0;
  const step=()=>{if(i>=items.length){done&&done(ok,items.length,expertWrong);return;}const f=items[i];const opts=shuffle(f.o.map((x,k)=>({x,k})));const kind=f.kind||'fact';
    const known=kind==='fact'?S.clues[f.id]:kind==='gen'?((S.tplm||{})[f.tpl]||{}).ok:kind==='tv'?S.notes.some(n=>n.p===f.prog&&n.f===f.f&&n.ok):0;
    P('<div class="box"><h3><span>'+esc(cfg.title)+' · '+(i+1)+'/'+items.length+'</span>'+gBadge(f.g||'C')+'</h3>'+(cfg.sub?'<div class="mut">'+esc(cfg.sub)+'</div>':'')+(known?'<div class="clue">📌 '+(kind==='gen'?'Kamu pernah menangani kasus serupa':'Sudah ada di catatanmu')+'</div>':'')+(f.sc?'<div class="mut" style="margin:4px 0">'+esc(f.sc)+'</div>':'')+'<b>'+esc(f.q)+'</b>'+opts.map((o,k)=>'<button class="opt" data-k="'+o.k+'"><b>'+'ABCD'[k]+'.</b>'+esc(o.x)+'</button>').join('')+(kind==='gen'?calcHTML():'')+'<div id="fb"></div></div>');
    if(kind==='gen')bindCalc($('#panel'));
    on('.opt',e=>{const right=+e.dataset.k===0;document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(+b.dataset.k===0)b.classList.add('good');else if(b===e)b.classList.add('bad');});
      const ex=!right&&cfg.penalty!==false&&kind!=='tv'&&f.topic&&isExpert(f);if(right){ok++;SFX.ok();}else{SFX.bad();if(ex){expertWrong++;shake();}}
      if(kind==='tv')S.notes.push({p:f.prog,f:f.f,ok:right});else itemNote(f,right);
      const good=kind==='tv'?'Tepat! 📒 Dicatat di catatan kelas.':kind==='gen'?'Tepat! 📌 Kasus serupa akan lebih mudah di ujian.':'Tepat! 📌 Dicatat sebagai clue ujian.';
      $('#fb').innerHTML='<div class="item" style="margin-top:6px">'+(right?'<b style="color:var(--green)">'+good+'</b>':ex?'<b style="color:var(--red)">Seharusnya kamu sudah menguasai ini.</b> <span class="mut">Kesalahan sebagai praktisi '+gBadge(GRADES[Math.max(0,pGradeRaw())])+' berdampak pada reputasi.</span>':'<b style="color:var(--orange)">Belum tepat, wajar karena masih belajar.</b> <span class="mut">Tidak ada penalti.'+(kind==='fact'?' Fakta masuk daftar review.':'')+'</span>')+'<div class="mut" style="margin-top:4px">'+esc(f.f)+'<br><i>'+esc(f.src||'')+'</i></div></div><button class="btn gold" id="nx" style="width:100%;margin-top:6px">Lanjut</button>';
      on('#nx',()=>{i++;step();});save();});};step();}
/* kelas pagi */
function classDay(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);if(!pr){S.study=null;return cb();}const n=studyN();if(S.study.exam||S.study.i>=n){S.study.exam=true;return finalExam(cb);}
  const items=meetingItems(pr);sceneClass((S.study.course?'KURSUS ':'KELAS ')+pr.n.toUpperCase());setChars([{w:pr.lect,ex:'talk'}]);setMusic('study');
  const teach=items.filter(it=>it.kind==='tv'||!it.kind).slice(0,2).map(it=>({w:pr.lect,ex:'talk',t:it.f}));
  say([{w:pr.lect,ex:'talk',t:'Selamat pagi. Pertemuan '+(S.study.i+1)+' dari '+n+(S.study.course?' kursus persiapan ':' kelas ')+pr.n+'.'},...teach,{w:pr.lect,ex:'smirk',t:'Sekarang tiga pertanyaan, termasuk satu latihan kasus. '+S.name+', silakan.'}],()=>{
    v3Quiz({title:(S.study.course?'Kursus ':'Kelas ')+pr.n,sub:'Pertemuan '+(S.study.i+1)+'/'+n,items,penalty:false},(ok,nn)=>{const st=Object.keys(pr.eff)[0];if(ok>=2)S.stats[st]++;S.study.i++;if(S.study.i>=n)S.study.exam=true;addXP(4+ok*2);save();
      setChars([{w:pr.lect,ex:ok===nn?'smile':'neutral'}]);say([{w:pr.lect,ex:ok===nn?'smile':'neutral',t:ok===nn?'Sempurna. Catatanmu akan sangat membantu di ujian.':ok>=2?'Bagus. '+st+' +1 untuk kerja kerasmu.':'Pelajari lagi pembahasannya. Materi ini keluar di ujian.'},...(S.study.exam?[{w:pr.lect,ex:'talk',t:'Itu pertemuan terakhir. Besok pagi ujian akhir: '+EXAM_N+' soal.'}]:[])],cb);});});}
/* ujian akhir kelas/kursus: 50 soal */
function finalExam(cb){const pr=PROGRAMS.find(p=>p.id===S.study.id);const course=!!S.study.course;
  const trivia=progTrivia(pr.id).map(t=>{const q={q:t.q,o:t.o,a:t.a,f:{f:t.f}};if(S.notes.some(n=>n.p===pr.id&&n.f===t.f&&n.ok)){q.strike=shuffle(t.o.map((x,k)=>k).filter(k=>k!==t.a)).slice(0,1);q.clue='💡 Kamu mencatat ini di kelas';}return q;});
  const qs=sylExam(pr,{trivia,maxG:Math.min(4,gI(pr.g)+1)})||buildExam({topics:PROG_TOPICS[pr.id],tag:pr.id,trivia,n:EXAM_N,maxG:Math.min(4,gI(pr.g)+1),progPool:progTplPool(pr.id,Math.min(4,gI(pr.g)+1)),facts:progFacts(pr.id)});
  sceneClass((course?'UJIAN KURSUS — ':'UJIAN AKHIR — ')+pr.n);setMusic('tense');
  say([{w:pr.lect,ex:'neutral',t:(course?'Ujian akhir kursus ':'Ujian akhir ')+pr.n+': '+qs.length+' soal, '+Math.round(qs.length*45/60)+' menit. Catatan kelas dan pengalaman kasus akan membantumu.'}],()=>{
    runQuiz({title:(course?'Ujian kursus ':'Ujian akhir ')+pr.n,qs,secPerQ:45},(score,order,ans)=>{const pass=score>=60;examNote(order,ans);
      if(pass){if(course){S.prep[pr.id]=true;const st=Object.keys(pr.eff)[0];S.stats[st]+=1;S.study=null;log('Lulus kursus '+pr.n);cutin('SIAP UJIAN!','#7cf0c0');}else{S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];S.study=null;log('Lulus '+pr.n);setChars([{w:'me',ex:'smile'}]);cutin('LULUS!','#ffe27a');}}
      else{S.study.i=0;S.study.exam=false;S.study.retake=true;log('Gagal ujian '+pr.n);}
      save();checkAch();modal('<h3>'+(pass?(course?'📘 Kursus selesai':'🎓 Sertifikat diperoleh'):'Belum lulus')+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+'</div><p class="mut">💡 Soal terbantu clue: '+order.filter(it=>it.q.clue).length+'/'+order.length+'</p>'+(pass?(course?'<p class="mut">Kamu siap mengikuti ujian sertifikasi '+esc(pr.n)+': materi kursus menjadi clue dan waktu per soal +10 detik.</p>':'<p>'+gBadge(pr.g)+' <b>'+esc(pr.n)+'</b><br><span class="mut">'+Object.entries(pr.eff).map(x=>x[0]+' +'+x[1]).join(' · ')+' · '+esc(pr.perk)+'</span></p>'):'<p class="mut">Kelas diulang dari pertemuan pertama tanpa biaya tambahan.</p>')+examReview(order,ans)+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();cb();});});});}
/* ujian sertifikasi profesi: 50 soal */
function certExam(pr){const fee=Math.round(pr.cost*0.6);if(S.money<fee)return toast('Biaya kurang');if((S.cool['cert_'+pr.id]||0)>S.day)return toast('Daftar lagi '+(S.cool['cert_'+pr.id]-S.day)+' hari lagi');S.money-=fee;useSlot();const prep=!!S.prep[pr.id];
  const trivia=progTrivia(pr.id).map(t=>{const q={q:t.q,o:t.o,a:t.a,f:{f:t.f}};if(prep||S.notes.some(n=>n.p===pr.id&&n.f===t.f&&n.ok)){q.strike=shuffle(t.o.map((x,k)=>k).filter(k=>k!==t.a)).slice(0,1);q.clue='💡 Materi kursus/kelas';}return q;});
  const tp=CERT_TOPICS[pr.id]||PROG_TOPICS[pr.id];const qs=sylExam(pr,{trivia,maxG:4,cert:true})||buildExam({topics:tp,tag:pr.id,trivia,n:EXAM_N,maxG:4,progPool:progTplPool(pr.id,4),facts:progFacts(pr.id),caseFilter:c=>c.tier>=2});
  sceneClass('UJIAN SERTIFIKASI '+pr.n.toUpperCase());setMusic('tense');const sec=prep?70:60;
  say([{w:pr.lect,ex:'neutral',t:'Ujian sertifikasi '+pr.n+': '+qs.length+' soal, '+Math.round(qs.length*sec/60)+' menit. Catatan, buku, dan clue dari relasimu akan sangat membantu.'}],()=>{
    runQuiz({title:'Ujian sertifikasi '+pr.n,qs,secPerQ:sec},(score,order,ans)=>{const pass=score>=60;examNote(order,ans);
      if(pass){S.certs[pr.id]=true;for(const k in pr.eff)S.stats[k]+=pr.eff[k];log('Lulus sertifikasi '+pr.n);cutin('LULUS!','#ffe27a');}else S.cool['cert_'+pr.id]=S.day+DPM;save();checkAch();
      modal('<h3>'+esc(pr.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div><p class="mut">💡 Clue terpakai: '+order.filter(it=>it.q.clue).length+'/'+order.length+'</p>'+(pass?'<p>'+gBadge(pr.g)+' '+esc(pr.perk)+'</p>':'<p class="mut">Coba lagi bulan depan. Perbanyak clue lewat buku, relasi, kasus harian, dan quest.</p>')+examReview(order,ans)+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});});}
/* UKP 50 soal / 90 menit; asosiasi 20; izin kuasa 30 */
function examSpec(ex){if(ex.lvl)return{n:EXAM_N,sec:UKP_SEC,topics:LVL_TOPICS[ex.lvl],maxG:{A:2,B:3,C:4}[ex.lvl],caseFilter:c=>['A','B','C'].includes(c.ukpLevel)};if(ex.id==='asosiasi')return{n:20,sec:72,topics:['etika','kup_pp'],maxG:2};return{n:30,sec:90,topics:['kup_pp'],maxG:4,caseFilter:c=>c.tier>=2};}
function takeExam(ex){if(S.money<ex.fee){toast('Biaya kurang');return;}S.money-=ex.fee;useSlot();const sp=examSpec(ex);
  const qs=buildExam({topics:sp.topics,tag:ex.id,n:sp.n,maxG:sp.maxG,caseFilter:sp.caseFilter});sceneClass(ex.n);setMusic('tense');
  say([{w:'narr',t:ex.n+': '+qs.length+' soal, waktu '+Math.round(qs.length*sp.sec/60)+' menit'+(ex.lvl?' (setara 100 soal/3 jam pada UKP sesungguhnya).':'.')+' Soal pilihan ganda, bisa kembali ke soal sebelumnya.'}],()=>{
  runQuiz({title:ex.n,qs,secPerQ:sp.sec},(score,order,ans)=>{const pass=score>=60;examNote(order,ans);
    if(pass){S.certs[ex.id]=true;if(ex.id==='asosiasi')S.stats.INT+=5;log('Lulus '+ex.n);cutin('LULUS!','#ffe27a');}else S.cool[ex.id]=S.day+DPM;save();checkAch();
    modal('<h3>'+esc(ex.n)+'</h3><div class="verdict v-'+(pass?'best':'wrong')+'">'+score+' · '+(pass?'LULUS':'TIDAK LULUS')+'</div><p class="mut">💡 Clue yang membantu: '+order.filter(it=>it.q.clue).length+' soal</p>'+(pass?'<p>'+gBadge(ex.g)+' sertifikat diperoleh.'+(ex.id==='ukpA'&&S.track==='emp'?' <b>Opsi membuka praktik sendiri kini terbuka</b> (menu Karier).':'')+'</p>':'<p class="mut">Daftar ulang pada periode berikutnya (1 bulan game).</p>')+examReview(order,ans)+'<button class="btn gold" id="ok" style="width:100%;margin-top:8px">Lanjut</button>');on('#ok',()=>{closeModal();lobby();});});});}
/* obrolan Karakter Penting: selalu 3 pertanyaan (2 fakta + 1 kasus) */
function icItems(ic){const top=Math.min(4,Math.max(0,pGradeRaw()+1));let pool=shuffle(factPool({topics:ic.spec}));if(pool.length<2)pool=shuffle([...FACTS.values()].filter(f=>ic.spec.includes(f.topic)).sort((a,b)=>gI(a.g)-gI(b.g)).slice(0,12));const pref=pool.filter(f=>!S.clues[f.id]);const fs=(pref.length>=2?pref:pool).slice(0,2);
  let g=genItems(ic.spec,1,Math.max(1,top));if(!g.length)g=genItems(null,1,Math.max(1,top));const out=fs.concat(g);while(out.length<3){const f=pick([...FACTS.values()].filter(x=>gI(x.g)<=top+1));if(f&&!out.includes(f))out.push(f);else break;}return out;}
function hangout(id,lid){const ic=ICS.get(id),x=icd(id);if(x.hang===S.day)return toast('Kalian sudah bertemu malam ini');useSlot();x.hang=S.day;locScene(lid||ic.loc);setChars([{w:id,ex:'smile'}]);
  const first=!x.met;x.met=true;const talk=first?ic.lines.meet:pick([ic.bio,'Gimana kabarmu? Aku baru baca aturan baru soal '+TOPICS[ic.spec[0]].n+'.','Ayo kita bahas satu kasus, biar otak tetap tajam.','Ada klien yang bertanya hal menarik minggu ini. Coba pikirkan bersamaku.']);
  say([{w:id,ex:'talk',t:talk},{w:id,ex:'smirk',t:'Tiga pertanyaan dariku malam ini, termasuk satu kasus klien. Siap?'}],()=>{const items=icItems(ic);
    v3Quiz({title:'Obrolan dengan '+ic.n.split(' ')[0],items},(ok,n,ew)=>{const gain=Math.round((1+3*ok)*affMult())-3*ew;const crossed=addAff(id,Math.max(0,gain))||[];if(ew)S.rep=Math.max(0,S.rep-1);icGain(id,10);addXP(3+ok);
      const lines=[{w:id,ex:ok===n?'smile':ew?'angry':'neutral',t:ok===n?'Mantap! Kamu memang bisa diandalkan.':ok===0?'Hmm… sepertinya kamu perlu belajar lagi. Afinitas tumbuh kalau kita bisa saling mengandalkan.':ew?'Untuk praktisi sekelasmu, jawaban tadi mengecewakan.':'Tidak apa-apa, sekarang kamu sudah tahu.'}];
      crossed.forEach(t=>{const k={20:'r20',50:'r50',80:'r80',100:'r100'}[t];if(k&&ic.lines[k])lines.push({w:id,ex:'smile',t:ic.lines[k]});const pk=AFF_PERK.find(p=>p[0]===t);if(pk)lines.push({w:'narr',t:'💞 Afinitas '+t+': '+pk[1],fx:()=>cutin('RANK UP!','#ffb3d1')});});
      const nq=[...QUESTS.values()].filter(q=>q.giver===id&&questAvail(q));if(nq.length)lines.push({w:id,ex:'talk',t:'Oh ya, aku punya permintaan khusus untukmu: "'+nq[0].title+'". Temui aku di '+((LOCS.get(nq[0].loc)||{}).n||nq[0].loc)+' kalau sempat.'});
      say(lines,()=>{if(x.pendingGift){const d=itemDef(x.pendingGift);delete x.pendingGift;if(d)return lootModal(d,()=>giftOffer(id,lid));}giftOffer(id,lid);});});});}
/* quest: langkah gen & topicMix bertopik; syarat afinitas */
function questAvail(q){if(S.qdone[q.id])return false;const r=q.req||{};if(r.level&&S.level<r.level)return false;if(r.rep&&S.rep<r.rep)return false;if(r.grade&&pGradeRaw()<gI(r.grade))return false;if(r.clues&&clueCount()<r.clues)return false;if(r.aff)for(const k in r.aff)if(((S.icd[k]||{}).aff||0)<r.aff[k])return false;return true;}
function runQuest(q){if(!q)return;useSlot();locScene(q.loc);const giver=NPC[q.giver]?q.giver:'narr';setMusic('quest');
  say([{w:'narr',t:'❗ Quest: '+q.title},...q.intro.map(t=>({w:giver,ex:'talk',t}))],()=>{let si=0,fail=false,ew=0;
    const next=()=>{if(fail||si>=q.steps.length)return end();const st=q.steps[si++];
      if(st.type==='quiz'){const items=st.facts?st.facts.map(id=>FACTS.get(id)):shuffle(factPool({cap:4,topics:st.topics})).slice(0,st.topicMix||5);v3Quiz({title:q.title,items},(ok,n,e)=>{ew+=e;if(ok<Math.ceil(n*0.6))fail=true;next();});}
      else if(st.type==='gen'){const items=genItems(st.topics,st.n||3,st.maxG?gI(st.maxG):4);v3Quiz({title:q.title,sub:'Kasus klien',items},(ok,n,e)=>{ew+=e;if(ok<Math.ceil(n*0.6))fail=true;next();});}
      else if(st.type==='mini'){runMini(st.game,(sc,max,label)=>{toast('🎮 '+label);if(sc<(st.min||1))fail=true;next();});}else next();};
    const end=()=>{if(fail){if(ew){S.rep=Math.max(0,S.rep-2);if(ICS.get(q.giver))addAff(q.giver,-3,true);}save();say([{w:giver,ex:'sad',t:'Belum berhasil kali ini. Coba lagi lain malam, ya.'}],lobby);return;}
      S.qdone[q.id]=S.day+1;SFX.quest();cutin('QUEST CLEAR!','#7cf0c0');say([{w:giver,ex:'smile',t:q.outro||'Terima kasih banyak!'}],()=>giveReward(q.reward,out=>{save();modal('<h3>✅ '+esc(q.title)+'</h3><p>'+(out.length?out.map(esc).join('<br>'):'Selesai')+'</p><button class="btn gold" id="ok" style="width:100%">Lanjut</button>');on('#ok',()=>{closeModal();checkAch();lobby();});}));};next();});}
function runDaily(did){const d=S.dq.list.find(x=>x.id===did);if(!d)return;useSlot();locScene('kampus');setMusic('quest');const items=d.facts.map(id=>FACTS.get(id)).concat(genItems(null,1,Math.min(4,Math.max(1,pGradeRaw()+1))));
  v3Quiz({title:d.title,items},(ok,n,ew)=>{d.done=true;if(ok>=n-1){giveReward(d.reward,out=>{save();toast('📋 '+out.join(', '));lobby();});}else{if(ew)S.rep=Math.max(0,S.rep-1);save();toast('📋 Belum cukup, tanpa hadiah');lobby();}});}
/* validasi patch v3.1: template harus bisa dibangkitkan */
const cmpVer=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let k=0;k<3;k++){if((x[k]||0)!==(y[k]||0))return (x[k]||0)-(y[k]||0);}return 0;};
function v31ValidatePack(p,E){if(p.manifest&&p.manifest.minEngineVersion&&cmpVer(p.manifest.minEngineVersion,ENGINE_VERSION)>0)E.push('Patch butuh engine '+p.manifest.minEngineVersion+' (engine ini '+ENGINE_VERSION+')');
  (p.templates||[]).forEach((t,i)=>{if(!t.id||!/^t[a-z0-9-]{2,40}$/.test(t.id)){E.push('templates['+i+'] id harus diawali "t" (huruf kecil/angka/-)');return;}if(!TOPICS[t.topic]&&t.topic!=='softskill')E.push('templates['+i+'] topik tidak dikenal');if(!GRADES.includes(t.g))E.push('templates['+i+'] grade tidak valid');if(!t.sc||!t.q||!t.ans||!t.ex)E.push('templates['+i+'] sc, q, ans, ex wajib');
    else{let ok=0;for(let s=1;s<=12;s++){const c=genCase(t,s*131);if(c&&!/NaN|undefined|\{/.test(c.scenario+c.question+c.options.map(o=>o.text).join('')))ok++;}if(ok<10)E.push('templates['+i+'] ('+t.id+') gagal dibangkitkan dengan benar ('+ok+'/12)');}});
  (p.quests||[]).forEach((q,i)=>(q.steps||[]).forEach(s=>{if(!['quiz','mini','gen'].includes(s.type))E.push('quests['+i+'] jenis langkah tidak dikenal');if(s.type==='gen'&&(s.topics||[]).some(t=>!TOPICS[t]))E.push('quests['+i+'] topik gen tidak dikenal');}));}
