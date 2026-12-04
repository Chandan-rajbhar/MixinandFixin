import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../ui/Button';
import { SERVICES } from '../../data/mockData';

export function EstimateSheet({ isOpen, onClose, onSubmitEstimate }) {
  const [pkgId, setPkgId] = useState('luxe-mix');
  const [guests, setGuests] = useState(40);
  const [zip, setZip] = useState('32773');
  const [eventDate, setEventDate] = useState('2026-12-26');
  const [email, setEmail] = useState('');

  const selectedPkg = SERVICES.find((s) => s.id === pkgId) || SERVICES[0];
  const guestMultiplier = guests > 60 ? 1.35 : guests > 30 ? 1.15 : 1;
  const isOutsideLocal = !['32771', '32772', '32773', '32746', '32801'].includes(zip.trim());
  const estimatedTotal = Math.round(selectedPkg.price * guestMultiplier) + (isOutsideLocal ? 25 : 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitEstimate({
      packageName: selectedPkg.name,
      guests,
      zip,
      eventDate,
      estimatedTotal,
    });
    onClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Free Glam Bar Estimate"
      subtitle="Instant custom quote for your Central Florida event"
      footer={
        <Button type="submit" form="estimate-form" variant="primary" className="w-full">
          Send Estimate Request (${estimatedTotal})
        </Button>
      }
    >
      <form id="estimate-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3.5 rounded-card bg-surface-low border border-border flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">Estimated Package Rate</p>
            <p className="text-2xl font-extrabold text-ink tabular-nums">${estimatedTotal}</p>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-tint text-gold-text text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            $100 deposit holds date
          </span>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="est-pkg" className="block text-xs font-semibold text-ink">
            Select Package
          </label>
          <select
            id="est-pkg"
            value={pkgId}
            onChange={(e) => setPkgId(e.target.value)}
            className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — ${s.price} ({s.durationLabel})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="est-guests" className="block text-xs font-semibold text-ink">
              Guest Count
            </label>
            <input
              id="est-guests"
              type="number"
              min={10}
              max={400}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value) || 10)}
              className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3.5 text-sm text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="est-zip" className="block text-xs font-semibold text-ink">
              Event ZIP
            </label>
            <input
              id="est-zip"
              type="text"
              maxLength={10}
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3.5 text-sm text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="est-date" className="block text-xs font-semibold text-ink">
              Target Date
            </label>
            <input
              id="est-date"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="est-email" className="block text-xs font-semibold text-ink">
              Your Email
            </label>
            <input
              id="est-email"
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        {isOutsideLocal && (
          <p className="text-xs text-warning bg-gold-tint px-3 py-2 rounded-2xl">
            Includes estimated +$25 travel fee outside local Sanford (32773) radius.
          </p>
        )}
      </form>
    </BottomSheet>
  );
}
