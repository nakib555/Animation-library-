import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Layers, PanelLeftClose, Search, X } from 'lucide-react';
import {
  SPECIMEN_CATALOG,
  SPECIMEN_CATEGORIES,
  SpecimenCategoryId
} from '../data/specimenCatalog';
import { SidebarTab, TOTAL_CELLS, useSpecimen } from '../context/SpecimenContext';
import { SidebarPreviewGrid } from './SidebarPreviewGrid';
import { BrandMark } from './BrandMark';
import { PWAInstallButton } from './PWAInstallButton';

const QUICK_RANGES = [
  { label: '001', targetId: 1 },
  { label: '101', targetId: 101 },
  { label: '201', targetId: 201 },
  { label: '301', targetId: 301 },
  { label: '401', targetId: 401 },
  { label: '501', targetId: 501 },
  { label: '601', targetId: 601 },
  { label: '701', targetId: 701 },
  { label: '801', targetId: 801 },
  { label: '901', targetId: 901 },
  { label: '951', targetId: 951 },
  { label: '1000', targetId: 1000 }
];

const QUICK_SEARCH_EXAMPLES = ['#42', '100–120', 'orbit', 'wave'] as const;

export const Sidebar: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredEntries,
    globalSearchMatches,
    categoryNameMap,
    sidebarCollapsed,
    setSidebarCollapsed,
    sidebarTab,
    setSidebarTab,
    mobileDrawerOpen,
    setMobileDrawerOpen,
    activeJumpId,
    jumpToCell,
    resetFilters
  } = useSpecimen();

  const [highlightIdx, setHighlightIdx] = useState(0);
  const specimenTabRef = useRef<HTMLButtonElement | null>(null);
  const searchTabRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of SPECIMEN_CATALOG) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const hasSearch = searchQuery.trim().length > 0;

  const matchedCategoryCounts = useMemo(() => {
    if (!hasSearch) return categoryCounts;
    const counts = new Map<string, number>();
    for (const entry of globalSearchMatches) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    return counts;
  }, [hasSearch, globalSearchMatches, categoryCounts]);

  useEffect(() => {
    setHighlightIdx(0);
  }, [searchQuery]);

  const safeHighlightIdx =
    globalSearchMatches.length > 0 ? Math.min(highlightIdx, globalSearchMatches.length - 1) : 0;

  const switchTab = (next: SidebarTab, focusSearchInput = false) => {
    setSidebarTab(next);
    if (next === 'search' && focusSearchInput) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next: SidebarTab = sidebarTab === 'specimen' ? 'search' : 'specimen';
      setSidebarTab(next);
      window.requestAnimationFrame(() => {
        (next === 'specimen' ? specimenTabRef.current : searchTabRef.current)?.focus();
      });
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSidebarTab('specimen');
      window.requestAnimationFrame(() => specimenTabRef.current?.focus());
    } else if (e.key === 'End') {
      e.preventDefault();
      setSidebarTab('search');
      window.requestAnimationFrame(() => searchTabRef.current?.focus());
    }
  };

  const closeDrawerAndRestoreFocus = () => {
    setMobileDrawerOpen(false);
    window.requestAnimationFrame(() => {
      document.getElementById('btnSidebarMobile')?.focus();
    });
  };

  const selectCategory = (cat: SpecimenCategoryId, matchCount: number) => {
    if (hasSearch && matchCount === 0) {
      setSearchQuery('');
    }
    setSelectedCategory(cat);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const total = globalSearchMatches.length;
    if (total === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx(prev => (prev + 1) % total);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx(prev => (prev - 1 + total) % total);
    } else if (e.key === 'Enter') {
      const target = globalSearchMatches[safeHighlightIdx];
      if (target) {
        e.preventDefault();
        jumpToCell(target.id, { preserveSearch: true });
      }
    }
  };

  const handlePickExample = (query: string) => {
    setSearchQuery(query);
    window.requestAnimationFrame(() => searchInputRef.current?.focus());
  };

  const hasActiveFilter = hasSearch || selectedCategory !== 'all';

  return (
    <>
      {mobileDrawerOpen && (
        <div
          className="sidebar-backdrop"
          onClick={closeDrawerAndRestoreFocus}
          aria-hidden="true"
        />
      )}

      <aside
        id="specimen-sidebar"
        className={`specimen-sidebar${sidebarCollapsed ? ' is-collapsed' : ''}${mobileDrawerOpen ? ' is-drawer-open' : ''}`}
        aria-label="Specimen Navigation and Search"
      >
        <div className="sidebar-head">
          <div className="sidebar-brand">
            <BrandMark size={28} className="sidebar-brand-mark" />
            <div className="sidebar-brand-text">
              <span className="sidebar-title">1,000 Ways</span>
              <span className="sidebar-count" data-testid="sidebar-match-count">
                {filteredEntries.length.toLocaleString()} / {TOTAL_CELLS.toLocaleString()} specimens
              </span>
            </div>
          </div>

          <button
            id="btnSidebarCollapse"
            type="button"
            className="sidebar-icon-btn desktop-only"
            onClick={() => {
              setSidebarCollapsed(true);
              window.requestAnimationFrame(() => {
                document.getElementById('btnSidebarExpand')?.focus();
              });
            }}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <PanelLeftClose size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="sidebar-icon-btn mobile-only"
            onClick={closeDrawerAndRestoreFocus}
            aria-label="Close navigation drawer"
            title="Close drawer"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Design-System Segmented Tab Navigation */}
        <div className="sidebar-tabs-wrap">
          <div
            className="sidebar-tabs"
            role="tablist"
            aria-label="Sidebar sections"
            onKeyDown={handleTabKeyDown}
          >
            <span
              className={`sidebar-tab-indicator${sidebarTab === 'search' ? ' is-search' : ''}`}
              aria-hidden="true"
            />
            <button
              ref={specimenTabRef}
              id="sidebar-tab-specimen"
              type="button"
              role="tab"
              aria-selected={sidebarTab === 'specimen'}
              aria-controls="sidebar-panel-specimen"
              tabIndex={sidebarTab === 'specimen' ? 0 : -1}
              className={`sidebar-tab-btn${sidebarTab === 'specimen' ? ' is-active' : ''}`}
              onClick={() => switchTab('specimen')}
            >
              <Layers size={13} aria-hidden="true" />
              <span>Specimen</span>
            </button>
            <button
              ref={searchTabRef}
              id="sidebar-tab-search"
              type="button"
              role="tab"
              aria-selected={sidebarTab === 'search'}
              aria-controls="sidebar-panel-search"
              tabIndex={sidebarTab === 'search' ? 0 : -1}
              className={`sidebar-tab-btn${sidebarTab === 'search' ? ' is-active' : ''}`}
              onClick={() => switchTab('search', true)}
            >
              <Search size={13} aria-hidden="true" />
              <span>Search</span>
              {hasSearch && (
                <span className="sidebar-tab-count" data-testid="search-tab-count">
                  {globalSearchMatches.length.toLocaleString()}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tab Panel: Specimen Browser */}
        <div
          id="sidebar-panel-specimen"
          role="tabpanel"
          aria-labelledby="sidebar-tab-specimen"
          hidden={sidebarTab !== 'specimen'}
          className="sidebar-tabpanel"
        >
          <div className="sidebar-section">
            <div className="sidebar-section-head">
              <span>Quick Jump</span>
              {hasActiveFilter && (
                <button
                  type="button"
                  className="sidebar-reset-link"
                  onClick={resetFilters}
                >
                  Reset
                </button>
              )}
            </div>
            <div className="sidebar-jumps" role="group" aria-label="Jump to cell range">
              {QUICK_RANGES.map(item => {
                const isActive = activeJumpId === item.targetId;
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`sidebar-jump-btn${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => jumpToCell(item.targetId)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <nav className="sidebar-nav" aria-label="Chapters">
            <button
              type="button"
              className={`sidebar-cat-btn${selectedCategory === 'all' ? ' active' : ''}`}
              onClick={() => selectCategory('all', globalSearchMatches.length)}
            >
              <span className="sidebar-cat-name">All Specimens</span>
              <span className="sidebar-cat-meta">
                {hasSearch
                  ? `${globalSearchMatches.length.toLocaleString()}/${TOTAL_CELLS.toLocaleString()}`
                  : TOTAL_CELLS.toLocaleString()}
              </span>
            </button>

            {SPECIMEN_CATEGORIES.map(cat => {
              const totalCount = categoryCounts.get(cat.id) ?? 0;
              const matchCount = matchedCategoryCounts.get(cat.id) ?? 0;
              const active = selectedCategory === cat.id;
              const isEmptyMatch = hasSearch && matchCount === 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`sidebar-cat-btn${active ? ' active' : ''}${isEmptyMatch ? ' is-empty-match' : ''}`}
                  onClick={() => selectCategory(cat.id, matchCount)}
                >
                  <span className="sidebar-cat-name">{cat.name}</span>
                  <span className="sidebar-cat-meta">
                    {hasSearch ? `${cat.range} · ${matchCount}/${totalCount}` : `${cat.range} · ${totalCount}`}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Panel: Live All-Results Search Gallery */}
        <div
          id="sidebar-panel-search"
          role="tabpanel"
          aria-labelledby="sidebar-tab-search"
          hidden={sidebarTab !== 'search'}
          className="sidebar-tabpanel sidebar-search-panel"
        >
          <div className="sidebar-search-header">
            <div className="sidebar-search-wrap">
              <label htmlFor="specimen-search-input" className="sr-only">
                Search {TOTAL_CELLS} boxes by number, range, name, or chapter
              </label>
              <Search size={14} className="sidebar-search-icon" aria-hidden="true" />
              <input
                ref={searchInputRef}
                id="specimen-search-input"
                type="search"
                className="sidebar-search"
                placeholder="Name, #42, 100–120"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                autoComplete="off"
                aria-controls="sidebar-search-preview"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="sidebar-clear-btn"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              )}
            </div>

            {!hasSearch && (
              <div className="search-examples" aria-label="Quick search examples">
                {QUICK_SEARCH_EXAMPLES.map(example => (
                  <button
                    key={example}
                    type="button"
                    className="search-example-btn"
                    onClick={() => handlePickExample(example)}
                  >
                    {example}
                  </button>
                ))}
              </div>
            )}

            {selectedCategory !== 'all' && (
              <div className="search-scope-banner" role="status">
                <span>
                  Grid filtered: <strong>{categoryNameMap[selectedCategory] ?? selectedCategory}</strong>
                </span>
                <button
                  type="button"
                  className="sidebar-reset-link"
                  onClick={() => setSelectedCategory('all')}
                >
                  All {TOTAL_CELLS}
                </button>
              </div>
            )}

            <div className="sidebar-preview-head">
              <span data-testid="search-preview-count">
                {hasSearch
                  ? `${globalSearchMatches.length.toLocaleString()} ${globalSearchMatches.length === 1 ? 'match' : 'matches'} · all live`
                  : `All ${TOTAL_CELLS.toLocaleString()} · live preview`}
              </span>
              {globalSearchMatches.length > 0 && (
                <span className="sidebar-preview-kbd">↑↓ · Enter</span>
              )}
            </div>
          </div>

          <SidebarPreviewGrid
            entries={globalSearchMatches}
            searchQuery={searchQuery}
            categoryNameMap={categoryNameMap}
            highlightIdx={safeHighlightIdx}
            activeJumpId={activeJumpId}
            isActiveTab={sidebarTab === 'search'}
            onHighlight={setHighlightIdx}
            onJump={id => jumpToCell(id, { preserveSearch: true })}
            onClearSearch={() => {
              setSearchQuery('');
              searchInputRef.current?.focus();
            }}
            onPickExample={handlePickExample}
          />
        </div>

        <PWAInstallButton variant="sidebar" />
      </aside>
    </>
  );
};
