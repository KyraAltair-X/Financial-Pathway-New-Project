// AIS-U1 — logika murni bar status (bisa diuji di node).

/** Selisih nilai yang layak dianimasikan; null/undefined sebelumnya = render pertama (tanpa animasi). */
export function hudValueDelta(prev, next) {
  if (prev == null || next == null) return 0;
  const a = Number(prev);
  const b = Number(next);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  const d = b - a;
  return Math.abs(d) < 0.5 ? 0 : d;
}

/** "+Rp1,2 jt" / "−3" — pemformat angka diberikan pemanggil. */
export function formatDelta(delta, fmt = (v) => String(Math.round(v))) {
  const sign = delta > 0 ? '+' : '−';
  return sign + fmt(Math.abs(delta));
}
