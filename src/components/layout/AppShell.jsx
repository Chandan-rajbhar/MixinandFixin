import React, { useEffect, useState } from 'react';
import { useAppViewport } from '../../hooks/useAppViewport';

/**
 * Responsive AppShell:
 * - Phone (<768px) & Tablet (768-1024px): full-bleed fixed shell with visualViewport fallback
 * - Desktop (>=1025px with hover + fine pointer): centered 390x844 phone frame with dark bezel
 *   outside #app-shell so the inner screen matches 390x844 Inspect identically.
 */
export function AppShell({
  children,
  header,
  bottomNav,
  mainRef,
  isTransitioning,
  toasts,
}) {
  useAppViewport();
  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    if (!isTransitioning) {
      setProgressWidth(0);
      return;
    }
    setProgressWidth(65);
    const t = setTimeout(() => setProgressWidth(100), 110);
    return () => clearTimeout(t);
  }, [isTransitioning]);

  return (
    <div className="desktop-stage">
      <div className="phone-bezel">
        {/* Top bezel speaker & camera outside #app-shell */}
        <div className="phone-notch" aria-hidden="true" />

        <div id="app-shell">
          {/* Thin top route-transition progress bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 z-50 h-0.5 overflow-hidden"
          >
            <div
              className="h-full bg-accent transition-all duration-150 ease-out"
              style={{
                width: `${progressWidth}%`,
                opacity: isTransitioning ? 1 : 0,
              }}
            />
          </div>

          {header}

          <main
            ref={mainRef}
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scroll-smooth"
          >
            {children}
          </main>

          {bottomNav}
          {toasts}
        </div>

        {/* Bottom bezel home bar outside #app-shell */}
        <div className="phone-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}
