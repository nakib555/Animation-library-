/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { SpecimenProvider, useSpecimen } from './context/SpecimenContext';
import { Sidebar } from './components/Sidebar';
import { Toolbar } from './components/Toolbar';
import { SpecimenViewportSlot } from './components/SpecimenViewportSlot';
import { CELL_REGISTRY } from './data/cellRegistry';
import { computeInitialVisibleLimit } from './utils/numberMotion';

const SpecimenWorkspace: React.FC = () => {
  const { filteredEntries, resetFilters, searchQuery, colsCount } = useSpecimen();
  const initialMountLimit = computeInitialVisibleLimit(colsCount);

  return (
    <div className="specimen-shell">
      <Sidebar />

      <main className="poster">
        <div className="sticky-top-bar" data-testid="sticky-top-bar">
          <header className="poster-header">
            <div className="title-block">
              <h1>1,000 Ways to Change a Number</h1>
              <div className="subtitle">
                Number Motion Specimen · Vol. 08 · 1,000 Autonomous Boxes
              </div>
            </div>
            <div className="header-right">
              <span>1,000 independent loops · live &amp; interactive</span>
            </div>
          </header>

          <Toolbar />
        </div>

        {filteredEntries.length === 0 ? (
          <div className="empty-specimen-state" role="status">
            <p className="empty-specimen-title">
              No boxes match {searchQuery ? `“${searchQuery}”` : 'this filter'}.
            </p>
            <button type="button" className="btn is-active" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <section className="specimen-grid" id="grid" aria-label="1,000 Number Motion Boxes">
            {filteredEntries.map((entry, idx) => {
              const CellComponent = CELL_REGISTRY[entry.id];
              if (!CellComponent) return null;
              return (
                <SpecimenViewportSlot
                  key={entry.id}
                  entry={entry}
                  index={idx}
                  eagerMount={idx < initialMountLimit}
                  Component={CellComponent}
                />
              );
            })}
          </section>
        )}

        <footer className="poster-footer">
          <span>1,000 autonomous boxes · circular wave theme switching · viewport-optimized</span>
          <span>Click any box to pulse · Press / to search</span>
        </footer>
      </main>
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
