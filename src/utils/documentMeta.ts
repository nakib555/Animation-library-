import type { SpecimenTheme } from '../context/SpecimenContext';

export const APP_DOCUMENT_NAME = '1,000 Ways to Change a Number';
export const APP_SHORT_NAME = '1000 Ways';
export const APP_EDITION_LABEL = 'Motion Specimen · Interactive Typographic Archive';

export const THEME_META_COLORS: Readonly<Record<SpecimenTheme, string>> = {
  light: '#f6f4ef',
  dark: '#11151d',
  christmas: '#0f261b'
};

export const THEME_STATUS_BAR_STYLES: Readonly<
  Record<SpecimenTheme, 'default' | 'black-translucent'>
> = {
  light: 'default',
  dark: 'black-translucent',
  christmas: 'black-translucent'
};

/**
 * Synchronously syncs root data-theme, color-scheme, theme-color, and iOS
 * standalone status bar meta tags so top browser chrome matches the theme.
 */
export function applyDocumentThemeMeta(theme: SpecimenTheme, doc?: Document): void {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : null);
  if (!targetDoc) return;

  const metaColor = THEME_META_COLORS[theme];
  const root = targetDoc.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme === 'light' ? 'light' : 'dark';

  const existingThemeMetas = Array.from(
    targetDoc.querySelectorAll('meta[name="theme-color"]')
  );
  if (existingThemeMetas.length > 0) {
    existingThemeMetas[0].setAttribute('content', metaColor);
    for (let i = 1; i < existingThemeMetas.length; i += 1) {
      existingThemeMetas[i].remove?.();
    }
  } else if (targetDoc.head) {
    const meta = targetDoc.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    meta.setAttribute('content', metaColor);
    targetDoc.head.appendChild(meta);
  }

  const appleBarMeta = targetDoc.querySelector(
    'meta[name="apple-mobile-web-app-status-bar-style"]'
  );
  if (appleBarMeta) {
    appleBarMeta.setAttribute('content', THEME_STATUS_BAR_STYLES[theme]);
  }
}

export function formatDocumentTitle(options: {
  selectedCategory: string;
  categoryName?: string;
  searchQuery: string;
}): string {
  const trimmed = options.searchQuery.trim();
  if (trimmed.length > 0) {
    return `Search “${trimmed}” — ${APP_DOCUMENT_NAME}`;
  }
  if (options.selectedCategory !== 'all' && options.categoryName) {
    return `${options.categoryName} — ${APP_DOCUMENT_NAME}`;
  }
  return `${APP_DOCUMENT_NAME} — Motion Specimen`;
}
