// Pilihan kostum protagonis (lemari di Perlengkapan). localStorage 'll_hero_costume' = { idTokoh: kostum }.
export const COSTUME_KEY = 'll_hero_costume';

export function getCostume(id) {
  try {
    const m = JSON.parse(localStorage.getItem(COSTUME_KEY) || '{}');
    return m && typeof m === 'object' ? m[id] || 'ikonik' : 'ikonik';
  } catch {
    return 'ikonik';
  }
}

export function setCostume(id, c) {
  try {
    const m = JSON.parse(localStorage.getItem(COSTUME_KEY) || '{}') || {};
    m[id] = c;
    localStorage.setItem(COSTUME_KEY, JSON.stringify(m));
  } catch {
    /* abaikan */
  }
}
