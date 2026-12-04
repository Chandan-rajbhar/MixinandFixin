import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Receipt,
  RefreshCw,
  Star,
  Wine,
  XCircle,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';
import { BottomSheet } from '../components/sheets/BottomSheet';

export function BookingsScreen({
  bookings,
  onRebook,
  onRequestReschedule,
  onCancelBooking,
  onOpenTipRate,
  onOpenShoppingList,
  onBrowsePackages,
}) {
  const [tab, setTab] = useState('upcoming');
  const [receiptBooking, setReceiptBooking] = useState(null);

  const visibleBookings = bookings.filter((b) =>
    tab === 'upcoming' ? !b.isPast : b.isPast
  );

  return (
    <div className="px-4 py-4 space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">My Bookings</h1>
        <p className="text-xs text-muted mt-0.5">
          Manage event dates, deposits, receipts &amp; dry-hire checklists
        </p>
      </div>

      {/* Upcoming / Past Tabs */}
      <div
        role="tablist"
        aria-label="Filter bookings"
        className="grid grid-cols-2 p-1 rounded-full bg-surface-low border border-border"
      >
        {[
          { id: 'upcoming', label: 'Upcoming' },
          { id: 'past', label: 'Past Events' },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`min-h-[40px] rounded-full text-xs font-bold transition ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {visibleBookings.length === 0 ? (
        <Card className="py-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-surface-low mx-auto flex items-center justify-center text-accent">
            <Calendar className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-ink">
              No {tab === 'upcoming' ? 'upcoming' : 'past'} bookings yet
            </p>
            <p className="text-xs text-muted">
              Pick a glam bartending package and lock your date with a $100 deposit.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={onBrowsePackages}>
            Explore Packages
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {visibleBookings.map((b) => (
            <Card key={b.id} className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-surface-low shrink-0 border border-border/60">
                  <SafeImage src={b.image} alt={b.packageName} width={64} height={64} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-ink truncate">
                      {b.packageName}
                    </h2>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        b.status === 'Cancelled'
                          ? 'bg-red-100 text-danger'
                          : b.status === 'Completed'
                          ? 'bg-gold-tint text-gold-text'
                          : 'bg-primary-tint text-primary'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted truncate mt-0.5">{b.eventType}</p>
                </div>
              </div>

              <div className="space-y-1 text-xs text-muted border-t border-border/50 pt-2.5">
                <p className="flex items-center gap-1.5 text-ink font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    {b.date} • {b.timeSlot}
                  </span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span className="truncate">{b.location}</span>
                </p>
                <p className="text-xs font-bold text-primary tabular-nums pt-0.5">
                  ${b.totalPrice} total • {b.guestCount} guests
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setReceiptBooking(b)}
                >
                  <Receipt className="w-3.5 h-3.5" aria-hidden="true" />
                  Receipt
                </Button>

                {!b.isPast && b.status !== 'Cancelled' && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onOpenShoppingList(b.guestCount)}
                    >
                      <Wine className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      Alcohol List
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRequestReschedule(b.id)}
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      Reschedule
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-danger"
                      onClick={() => onCancelBooking(b.id)}
                    >
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Cancel
                    </Button>
                  </>
                )}

                {b.isPast && (
                  <>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onRebook(b)}
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      Rebook
                    </Button>
                    <Button
                      variant="accent"
                      size="sm"
                      onClick={() => onOpenTipRate(b)}
                    >
                      <Star className="w-3.5 h-3.5" aria-hidden="true" />
                      {b.rated ? 'Update Rating' : 'Tip & Rate'}
                    </Button>
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Receipt BottomSheet */}
      <BottomSheet
        isOpen={!!receiptBooking}
        onClose={() => setReceiptBooking(null)}
        title="Booking Receipt"
        subtitle={receiptBooking ? `${receiptBooking.id} • ${receiptBooking.packageName}` : ''}
        footer={
          <Button variant="primary" className="w-full" onClick={() => setReceiptBooking(null)}>
            Done
          </Button>
        }
      >
        {receiptBooking && (
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-card bg-surface-low border border-border space-y-2">
              <div className="flex justify-between">
                <span className="text-muted">Event Date</span>
                <strong className="text-ink tabular-nums">{receiptBooking.date}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Guest Count</span>
                <strong className="text-ink tabular-nums">{receiptBooking.guestCount}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Package Total</span>
                <strong className="text-ink tabular-nums">${receiptBooking.totalPrice}.00</strong>
              </div>
              <div className="flex justify-between text-success">
                <span>Deposit / Paid</span>
                <strong className="tabular-nums">${receiptBooking.depositPaid}.00</strong>
              </div>
              <div className="flex justify-between pt-2 border-t border-border">
                <span className="font-bold text-ink">Remaining Balance</span>
                <strong className="text-primary text-sm tabular-nums">
                  ${receiptBooking.balanceDue}.00
                </strong>
              </div>
            </div>
            <p className="text-[11px] text-muted leading-relaxed">
              Mixin &amp; Fixin • Sanford, FL 32773 • Licensed &amp; Insured Mobile Bartending.
              Remaining balance is due prior to service start.
            </p>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
