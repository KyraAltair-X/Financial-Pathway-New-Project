import { INTRO_CONFIG } from './config.js';
import { ICONS, iconSvg } from './icons.js';
import { loadIntroPrefs, saveIntroPrefs } from './prefs.js';

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function createModalManager(rootEl) {
  let backdrop = null;
  let keyHandler = null;

  function close() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    if (backdrop) {
      backdrop.remove();
      backdrop = null;
    }
  }

  function open({ title, bodyHtml, onMount }) {
    close();

    backdrop = document.createElement('div');
    backdrop.className = 'll-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title);

    backdrop.innerHTML = `
      <div class="ll-modal-card">
        <div class="ll-modal-head">
          <h3>${escapeHtml(title)}</h3>
          <button type="button" class="ll-modal-close" aria-label="Tutup">${iconSvg(ICONS.close, 22)}</button>
        </div>
        <div class="ll-modal-body">${bodyHtml}</div>
      </div>
    `;

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });

    const closeBtn = backdrop.querySelector('.ll-modal-close');
    closeBtn.addEventListener('click', close);

    keyHandler = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };
    window.addEventListener('keydown', keyHandler);

    rootEl.appendChild(backdrop);
    if (typeof onMount === 'function') {
      onMount(backdrop.querySelector('.ll-modal-body'));
    }
    closeBtn.focus();
  }

  async function openNews() {
    open({
      title: 'Pengumuman',
      bodyHtml: '<p class="ll-news-loading">Memuat pengumuman…</p>',
      onMount: async (bodyEl) => {
        try {
          const res = await fetch('data/news.json', { cache: 'no-cache' });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const list = await res.json();
          if (!Array.isArray(list) || list.length === 0) {
            bodyEl.innerHTML = '<p>Belum ada pengumuman terbaru.</p>';
            return;
          }
          bodyEl.innerHTML = list
            .map(
              (item) => `
              <article class="ll-news-item">
                <div class="ll-news-head">
                  <strong>${escapeHtml(item.versi || '')}</strong>
                  <span>${escapeHtml(item.tanggal || '')}</span>
                </div>
                <ul>
                  ${(Array.isArray(item.poin) ? item.poin : [])
                    .map((pt) => `<li>${escapeHtml(pt)}</li>`)
                    .join('')}
                </ul>
              </article>
            `
            )
            .join('');
        } catch {
          bodyEl.innerHTML = '<p>Pengumuman tidak dapat dimuat saat ini.</p>';
        }
      },
    });
  }

  function openSettings(onPrefsChanged) {
    const prefs = loadIntroPrefs();
    open({
      title: 'Pengaturan Pembuka',
      bodyHtml: `
        <label class="ll-toggle-row">
          <span>
            Lewati pembuka
            <small>Langsung menuju layar mulai saat permainan dibuka kembali.</small>
          </span>
          <input type="checkbox" class="ll-switch" data-pref="skipIntro" ${prefs.skipIntro ? 'checked' : ''}>
        </label>
        <label class="ll-toggle-row">
          <span>
            Tampilkan peringatan setiap kali
            <small>Menampilkan layar peringatan sebelum masuk ke logo permainan.</small>
          </span>
          <input type="checkbox" class="ll-switch" data-pref="alwaysWarn" ${prefs.alwaysWarn ? 'checked' : ''}>
        </label>
        <label class="ll-toggle-row">
          <span>
            Kurangi animasi
            <small>Menonaktifkan partikel bergerak dan sapuan cahaya berlebih.</small>
          </span>
          <input type="checkbox" class="ll-switch" data-pref="reduceMotion" ${prefs.reduceMotion ? 'checked' : ''}>
        </label>
        <div class="ll-modal-note">Pengaturan suara dan teks ada di ⚙️ dalam permainan.</div>
      `,
      onMount: (bodyEl) => {
        bodyEl.querySelectorAll('[data-pref]').forEach((input) => {
          input.addEventListener('change', () => {
            const current = loadIntroPrefs();
            current[input.dataset.pref] = input.checked;
            const saved = saveIntroPrefs(current);
            if (typeof onPrefsChanged === 'function') {
              onPrefsChanged(saved);
            }
          });
        });
      },
    });
  }

  function openCredits() {
    open({
      title: 'Kredit',
      bodyHtml: `
        <img class="ll-credits-logo" src="art/brand/byonds.webp" alt="${escapeHtml(INTRO_CONFIG.studio)}">
        <div class="ll-credits-block">
          <p><strong>${escapeHtml(INTRO_CONFIG.title)}</strong> · v${escapeHtml(INTRO_CONFIG.version)}</p>
          <p>Designed by <strong>${escapeHtml(INTRO_CONFIG.designer)}</strong></p>
          <p>Desain karakter Satya &amp; Aruna: ${escapeHtml(INTRO_CONFIG.designer)} (ilustrasi dibuat dengan Gemini)</p>
          <p>Judul: 本懐 (ほんかい) — ungkapan Jepang untuk cita-cita yang lama didambakan lalu tercapai: sertifikat, kampus ternama, dan gelar bergengsi. The Financial Pathways — jalur profesi keuangan.</p>
          <p>Dikembangkan dengan Google AI Studio; ditinjau bersama Claude (Anthropic).</p>
          <p>Rujukan dokumen: publikasi OECD; peraturan perundang-undangan Republik Indonesia.</p>
        </div>
        <div class="ll-credits-lic">
          Font: Inter (SIL Open Font License 1.1) · Ikon: Material Design Icons (Apache-2.0) · Grafis 3D: three.js (MIT License)
        </div>
      `,
    });
  }

  function openHelp() {
    open({
      title: 'Cara Bermain',
      bodyHtml: `
        <ol class="ll-help-list">
          <li><strong>Berangkat kerja &amp; selesaikan tugas:</strong> pilih tugas kepatuhan, konsultasi, pemeriksaan, atau sengketa sesuai tenggat untuk meraih gaji, bonus, dan reputasi.</li>
          <li><strong>Belajar &amp; raih sertifikasi:</strong> ikuti kelas malam Brevet serta Ujian Kompetensi Perpajakan (UKP) dan profesi lain agar naik jabatan atau membuka firma sendiri.</li>
          <li><strong>Bangun relasi &amp; tim:</strong> rekrut staf berpengalaman, perluas jaringan klien, dan jaga hubungan baik untuk membuka peluang karier serta bisnis baru.</li>
          <li><strong>Kelola keuangan &amp; aset:</strong> investasikan penghasilan secara cermat, perbarui perlengkapan kerja, dan tingkatkan tempat tinggal maupun kantor.</li>
          <li><strong>Simpan otomatis:</strong> progres tersimpan otomatis di peramban ini dan dapat dilanjutkan kapan saja lewat tombol <em>Lanjutkan</em>.</li>
        </ol>
      `,
    });
  }

  function openSavePicker({ hasSave, summary, engineReady, onChoose }) {
    open({
      title: 'Data Permainan',
      bodyHtml: `
        <div class="ll-save-summary-card">${escapeHtml(summary)}</div>
        <div class="ll-modal-actions">
          <button type="button" class="ll-btn-primary" data-act="continue" ${hasSave && engineReady ? '' : 'disabled'}>
            Lanjutkan
          </button>
          <button type="button" class="ll-btn-secondary" data-act="new" ${engineReady ? '' : 'disabled'}>
            Mulai baru
          </button>
        </div>
        <div class="ll-confirm-slot"></div>
      `,
      onMount: (bodyEl) => {
        const btnCont = bodyEl.querySelector('[data-act="continue"]');
        const btnNew = bodyEl.querySelector('[data-act="new"]');
        const confirmSlot = bodyEl.querySelector('.ll-confirm-slot');

        btnCont?.addEventListener('click', () => {
          if (!hasSave || !engineReady) return;
          close();
          onChoose('continue');
        });

        btnNew?.addEventListener('click', () => {
          if (!engineReady) return;
          if (!hasSave) {
            close();
            onChoose('new');
            return;
          }
          confirmSlot.innerHTML = `
            <div class="ll-confirm-box">
              <p>Data lama akan tertimpa saat permainan baru tersimpan. Lanjut?</p>
              <div class="ll-confirm-row">
                <button type="button" class="ll-btn-danger" data-confirm="yes">Ya, mulai baru</button>
                <button type="button" class="ll-btn-secondary" data-confirm="no">Batal</button>
              </div>
            </div>
          `;
          confirmSlot.querySelector('[data-confirm="yes"]').addEventListener('click', () => {
            close();
            onChoose('new');
          });
          confirmSlot.querySelector('[data-confirm="no"]').addEventListener('click', () => {
            confirmSlot.innerHTML = '';
          });
        });
      },
    });
  }

  return {
    openNews,
    openSettings,
    openCredits,
    openHelp,
    openSavePicker,
    close,
    isOpen: () => !!backdrop,
  };
}
