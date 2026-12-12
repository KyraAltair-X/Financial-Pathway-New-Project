# Minta Claude mereview hasil AI Studio

Setiap tugas AI Studio (A0d, U0–U5, A4, B2–B6, Z) diakhiri agen AI Studio dengan commit & push ke GitHub. Setelah itu:

1. Pastikan di github.com repo `ledger-legacy` sudah ada commit baru berawalan `AIS-` (mis. "AIS-A1: landscape") dan CHANGELOG.md bertambah.
2. Di percakapan Claude, tulis misalnya:
   > Tolong review repo KyraAltair-X/ledger-legacy setelah AIS-A1.
3. Sekali saja: (a) buka **claude.ai/customize/connectors** → **GitHub** → **Connect** → setujui di GitHub (bila GitHub tidak tercantum, buka **claude.ai/code** dan ikuti ajakan "connect GitHub"); (b) pasang aplikasi **Claude** di GitHub: **github.com/apps/claude/installations/new** → akun KyraAltair-X → **Only select repositories** → `ledger-legacy` → **Install**. Setelah itu setiap permintaan review cukup disetujui saat jendela izinnya muncul.
4. Bila akses tidak bisa diberikan: di github.com buka repo → tombol hijau **Code → Download ZIP**, lalu unggah ZIP itu ke percakapan Claude.

Yang dicek Claude:
- isi tidak berkurang (angka parity), save lama tetap jalan, tidak ada panggilan AI/API yang menyelinap;
- kualitas hasil tugas itu (tampilan, animasi, suara, musik) dan bug yang terlihat dari kode;
- saran perbaikan dalam bentuk prompt siap-tempel untuk AI Studio.

Opsional tapi membantu: kirim juga tangkapan layar pratinjau (mis. layar yang terasa aneh) dan isi tabel `?parity`.
