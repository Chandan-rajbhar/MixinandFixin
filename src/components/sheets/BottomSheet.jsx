import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

/**
 * Reusable BottomSheet rendered via ReactDOM.createPortal into #app-shell.
 * Uses position: absolute (never fixed) so it stays inside the desktop 390x844 frame.
 * Structure:
 *  - Backdrop: z-[60]
 *  - Sheet: z-[70], max-h-[92%], flex-col (NO fixed heights)
 *    - Fixed top: drag handle + header
 *    - Scrollable middle: flex-1 min-h-0 overflow-y-auto overscroll-contain
 *    - Fixed footer: shrink-0 border-t bg-surface pb-[calc(1rem+env(safe-area-inset-bottom))]
 */
export function BottomSheet({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
}) {
  const [portalTarget, setPortalTarget] = useState(null);
  const startYRef = useRef(null);
  const [dragY, setDragY] = useState(0);

  useEffect(() => {
    setPortalTarget(document.getElementById('app-shell'));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!portalTarget || !isOpen) return null;

  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (startYRef.current === null) return;
    const delta = e.touches[0].clientY - startYRef.current;
    if (delta > 0) setDragY(delta);
  };

  const handleTouchEnd = () => {
    if (dragY > 85) {
      onClose();
    }
    setDragY(0);
    startYRef.current = null;
  };

  const node = (
    <div
      className="absolute inset-0 z-[70] flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Dimmed Backdrop */}
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="absolute inset-0 z-[60] bg-black/50 backdrop-blur-[1px]"
      />

      {/* Sheet Container */}
      <div
        style={{ transform: `translateY(${dragY}px)` }}
        className="relative z-[70] w-full max-h-[92%] bg-surface text-ink rounded-t-[28px] shadow-2xl border-t border-border flex flex-col overflow-hidden transition-transform duration-150 ease-out"
      >
        {/* Fixed Top: Drag Handle + Header */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="shrink-0 px-5 pt-2.5 pb-3 border-b border-border/70 bg-surface select-none"
        >
          <div className="w-10 h-1.5 rounded-full bg-border mx-auto mb-3" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold text-ink leading-snug">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-muted mt-0.5 truncate">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-10 h-10 rounded-full bg-surface-low hover:bg-surface-tint flex items-center justify-center text-ink shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Middle */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4">
          {children}
        </div>

        {/* Fixed Footer */}
        {footer && (
          <div className="shrink-0 border-t border-border bg-surface px-5 pt-3 pb-[calc(1rem+var(--safe-bottom))]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return ReactDOM.createPortal(node, portalTarget);
}
