function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

export function collectLiveGameContext(extraPrompt = '') {
  const saveSnap = evalEngine(`
    (function(){
      if (typeof S === 'undefined' || !S) return null;
      const e = typeof entCur === 'function' ? entCur() : null;
      const rank = S.track === 'emp'
        ? ((typeof empTitle === 'function' ? empTitle() : (typeof RANKS !== 'undefined' && RANKS[S.rank] ? RANKS[S.rank].n : 'Karyawan')) +
           (typeof empCo === 'function' && empCo() ? ' · ' + empCo() : ''))
        : (e && typeof BIZ_T !== 'undefined' && BIZ_T[e.t]
            ? BIZ_T[e.t].ab + ' ' + e.name
            : 'Praktisi Mandiri' + (S.biz && S.biz.name ? ' · ' + S.biz.name : ''));

      const certs = S.certs
        ? Object.keys(S.certs)
            .filter((k) => Boolean(S.certs[k]))
            .map((k) => (typeof CERT_NAME !== 'undefined' && CERT_NAME[k]) ? CERT_NAME[k] : k)
        : [];

      let activeQuest = '';
      if (S.rq && Array.isArray(S.rq.active) && S.rq.active.length > 0) {
        const q = S.rq.active[0];
        activeQuest = q.title || '';
      }

      const pm = S._p ? S._p.money : S.money;
      const rep = S._p ? S._p.rep : S.rep;

      return {
        name: S.name || 'Praktisi',
        level: Number(S.level || 1),
        track: S.track === 'emp' ? 'Karyawan / Profesional Firma' : 'Praktisi / Pemilik Usaha',
        rank: rank || 'Staf',
        money: Number(pm || 0),
        rep: Number(rep || 0),
        phase: S.phase || 'pagi',
        certs,
        activeQuest,
      };
    })()
  `);

  const panel = document.getElementById('panel');
  const dlgTx = document.querySelector('#dlg .tx')?.textContent?.trim() || '';

  let activeCase = '';
  let options = [];

  if (panel && !panel.classList.contains('hidden')) {
    const optEls = Array.from(panel.querySelectorAll('.opt'));
    options = optEls
      .map((el) => el.textContent?.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .slice(0, 6);

    const caseParts = [];
    panel.querySelectorAll('.box h3, .box p, .stmt, .verdict').forEach((el) => {
      if (el.closest('.ll-ai-inline-bar')) return;
      const t = el.textContent?.replace(/\s+/g, ' ').trim();
      if (t && t.length > 8 && !caseParts.includes(t)) {
        caseParts.push(t);
      }
    });
    if (caseParts.length > 0) {
      activeCase = caseParts.slice(0, 5).join(' | ').slice(0, 880);
    }
  }

  if (!activeCase && dlgTx) {
    activeCase = `Dialog aktif: ${dlgTx}`.slice(0, 880);
  }

  return {
    ...(saveSnap || {
      name: 'Calon Praktisi',
      level: 1,
      track: 'Persiapan Karier',
      rank: 'Pra-Karier',
      money: 0,
      rep: 0,
      phase: 'pagi',
      certs: [],
      activeQuest: '',
    }),
    activeCase,
    options,
    questionPrompt: String(extraPrompt || '').trim(),
  };
}
