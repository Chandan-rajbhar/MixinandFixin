import React from 'react';
import { Home, Martini, CalendarCheck, Calendar, User } from 'lucide-react';

const NAV_TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: Martini },
  { id: 'schedule', label: 'Book', icon: Calendar },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck, hasBadge: true },
  { id: 'profile', label: 'Account', icon: User },
];

/**
 * Floating white pill BottomNav positioned absolutely inside #app-shell.
 * Hidden with slide-down + fade on focused flow screens or whenever any sheet/drawer is open.
 */
export function BottomNav({ activeScreen, hidden, unreadBookingsCount, onNavigate }) {
  return (
    <nav
      aria-label="Primary navigation"
      aria-hidden={hidden}
      className={`absolute left-3 right-3 z-40 transition-all duration-200 ease-out ${
        hidden
          ? 'translate-y-24 opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
      style={{ bottom: 'max(12px, var(--safe-bottom))' }}
    >
      <div className="w-full max-w-md mx-auto bg-surface/95 backdrop-blur-md border border-border/80 rounded-full px-2 py-1.5 shadow-nav grid grid-cols-5 items-center gap-1">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              tabIndex={hidden ? -1 : 0}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-full min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? 'bg-primary-tint text-primary font-semibold'
                  : 'text-muted hover:text-ink hover:bg-surface-low/60 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" aria-hidden="true" />
                {tab.hasBadge && unreadBookingsCount > 0 && (
                  <span
                    aria-label={`${unreadBookingsCount} active booking`}
                    className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-accent text-onAccent text-[10px] font-bold flex items-center justify-center leading-none"
                  >
                    {unreadBookingsCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] leading-tight truncate max-w-full">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
