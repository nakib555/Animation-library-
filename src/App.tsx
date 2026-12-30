/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { SpecimenProvider, useSpecimen } from './context/SpecimenContext';
import { Sidebar } from './components/Sidebar';
import { Toolbar } from './components/Toolbar';
import { VirtualizedSpecimenGrid } from './components/VirtualizedSpecimenGrid';
import { BrandMark } from './components/BrandMark';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { APP_DOCUMENT_NAME, APP_EDITION_LABEL } from './utils/documentMeta';

const SpecimenWorkspace: React.FC = () => {
  const {
    filteredEntries,
    resetFilters,
    searchQuery,
    sidebarCollapsed,
    setSidebarCollapsed,
    setSidebarTab,
    setMobileDrawerOpen
  } = useSpecimen();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openSearch = () => {
    setSidebarTab('search');
    if (window.innerWidth <= 1080) {
      setMobileDrawerOpen(true);
    } else if (sidebarCollapsed) {
      setSidebarCollapsed(false);
    }
    window.requestAnimationFrame(() => {
      const input = document.getElementById('specimen-search-input') as HTMLInputElement | null;
      input?.focus();
      input?.select();
    });
  };

  return (
    <div className="specimen-shell">
      <Sidebar />

      <main className="poster">
        <div
          className={`sticky-top-bar${isScrolled ? ' is-scrolled' : ''}`}
          data-testid="sticky-top-bar"
        >
          <header className="poster-header">
            <div className="brand-lockup">
              <BrandMark size={38} className="header-brand-mark" />
              <div className="title-block">
                <h1>{APP_DOCUMENT_NAME}</h1>
                <p className="subtitle">{APP_EDITION_LABEL}</p>
              </div>
            </div>

            <div className="header-right">
              <PWAInstallButton variant="header" />
              <span className="header-count" aria-live="polite">
                {filteredEntries.length.toLocaleString()}
                <span className="header-count-total">
                  <span className="header-count-sep"> / </span>
                  1,000
                </span>
              </span>
              <span className="header-divider" aria-hidden="true" />
              <button
                type="button"
                className="header-search-link"
                onClick={openSearch}
                aria-label="Search specimens (shortcut: slash)"
              >
                <span>Search</span>
                <kbd className="header-kbd">/</kbd>
              </button>
            </div>
          </header>

          <Toolbar />
        </div>

        {filteredEntries.length === 0 ? (
          <div className="empty-specimen-state" role="status">
            <p className="empty-specimen-title">
              No boxes match {searchQuery ? `“${searchQuery}”` : 'this filter'}.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <VirtualizedSpecimenGrid />
        )}

        <footer className="poster-footer">
          <span>{APP_DOCUMENT_NAME} · 1,000 autonomous boxes · circular wave switching</span>
          <span>Click any box to pulse · Press / to search</span>
        </footer>
      </main>

      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <SpecimenProvider>
      <SpecimenWorkspace />
    </SpecimenProvider>
  );
}
