import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_DOCUMENT_NAME,
  APP_SHORT_NAME,
  THEME_META_COLORS,
  THEME_STATUS_BAR_STYLES,
  applyDocumentThemeMeta,
  formatDocumentTitle
} from './documentMeta';

test('short name stays within 12-character mobile home screen limit', () => {
  assert.ok(APP_SHORT_NAME.length <= 12);
});

test('theme meta colors map every supported theme', () => {
  assert.equal(THEME_META_COLORS.light, '#f6f4ef');
  assert.equal(THEME_META_COLORS.dark, '#11151d');
  assert.equal(THEME_META_COLORS.christmas, '#0f261b');
});

test('status bar styles match light and dark theme surfaces', () => {
  assert.equal(THEME_STATUS_BAR_STYLES.light, 'default');
  assert.equal(THEME_STATUS_BAR_STYLES.dark, 'black-translucent');
  assert.equal(THEME_STATUS_BAR_STYLES.christmas, 'black-translucent');
});

test('applyDocumentThemeMeta updates root attribute, color-scheme, theme-color, and status bar meta', () => {
  const attrs = new Map<string, string>();
  const themeMetaAttrs = new Map<string, string>();
  const appleMetaAttrs = new Map<string, string>();
  let removedDuplicate = false;

  const themeMeta = {
    setAttribute: (k: string, v: string) => themeMetaAttrs.set(k, v),
    remove: () => {}
  };
  const dupThemeMeta = {
    setAttribute: () => {},
    remove: () => {
      removedDuplicate = true;
    }
  };
  const appleMeta = {
    setAttribute: (k: string, v: string) => appleMetaAttrs.set(k, v)
  };

  const fakeDoc = {
    documentElement: {
      style: { colorScheme: '' },
      setAttribute: (k: string, v: string) => attrs.set(k, v)
    },
    head: null,
    querySelectorAll: (sel: string) =>
      sel === 'meta[name="theme-color"]' ? [themeMeta, dupThemeMeta] : [],
    querySelector: (sel: string) =>
      sel === 'meta[name="apple-mobile-web-app-status-bar-style"]' ? appleMeta : null
  } as unknown as Document;

  applyDocumentThemeMeta('christmas', fakeDoc);

  assert.equal(attrs.get('data-theme'), 'christmas');
  assert.equal(fakeDoc.documentElement.style.colorScheme, 'dark');
  assert.equal(themeMetaAttrs.get('content'), '#0f261b');
  assert.equal(removedDuplicate, true);
  assert.equal(appleMetaAttrs.get('content'), 'black-translucent');
});

test('formatDocumentTitle returns canonical default title', () => {
  assert.equal(
    formatDocumentTitle({ selectedCategory: 'all', searchQuery: '' }),
    `${APP_DOCUMENT_NAME} — Motion Specimen`
  );
});

test('formatDocumentTitle reflects active chapter filter', () => {
  assert.equal(
    formatDocumentTitle({
      selectedCategory: 'core-mechanics',
      categoryName: 'Core Mechanics',
      searchQuery: '   '
    }),
    `Core Mechanics — ${APP_DOCUMENT_NAME}`
  );
});

test('formatDocumentTitle prioritizes search query over chapter filter', () => {
  assert.equal(
    formatDocumentTitle({
      selectedCategory: 'core-mechanics',
      categoryName: 'Core Mechanics',
      searchQuery: 'orbit'
    }),
    `Search “orbit” — ${APP_DOCUMENT_NAME}`
  );
});
