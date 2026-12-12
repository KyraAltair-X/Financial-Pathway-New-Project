// AIS-U1 — logika murni bingkai (bisa diuji di node).

/** Nada toast dari emoji/kata di awal pesan mesin. */
export function toastTone(msg) {
  const s = String(msg || '').trim();
  if (/^(✅|✔|🎉|🏆|💾|📈|⬆|🥇|👍|✨)/u.test(s) || /^(berhasil|lulus|selesai|tersimpan)\b/i.test(s)) return 'ok';
  if (/^(❌|⛔|🚫|💸|📉|✗|✘)/u.test(s) || /^(gagal|kalah|ditolak)\b/i.test(s)) return 'bad';
  if (/^(⚠|❗|⏳|⌛|🔒)/u.test(s) || /^(awas|perhatian|belum|tidak cukup)\b/i.test(s)) return 'warn';
  return '';
}

/** Kunci pembanding pesan beruntun (abaikan spasi & angka yang berubah sedikit). */
export function dedupeKey(msg) {
  return String(msg || '').replace(/\s+/g, ' ').trim().toLowerCase();
}
