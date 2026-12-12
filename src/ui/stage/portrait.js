// Potret tokoh di panggung dan avatar kecil di daftar.
// Urutan: potret gambar (portraits/<id>/<ekspresi>) → gambar kunci protagonis (hero/<id>/key)
// → kartu (cards/<id>) → placeholder siluet palet. Markup yang sama melayani dua konteks:
// di #chars (dan .u-full) tampil sosok; di tempat lain tampil avatar bulat.
import { portraitFilesOf, hasPortraits, heroArtOf, cardUrlOf } from '../../art/manifest.js';
import { resolvePortraitExpr, blinkFrameFor } from '../../art/manifestLogic.js';
import { getPortraitSetSync, loadPortraitSet, onPortraitSetReady } from '../../art/portraitSet.js';
import { artIdOf, paletteFor, initialsOf, shortName, silhouetteVariant, HERO_ART_IDS } from './whoLogic.js';
import { silhouetteHtml, monogramHtml, esc } from './placeholder.js';
import { getCostume } from '../collect/costume.js';

let ctx = {
  heroId: () => null,
  rivalId: () => null,
  heroFace: () => null,
  engineName: () => '',
  engineRole: () => '',
};

export function configurePortraits(c) {
  ctx = { ...ctx, ...c };
}

function phaseOf(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
  return ((h % 37) / 10).toFixed(1);
}

/** Rencana tampilan untuk satu id gambar. */
export function artPlan(artId) {
  if (!artId) return { kind: 'ph' };
  if (hasPortraits(artId)) return { kind: 'img', files: portraitFilesOf(artId) };
  if (HERO_ART_IDS.includes(artId)) {
    // U4: kostum dari lemari (key-<kostum>.png) bila ada, cadangan key.png
    const cos = getCostume(artId);
    const alt = cos && cos !== 'ikonik' ? heroArtOf(artId, `key-${cos}`) : null;
    const key = alt || heroArtOf(artId, 'key');
    if (key) return { kind: 'key', files: { neutral: key }, setId: alt ? `${artId}@${cos}` : artId };
  }
  const card = cardUrlOf(artId);
  if (card) return { kind: 'card', url: card };
  return { kind: 'ph' };
}

export function ensureSet(artId, plan, priority = true) {
  if (!plan || (plan.kind !== 'img' && plan.kind !== 'key')) return null;
  const sid = plan.setId || artId;
  const ready = getPortraitSetSync(sid);
  if (ready) return ready;
  loadPortraitSet(sid, plan.files, { kind: plan.kind, priority });
  return null;
}

/** Identitas tokoh dari objek look mesin (lihat penanda __llWho di index.js). */
export function identify(p, whoHint) {
  const who = whoHint || (p && p.__llWho) || (p && p.cid === 'arky' ? 'arky' : null) || null;
  let artId = null;
  if (p && p.__llIsRival && p.__llWho) artId = p.__llWho;
  else if (p && (p.__llIsArky || p.cid === 'arky')) artId = 'arky';
  else artId = artIdOf(who, { heroId: ctx.heroId(), rivalId: ctx.rivalId() });
  return { who, artId };
}

function figureHtml(plan, set, ex, name, look, pal) {
  if ((plan.kind === 'img' || plan.kind === 'key') && set) {
    const key = plan.kind === 'key' ? 'neutral' : resolvePortraitExpr(set.urls, ex) || Object.keys(set.urls)[0];
    const src = set.urls[key];
    const bk = plan.kind === 'img' ? blinkFrameFor(set.urls, key) : null;
    return {
      ex: key,
      blink: Boolean(bk),
      html:
        `<img class="u-por-img" src="${src}" alt="${esc(name)}" draggable="false">` +
        (bk ? `<img class="u-por-blink" src="${set.urls[bk]}" alt="" draggable="false">` : ''),
    };
  }
  if (plan.kind === 'card') {
    return { ex, blink: false, html: `<div class="u-por-cardf"><img class="u-por-cardimg" src="${plan.url}" alt="${esc(name)}" draggable="false"></div>` };
  }
  const variant = silhouetteVariant(look, pal.g);
  const tie = (look && look.g ? look.g : pal.g) === 'm' && !(look && look.tie === 'none');
  return { ex, blink: false, html: silhouetteHtml(variant, tie) };
}

function avatarHtml(plan, set, artId, name, who) {
  let face = set && set.face ? set.face : null;
  if (!face && who === 'me') face = ctx.heroFace() || null;
  if (face) return `<img class="u-av-img" src="${face}" alt="" draggable="false">`;
  return monogramHtml(initialsOf(name));
}

/**
 * Markup potret. opts: { who, name, role, full }.
 * Mengembalikan string HTML (dipakai pembungkus portrait() mesin).
 */
export function portraitHtml(p, expr, opts = {}) {
  const { who, artId } = identify(p, opts.who);
  const plan = artPlan(artId);
  const set = ensureSet(artId, plan, true);
  const pal = paletteFor(artId, p);
  const name = opts.name || (who ? ctx.engineName(who) : '') || pal.name || '';
  const role = opts.role != null ? opts.role : who ? ctx.engineRole(who) : '';
  const reqEx = String(expr || 'neutral');
  const fig = figureHtml(plan, set, reqEx, name, p, pal);
  const waiting = (plan.kind === 'img' || plan.kind === 'key') && !set;
  const kind = waiting ? 'ph' : plan.kind;
  const ar = set && set.w && set.h ? (set.w / set.h).toFixed(4) : '';
  const style =
    `--u-a:${pal.pal[0]};--u-b:${pal.pal[1]};--u-c:${pal.pal[2]};--u-aura:${pal.aura};--u-ph:-${phaseOf(artId || who || name || 'x')}s` +
    (ar ? `;--u-ar:${ar}` : '');
  const attrs = [
    `class="u-por u-por--${kind}${opts.full ? ' u-full' : ''}"`,
    artId ? `data-u-art="${esc(artId)}"` : '',
    who ? `data-u-who="${esc(who)}"` : '',
    `data-u-ex="${esc(fig.ex)}"`,
    `data-u-req="${esc(reqEx)}"`,
    `data-u-plan="${plan.kind}"`,
    waiting ? 'data-u-wait="1"' : '',
    fig.blink ? 'data-u-blink="1"' : '',
    `style="${style}"`,
  ]
    .filter(Boolean)
    .join(' ');
  const plate =
    kind === 'ph' && name
      ? `<div class="u-por-plate"><b>${esc(shortName(name))}</b>${role ? `<small>${esc(role)}</small>` : ''}</div>`
      : '';
  return (
    `<div ${attrs}>` +
    `<div class="u-por-fig"><div class="u-por-life"><div class="u-por-talk"><div class="u-por-react">${fig.html}</div></div></div></div>` +
    plate +
    `<span class="u-por-av" aria-hidden="true">${avatarHtml(plan, set, artId, name, who)}</span>` +
    `</div>`
  );
}

/** Ganti isi .u-por yang menunggu begitu set gambarnya siap (tanpa mengganti elemen luarnya). */
function hydrate(set) {
  const artId = String(set.id).split('@')[0];
  const els = document.querySelectorAll(`.u-por[data-u-wait="1"][data-u-art="${CSS.escape(artId)}"]`);
  els.forEach((el) => {
    const plan = artPlan(artId);
    if ((plan.setId || artId) !== set.id) return; // set kostum lain
    const name = el.querySelector('.u-por-plate b')?.textContent || el.querySelector('.u-por-img')?.alt || '';
    const fig = figureHtml(plan, set, el.dataset.uReq || 'neutral', name, null, paletteFor(artId));
    const react = el.querySelector('.u-por-react');
    if (react) {
      react.innerHTML = fig.html;
      react.classList.add('u-por-in');
      setTimeout(() => react.classList.remove('u-por-in'), 400);
    }
    el.classList.remove('u-por--ph');
    el.classList.add(`u-por--${plan.kind}`);
    el.dataset.uEx = fig.ex;
    if (fig.blink) el.dataset.uBlink = '1';
    else delete el.dataset.uBlink;
    if (set.w && set.h) el.style.setProperty('--u-ar', (set.w / set.h).toFixed(4));
    el.removeAttribute('data-u-wait');
    el.querySelector('.u-por-plate')?.remove();
    const av = el.querySelector('.u-por-av');
    if (av && set.face) av.innerHTML = `<img class="u-av-img" src="${set.face}" alt="" draggable="false">`;
  });
}

let hydrateHooked = false;
export function installPortraitHydration() {
  if (hydrateHooked) return;
  hydrateHooked = true;
  onPortraitSetReady(hydrate);
}

/** Pramuat set gambar untuk tokoh yang mungkin segera tampil. */
export function warmArt(artIds) {
  for (const id of artIds) {
    const plan = artPlan(id);
    ensureSet(id, plan, false);
  }
}
