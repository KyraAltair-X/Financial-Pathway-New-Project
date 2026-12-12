function evalEngine(code) {
  try {
    return (0, eval)(code);
  } catch {
    return null;
  }
}

export function openRenameModal({ onSaved } = {}) {
  const currentName = evalEngine('typeof S !== "undefined" && S ? String(S.name || "") : ""') || '';
  const hasEngineModal = evalEngine('typeof modal === "function"');
  if (!hasEngineModal) return false;

  const escAttr = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  evalEngine(`
    (function(){
      if (typeof modal !== 'function') return;
      modal(
        '<div class="ll-rename-modal">' +
          '<h3>Ganti nama pemain</h3>' +
          '<p class="mut">Nama ini tampil di profil, dialog cerita, dan sertifikatmu (maks. 18 karakter).</p>' +
          '<input type="text" id="ll-rename-input" class="txt" maxlength="18" autocomplete="off" placeholder="Nama pemain" value="${escAttr(currentName)}">' +
          '<div id="ll-rename-err" class="ll-rename-err" aria-live="polite"></div>' +
          '<div class="ll-rename-actions">' +
            '<button type="button" class="btn ghost" id="ll-rename-cancel">Batal</button>' +
            '<button type="button" class="btn gold" id="ll-rename-save">Simpan</button>' +
          '</div>' +
        '</div>'
      );
    })();
  `);

  const mbody = document.getElementById('mbody');
  const input = mbody?.querySelector('#ll-rename-input');
  const errEl = mbody?.querySelector('#ll-rename-err');
  const cancelBtn = mbody?.querySelector('#ll-rename-cancel');
  const saveBtn = mbody?.querySelector('#ll-rename-save');

  const close = () => {
    evalEngine('if (typeof SFX !== "undefined" && SFX.blip) SFX.blip(); if (typeof closeModal === "function") closeModal();');
  };

  const submit = () => {
    const next = String(input?.value || '')
      .trim()
      .slice(0, 18);
    if (!next) {
      if (errEl) errEl.textContent = 'Isi nama dulu.';
      evalEngine('if (typeof toast === "function") toast("Isi nama dulu");');
      input?.focus();
      return;
    }

    window.__llPendingRename = next;
    try {
      evalEngine(`
        (function(){
          if (typeof S === 'undefined' || !S) return;
          var next = String(window.__llPendingRename || '').trim().slice(0, 18);
          if (!next) return;
          S.name = next;
          if (typeof save === 'function') save();
          if (typeof hud === 'function') hud();
          if (typeof SFX !== 'undefined' && SFX.blip) SFX.blip();
          if (typeof toast === 'function') toast('✏️ Nama diubah menjadi ' + S.name);
          if (typeof closeModal === 'function') closeModal();
        })();
      `);
    } finally {
      delete window.__llPendingRename;
    }

    const greetSpan = document.querySelector('#panel .box > h3 > span:first-child');
    if (greetSpan && document.getElementById('app')?.dataset.llScreen === 'lobby') {
      const text = greetSpan.textContent || '';
      const prefix = text.match(/^(Selamat pagi, |Selamat malam, |Akhir pekan, )/);
      if (prefix) {
        greetSpan.textContent = prefix[1] + next;
      }
    }

    window.LLLayout?.refreshLayout?.();
    onSaved?.(next);
  };

  if (cancelBtn) {
    cancelBtn.addEventListener('click', close);
  }
  if (saveBtn) {
    saveBtn.addEventListener('click', submit);
  }
  if (input) {
    input.value = currentName;
    input.focus();
    input.select();
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        submit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    });
  }

  return true;
}
