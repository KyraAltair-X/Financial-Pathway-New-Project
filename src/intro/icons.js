import {
  mdiBullhornOutline,
  mdiCogOutline,
  mdiInformationOutline,
  mdiHelpCircleOutline,
  mdiFullscreen,
  mdiFullscreenExit,
  mdiCheckCircleOutline,
  mdiChevronDown,
  mdiClose,
  mdiFountainPenTip,
  mdiTabletDashboard,
} from '@mdi/js';

export const ICONS = {
  bullhorn: mdiBullhornOutline,
  cog: mdiCogOutline,
  info: mdiInformationOutline,
  help: mdiHelpCircleOutline,
  fullscreen: mdiFullscreen,
  fullscreenExit: mdiFullscreenExit,
  checkCircle: mdiCheckCircleOutline,
  chevronDown: mdiChevronDown,
  close: mdiClose,
  pen: mdiFountainPenTip,
  tablet: mdiTabletDashboard,
};

export function iconSvg(pathData, size = 24, className = '') {
  const cls = className ? ` class="${className}"` : '';
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false"${cls}><path d="${pathData}" fill="currentColor"/></svg>`;
}
