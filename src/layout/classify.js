/**
 * Pure classification and layout helper logic for landscape UI (AIS-A1a).
 * Kept DOM-free so unit tests can verify behavior in Node without JSDOM.
 */

export function isPortraitRestricted({
  width,
  height,
  coarsePointer = false,
  maxTouchPoints = 0,
} = {}) {
  const w = Number(width) || 0;
  const h = Number(height) || 0;
  if (w <= 0 || h <= 0) return false;
  if (h <= w) return false;
  const isTouchDevice = Boolean(coarsePointer) || Number(maxTouchPoints) > 0;
  return isTouchDevice || w < 768;
}

export function stripHtmlTags(input) {
  return String(input || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * AIS-U0: ikon pengganti emoji (src/ui/icons.js) menyisipkan
 * <u-t>…<i class="u-ei"><svg…/><span class="u-ei-t">(emoji)</span></i>…</u-t>.
 * Kembalikan ke teks emoji aslinya supaya pengurai judul berbasis <span> tidak salah tangkap.
 */
export function unwrapIconMarkup(html) {
  return String(html || '')
    .replace(/<i\b[^>]*class=["'][^"']*\bu-(?:ei|ic)\b[^"']*["'][^>]*>[\s\S]*?(?:<span\b[^>]*class=["'][^"']*\bu-ei-t\b[^"']*["'][^>]*>([\s\S]*?)<\/span>)?\s*<\/i>/gi, (m, emo) => emo || '')
    .replace(/<\/?u-t\b[^>]*>/gi, '');
}

export function extractPageTitle(html) {
  const src = unwrapIconMarkup(html);
  const h3Match = src.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
  if (!h3Match) return { title: '', subtitle: '' };
  const inner = h3Match[1];

  // Engine often formats <h3><span>Title</span><span class="mut">Right</span></h3>
  const spanMatches = [...inner.matchAll(/<span\b([^>]*)>([\s\S]*?)<\/span>/gi)];
  if (spanMatches.length >= 2) {
    const first = stripHtmlTags(spanMatches[0][2]);
    const secondAttrs = spanMatches[1][1] || '';
    const secondText = stripHtmlTags(spanMatches[1][2]);
    if (/mut|tm|bt-chip/i.test(secondAttrs) || spanMatches.length === 2) {
      return { title: first, subtitle: secondText };
    }
  }

  // Fallback: remove trailing mut span if present
  const withoutMut = inner.replace(/<span\b[^>]*class=["'][^"']*\bmut\b[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, '');
  const mutMatch = inner.match(/<span\b[^>]*class=["'][^"']*\bmut\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
  return {
    title: stripHtmlTags(withoutMut),
    subtitle: mutMatch ? stripHtmlTags(mutMatch[1]) : '',
  };
}

export function shouldUseTwoColOpts(optionTexts, maxSingleLineChars = 56) {
  if (!Array.isArray(optionTexts) || optionTexts.length < 4) return false;
  return optionTexts.every((raw) => {
    const text = String(raw || '').trim();
    return text.length > 0 && text.length <= maxSingleLineChars && !text.includes('\n');
  });
}

export function shouldUseQuizGrid(optionTexts, maxChars = 96) {
  if (!Array.isArray(optionTexts) || optionTexts.length < 2 || optionTexts.length > 6) {
    return false;
  }
  return optionTexts.every((raw) => {
    const text = String(raw || '').trim();
    return text.length > 0 && text.length <= maxChars;
  });
}

const WIDE_MENUS = new Set([
  'inv',
  'trophy',
  'itr',
  'books',
  'shop',
  'kodeks',
  'sim',
  'holding',
]);

const WIDE_CONTEXTS = new Set([
  'battle',
  'stageCourt',
  'stageAPA',
  'stageMAP',
  'uuReader',
]);

export function classifyPanelMode({
  html = '',
  textLength = 0,
  renderedHeight = 0,
  viewportHeight = 720,
  context = null,
  menuName = null,
  metrics = {},
} = {}) {
  const m = metrics || {};

  if (context === 'quiz' || m.hasQuizUi || m.hasTaskQuizUi) {
    return 'quiz';
  }

  const raw = String(html || '');
  const detectedWide =
    m.hasBt ||
    m.hasNgb6 ||
    m.hasLib ||
    m.hasUu ||
    m.hasMk5 ||
    m.hasBk603 ||
    m.hasItr6 ||
    m.hasSpark ||
    WIDE_MENUS.has(menuName) ||
    WIDE_CONTEXTS.has(context) ||
    /\bclass=["'][^"']*\b(bt|bt-field|ngb6|ng6|lib60|uubox6|mk5|bk603|itr6|spark)\b/i.test(raw) ||
    /\bid=["'](lib40|uuq|q5|bks603|itr603)["']/i.test(raw);

  if (detectedWide) {
    return 'wide';
  }

  if (m.isTitle) {
    return 'sheet';
  }

  if (
    m.isLobby ||
    m.isOffice ||
    m.isCreation ||
    Boolean(menuName) ||
    context === 'page' ||
    context === 'evening' ||
    context === 'indoor' ||
    context === 'outdoor'
  ) {
    return 'page';
  }

  const boxCount = m.boxCount ?? 1;
  const optCount = m.optCount ?? 0;

  if (renderedHeight > 0 && viewportHeight > 0) {
    if (renderedHeight <= viewportHeight * 0.46 && boxCount <= 1 && optCount <= 6) {
      return 'sheet';
    }
    return 'page';
  }

  if (textLength > 0 && textLength <= 260 && boxCount <= 1 && optCount <= 4) {
    return 'sheet';
  }

  return 'page';
}

export function splitTopChips(chips, viewportWidth = 1280) {
  const list = Array.isArray(chips) ? chips.filter(Boolean) : [];
  const w = Number(viewportWidth) || 1280;

  let maxPrimary = list.length;
  if (w < 780) {
    maxPrimary = 2;
  } else if (w < 1040) {
    maxPrimary = 3;
  } else if (w < 1260) {
    maxPrimary = 5;
  }

  if (list.length <= maxPrimary) {
    return { primary: list, overflow: [] };
  }

  // Keep highest-priority chips visible first while preserving display order
  const ranked = list
    .map((chip, idx) => ({ chip, idx, prio: Number(chip.priority) || 0 }))
    .sort((a, b) => b.prio - a.prio || a.idx - b.idx);

  const chosen = new Set(ranked.slice(0, maxPrimary).map((item) => item.idx));
  const primary = [];
  const overflow = [];

  list.forEach((chip, idx) => {
    if (chosen.has(idx)) primary.push(chip);
    else overflow.push(chip);
  });

  return { primary, overflow };
}

export class DialogHistoryBuffer {
  constructor(maxEntries = 200) {
    this.maxEntries = Math.max(10, Number(maxEntries) || 200);
    this.entries = [];
  }

  push(speaker, text) {
    const cleanText = String(text || '').trim();
    if (!cleanText) return null;
    const cleanSpeaker = String(speaker || '').trim();
    const last = this.entries[this.entries.length - 1];
    if (last && last.speaker === cleanSpeaker && last.text === cleanText) {
      return last;
    }
    const item = {
      speaker: cleanSpeaker,
      text: cleanText,
      ts: Date.now(),
    };
    this.entries.push(item);
    if (this.entries.length > this.maxEntries) {
      this.entries.splice(0, this.entries.length - this.maxEntries);
    }
    return item;
  }

  list() {
    return this.entries.slice();
  }

  clear() {
    this.entries.length = 0;
  }
}
