import './rival.css';
import { installRivalDialogHooks } from './dialog.js';
import { installRivalSceneHooks } from './scenes.js';
import { installRivalAppMenu } from './view.js';
import { installRivalArenaHooks } from './arenas.js';
import { installDuelPuncakHooks } from './duelPuncak.js';
import { installArkyHooks } from './arky.js';

let initialized = false;

function initRivalModule() {
  if (initialized) return;
  initialized = true;

  installRivalDialogHooks();
  installRivalSceneHooks();
  installRivalAppMenu();
  installRivalArenaHooks();
  installDuelPuncakHooks();
  installArkyHooks();
}

function hasEngineLoaded() {
  try {
    return (0, eval)('typeof lookOf === "function" && typeof MENUS === "object"');
  } catch {
    return false;
  }
}

window.addEventListener('ll-engine-ready', () => {
  initRivalModule();
});

if (hasEngineLoaded() || window.__T) {
  initRivalModule();
}
