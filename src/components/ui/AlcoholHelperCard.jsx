import React from 'react';
import { Wine, ChevronRight } from 'lucide-react';
import { Card } from './Card';

/**
 * Generates suggested dry-hire alcohol & mixer quantities from guest count.
 */
export function calculateDryHireList(guests = 35, includeNonAlcoholic = false) {
  const safeGuests = Math.max(10, Number(guests) || 25);
  if (includeNonAlcoholic) {
    return {
      spiritBottles: 0,
      wineOrBubbly: Math.ceil(safeGuests / 5),
      mixersLiters: Math.ceil(safeGuests * 0.45),
      iceLbs: Math.ceil(safeGuests * 1.5),
      garnishPacks: Math.ceil(safeGuests / 15),
    };
  }
  return {
    spiritBottles: Math.max(2, Math.ceil(safeGuests / 14)),
    wineOrBubbly: Math.max(2, Math.ceil(safeGuests / 12)),
    mixersLiters: Math.max(6, Math.ceil(safeGuests * 0.4)),
    iceLbs: Math.max(20, Math.ceil(safeGuests * 1.5)),
    garnishPacks: Math.max(2, Math.ceil(safeGuests / 18)),
  };
}

export function AlcoholHelperCard({ guestCount, onOpenFullList }) {
  const stats = calculateDryHireList(guestCount, false);

  return (
    <Card className="bg-surface-low border-border/80 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-badge bg-primary text-on-primary flex items-center justify-center shrink-0">
            <Wine className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-text">
              Dry-Hire Helper
            </p>
            <h3 className="text-sm font-bold text-ink">
              Alcohol Shopping List ({guestCount} guests)
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-surface rounded-2xl p-2.5 border border-border/60">
          <p className="text-base font-extrabold text-ink tabular-nums">{stats.spiritBottles}</p>
          <p className="text-[11px] text-muted">750ml Spirits</p>
        </div>
        <div className="bg-surface rounded-2xl p-2.5 border border-border/60">
          <p className="text-base font-extrabold text-ink tabular-nums">{stats.mixersLiters}L</p>
          <p className="text-[11px] text-muted">Juices & Mixers</p>
        </div>
        <div className="bg-surface rounded-2xl p-2.5 border border-border/60">
          <p className="text-base font-extrabold text-ink tabular-nums">{stats.iceLbs} lb</p>
          <p className="text-[11px] text-muted">Bagged Ice</p>
        </div>
      </div>

      {onOpenFullList && (
        <button
          type="button"
          onClick={onOpenFullList}
          className="w-full min-h-[40px] rounded-full bg-surface border border-border text-xs font-semibold text-ink flex items-center justify-center gap-1.5 hover:bg-surface-tint transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Customize Signature Drink List
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </Card>
  );
}
