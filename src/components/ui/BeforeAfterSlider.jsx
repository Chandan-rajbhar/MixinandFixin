import React, { useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage';

/**
 * Interactive Before/After draggable comparison slider.
 * Shows heading + "Interactive" chip only (no subtitle) per spec.
 */
export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Standard Setup',
  afterLabel = 'Glam Bar',
}) {
  const containerRef = useRef(null);
  const [percent, setPercent] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(92, Math.max(8, Math.round(next))));
  };

  return (
    <section aria-label="See the difference" className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold text-ink">See the Difference</h2>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-tint text-gold-text text-[11px] font-semibold">
          <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
          Interactive
        </span>
      </div>

      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare standard setup and Mixin and Fixin glam setup"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={percent}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPercent((p) => Math.max(8, p - 5));
          if (e.key === 'ArrowRight') setPercent((p) => Math.min(92, p + 5));
        }}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative w-full h-52 rounded-card overflow-hidden border border-border select-none touch-none cursor-ew-resize shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {/* After (Full base layer) */}
        <SafeImage
          src={afterImage}
          alt={afterLabel}
          width={400}
          height={210}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <SafeImage
            src={beforeImage}
            alt={beforeLabel}
            width={400}
            height={210}
            className="w-full h-full object-cover grayscale-[35%] brightness-90"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-semibold pointer-events-none">
          {beforeLabel}
        </span>
        <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-hero/85 text-heroText text-[11px] font-semibold pointer-events-none">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface text-ink border-2 border-accent shadow-md flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
