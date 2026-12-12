import './styles.css';
import {
  heroOf,
  readCurrentOrSavedState,
} from './heroes.js';
import {
  resolveAllHeroAssets,
  resolveHeroAssets,
  getHeroAssetsSync,
  hasAnyHijabAsset,
  hasAnyHeroVisual,
  getFaceUrlSync,
  warmFaceUrl,
  prewarmHeroPortraits,
  getKeyedUrl,
  peekKeyedUrl,
} from './assets.js';
import { buildStartHeroNode } from './startHero.js';
import { createHeroContinueAnimation } from './continueAnim.js';
import { installInGameHooks } from './ingame.js';
import { openRenameModal } from './rename.js';

let syncSequence = 0;

async function syncStartHeroAndContinue() {
  const token = ++syncSequence;
  const result = await buildStartHeroNode();
  if (token !== syncSequence) {
    result.node?.__llDispose?.();
    return;
  }

  if (window.LLIntro) {
    window.LLIntro.setStartHero(result.node);
    if (result.node) {
      window.LLIntro.setContinueAnimation(
        createHeroContinueAnimation({
          heroId: result.heroId,
          assets: result.assets,
          mode: result.mode,
        })
      );
    } else {
      window.LLIntro.setContinueAnimation(null);
    }
  }
}

function exposeHeroApi() {
  window.LLHero = {
    current() {
      const sv = readCurrentOrSavedState();
      if (!sv) return null;
      const hijabAssets = getHeroAssetsSync('aruna-hijab');
      const id = heroOf(sv, { hasHijabAssets: hasAnyHijabAsset(hijabAssets) });
      if (!id) return null;
      const assets = getHeroAssetsSync(id);
      if (!assets) return id;
      const hasAnyArt =
        hasAnyHeroVisual(assets) || Object.keys(assets.portraits || {}).length > 0;
      return hasAnyArt ? id : null;
    },
    assets(id) {
      if (!id) return null;
      const sync = getHeroAssetsSync(id);
      if (sync) return sync;
      resolveHeroAssets(id);
      return null;
    },
    faceUrl(id) {
      const targetId = id || window.LLHero.current();
      if (!targetId) return null;
      return getFaceUrlSync(targetId);
    },
    keyedUrl(rawUrl, options) {
      return getKeyedUrl(rawUrl, options);
    },
    peekKeyedUrl(rawUrl, options) {
      return peekKeyedUrl(rawUrl, options);
    },
    openRename(options) {
      return openRenameModal(options);
    },
    refresh() {
      const curId = heroOf(readCurrentOrSavedState(), {
        hasHijabAssets: hasAnyHijabAsset(getHeroAssetsSync('aruna-hijab')),
      });
      if (curId) {
        warmFaceUrl(curId);
        prewarmHeroPortraits(curId);
      }
      return syncStartHeroAndContinue();
    },
  };
}

async function initHeroSystem() {
  exposeHeroApi();

  if (window.__T) {
    installInGameHooks({ onHeroStateChanged: () => syncStartHeroAndContinue() });
  } else {
    window.addEventListener(
      'll-engine-ready',
      () => {
        installInGameHooks({ onHeroStateChanged: () => syncStartHeroAndContinue() });
        syncStartHeroAndContinue();
      },
      { once: true }
    );
  }

  // Resolve all hero assets in background so Start Screen & LLHero API get visual assets
  await resolveAllHeroAssets();

  const initialHeroId = heroOf(readCurrentOrSavedState(), {
    hasHijabAssets: hasAnyHijabAsset(getHeroAssetsSync('aruna-hijab')),
  });
  if (initialHeroId) {
    warmFaceUrl(initialHeroId);
  }

  await syncStartHeroAndContinue();

  window.addEventListener('ll-start-mounted', () => {
    syncStartHeroAndContinue();
  });

  window.addEventListener('ll-hero-view-changed', () => {
    syncStartHeroAndContinue();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroSystem, { once: true });
} else {
  initHeroSystem();
}
