export function readEngineVersion() {
  try {
    const v = (0, eval)('typeof ENGINE_VERSION !== "undefined" ? ENGINE_VERSION : null');
    if (v) return String(v);
  } catch {
    // Fallback if engine has not loaded yet
  }
  return '6.0.3';
}

export const INTRO_CONFIG = {
  studio: 'BYONDS',
  designer: 'Arky Ristiandicta',
  title: '本懐 Phantasy: The Financial Pathways',
  titleMain: '本懐 Phantasy',
  titleSub: 'The Financial Pathways',
  titleJp: '本懐',
  titleEn: 'Phantasy',
  titleKana: 'ほんかい',
  tagline: '',
  get version() {
    return readEngineVersion();
  },
  build: '20261130',
};
