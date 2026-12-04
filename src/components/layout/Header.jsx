import React from 'react';
import { ArrowLeft, Bell, Calculator, MessageCircle } from 'lucide-react';
import { APP_CONFIG } from '../../config';
import { SafeImage } from '../ui/SafeImage';

/**
 * Sticky glass header:
 * - Left: Back arrow on inner screens; Logo badge + brand name (tap = Home)
 * - Right: Quick Estimate button (left of Chat), Chat button, and Notification bell
 */
export function Header({
  currentScreen,
  isInnerScreen,
  unreadCount,
  onBack,
  onGoHome,
  onOpenEstimate,
  onOpenChat,
  onOpenNotifications,
}) {
  if (currentScreen === 'splash') return null;

  return (
    <header className="shrink-0 z-30 w-full bg-surface-low backdrop-blur-md border-b border-border/60 px-3 pt-[max(12px,var(--safe-top))] pb-3 flex items-center justify-between gap-1.5">
      <div className="flex items-center gap-1.5 min-w-0">
        {isInnerScreen && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full bg-surface/90 border border-border/70 shadow-sm flex items-center justify-center text-ink hover:bg-surface-low active:scale-95 transition shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onGoHome}
          aria-label={`${APP_CONFIG.APP_NAME} Home`}
          className="flex items-center gap-1.5 px-1 py-1 rounded-full hover:bg-surface/60 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent min-h-[40px] min-w-0"
        >
          <span className="w-8 h-8 rounded-xl overflow-hidden border border-border bg-surface-low shrink-0 flex items-center justify-center shadow-sm">
            <SafeImage
              src={APP_CONFIG.LOGO_PLACEHOLDER}
              alt={`${APP_CONFIG.APP_NAME} crest`}
              width={32}
              height={32}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="font-brand text-base leading-none text-ink tracking-tight truncate font-bold">
            {APP_CONFIG.APP_NAME}
          </span>
        </button>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onOpenEstimate}
          aria-label="Quick Estimate"
          title="Quick Estimate"
          className="w-10 h-10 rounded-full bg-surface/90 border border-border/70 shadow-sm flex items-center justify-center text-ink hover:bg-surface active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Calculator className="w-4 h-4 text-accent" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenChat}
          aria-label="Open chat"
          aria-current={currentScreen === 'chat' ? 'page' : undefined}
          className={`w-10 h-10 rounded-full border shadow-sm flex items-center justify-center active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            currentScreen === 'chat'
              ? 'bg-primary text-on-primary border-primary'
              : 'bg-surface/90 border-border/70 text-ink hover:bg-surface'
          }`}
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
          aria-current={currentScreen === 'notifications' ? 'page' : undefined}
          className={`relative w-10 h-10 rounded-full border shadow-sm flex items-center justify-center active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            currentScreen === 'notifications'
              ? 'bg-primary text-on-primary border-primary'
              : 'bg-surface/90 border-border/70 text-ink hover:bg-surface'
          }`}
        >
          <Bell className="w-4 h-4" aria-hidden="true" />
          {unreadCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-accent ring-2 ring-surface"
            />
          )}
        </button>
      </div>
    </header>
  );
}
