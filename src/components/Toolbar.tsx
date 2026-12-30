import React from 'react';
import { Menu, PanelLeftOpen } from 'lucide-react';
import {
  SpecimenTheme,
  SpeedMultiplier,
  TOTAL_CELLS,
  useSpecimen
} from '../context/SpecimenContext';

const SPEEDS: Array<{ value: SpeedMultiplier; label: string }> = [
  { value: 1.45, label: '0.7x' },
  { value: 1, label: '1x' },
  { value: 0.65, label: '1.5x' }
];

const THEMES: Array<{ value: SpecimenTheme; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'christmas', label: 'Christmas' }
];

export const Toolbar: React.FC = () => {
  const {
    globalRunning,
    setGlobalRunning,
    speedMul,
    setSpeedMul,
    theme,
    setTheme,
    pulseAll,
    filteredEntries,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileDrawerOpen,
    setMobileDrawerOpen
  } = useSpecimen();

  return (
    <div className="toolbar" role="region" aria-label="Animation and Theme Controls">
      <div className="toolbar-group">
        {sidebarCollapsed && (
          <button
            id="btnSidebarExpand"
            className="btn sidebar-toggle-desktop"
            type="button"
            aria-expanded={false}
            aria-controls="specimen-sidebar"
            onClick={() => {
              setSidebarCollapsed(false);
              window.requestAnimationFrame(() => {
                document.getElementById('btnSidebarCollapse')?.focus();
              });
            }}
          >
            <PanelLeftOpen size={15} aria-hidden="true" />
            <span>Index</span>
          </button>
        )}

        <button
          id="btnSidebarMobile"
          className="btn sidebar-toggle-mobile"
          type="button"
          aria-expanded={mobileDrawerOpen}
          aria-controls="specimen-sidebar"
          onClick={() => setMobileDrawerOpen(prev => !prev)}
        >
          <Menu size={15} aria-hidden="true" />
          <span>Index</span>
        </button>

        <button
          id="btnTriggerAll"
          className="btn btn-primary"
          type="button"
          onClick={pulseAll}
        >
          Pulse All
        </button>

        <button
          id="btnGlobalRun"
          className={`btn btn-accent${globalRunning ? ' active' : ''}`}
          type="button"
          aria-pressed={globalRunning}
          onClick={() => setGlobalRunning(prev => !prev)}
        >
          {globalRunning ? '⏸ All Live' : '▶ All Paused'}
        </button>

        <div className="speed-pills" role="group" aria-label="Animation speed">
          {SPEEDS.map(item => (
            <button
              key={item.label}
              type="button"
              className={speedMul === item.value ? 'active' : ''}
              aria-pressed={speedMul === item.value}
              onClick={() => setSpeedMul(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="theme-pills" role="group" aria-label="Color theme">
          {THEMES.map(item => (
            <button
              key={item.value}
              type="button"
              data-theme-btn={item.value}
              className={theme === item.value ? 'active' : ''}
              aria-pressed={theme === item.value}
              onClick={e => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX > 0 ? e.clientX : rect.left + rect.width * 0.5;
                const y = e.clientY > 0 ? e.clientY : rect.top + rect.height * 0.5;
                setTheme(item.value, { x, y });
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <span className="hint-text">
        Showing {filteredEntries.length} of {TOTAL_CELLS} boxes · Tap any box or theme
      </span>
    </div>
  );
};
