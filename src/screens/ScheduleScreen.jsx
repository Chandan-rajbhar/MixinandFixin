import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Minus,
  Plus,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import { SERVICES, ADD_ONS, TEAM_MEMBERS } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { AlcoholHelperCard } from '../components/ui/AlcoholHelperCard';

const EVENT_TYPES = ['Birthday', 'Wedding', "Girls' Night", 'Kids Party', 'Corporate', 'Notary / Elopement'];
const TIME_SLOTS = ['11:00 AM', '2:00 PM', '5:00 PM', '7:30 PM'];
const FREQUENCIES = [
  { id: 'once', label: 'One-Time Event', discount: 0 },
  { id: 'monthly', label: 'Monthly Series', discount: 0.1 },
  { id: 'quarterly', label: 'Corporate Quarterly', discount: 0.15 },
];
const NOTE_CHIPS = [
  'Strawberry Henny',
  'Peach Lemon Drop',
  'Cotton Candy Toppers',
  'Gold & Blush Décor',
  'Kid-Friendly Mocktails',
];

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
  return cells;
}

export function ScheduleScreen({
  initialDraft,
  selectedAddOnIds,
  onToggleAddOn,
  userProfile,
  onOpenShoppingList,
  onConfirmBooking,
}) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const defaultDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  }, [today]);

  const [packageId, setPackageId] = useState(initialDraft?.packageId || 'luxe-mix');
  const [eventType, setEventType] = useState('Birthday');
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [timeSlot, setTimeSlot] = useState('2:00 PM');
  const [frequency, setFrequency] = useState('once');
  const [guestCount, setGuestCount] = useState(initialDraft?.guests || 40);
  const [address, setAddress] = useState('Sanford, FL 32773');
  const [zip, setZip] = useState('32773');
  const [bartenderName, setBartenderName] = useState(
    initialDraft?.requestedMember || TEAM_MEMBERS[0].name
  );
  const [selectedChips, setSelectedChips] = useState(['Strawberry Henny', 'Gold & Blush Décor']);
  const [notes, setNotes] = useState('');
  const [contactName, setContactName] = useState(userProfile?.name || '');
  const [contactPhone, setContactPhone] = useState(userProfile?.phone || '');
  const [contactEmail, setContactEmail] = useState(userProfile?.email || '');
  const [promoApplied, setPromoApplied] = useState(true);
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    setPortalTarget(document.getElementById('app-shell'));
  }, []);

  const selectedPkg = SERVICES.find((s) => s.id === packageId) || SERVICES[0];
  const calendarCells = useMemo(() => buildCalendarDays(viewYear, viewMonth), [viewYear, viewMonth]);
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const isOutsideLocal = zip.trim().length >= 5 && !APP_CONFIG.BOOKING.localZips.includes(zip.trim().slice(0, 5));
  const travelFee = isOutsideLocal ? APP_CONFIG.BOOKING.travelFeeOutsideLocal : 0;

  const addOnsTotal = ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id)).reduce(
    (s, a) => s + a.price,
    0
  );
  const freqObj = FREQUENCIES.find((f) => f.id === frequency) || FREQUENCIES[0];
  const guestPremium = guestCount > 50 ? Math.round((guestCount - 50) * 4) : 0;
  const subtotal = Math.round((selectedPkg.price + guestPremium + addOnsTotal) * (1 - freqObj.discount));
  const discount = promoApplied && addOnsTotal > 0 ? APP_CONFIG.BOOKING.promoDiscount : 0;
  const grandTotal = Math.max(selectedPkg.price, subtotal - discount + travelFee);
  const depositDue = APP_CONFIG.BOOKING.depositAmount;

  const toggleNoteChip = (chip) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const combinedNotes = [selectedChips.join(', '), notes.trim()].filter(Boolean).join(' — ');
    onConfirmBooking({
      packageId: selectedPkg.id,
      packageName: selectedPkg.name,
      eventType,
      date: selectedDate,
      timeSlot,
      location: `${address}${zip ? ` ${zip}` : ''}`.trim(),
      guestCount,
      totalPrice: grandTotal,
      depositPaid: depositDue,
      balanceDue: Math.max(0, grandTotal - depositDue),
      bartender: bartenderName,
      addOns: ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id)).map((a) => a.name),
      notes: combinedNotes || 'Signature glam bar styling',
      image: selectedPkg.image,
      contactName,
      contactPhone,
      contactEmail,
    });
  };

  const stickyBar = (
    <div className="absolute bottom-0 left-0 right-0 z-30 bg-surface border-t border-border px-4 pt-3 pb-[calc(0.85rem+var(--safe-bottom))] flex items-center justify-between gap-3 shadow-nav">
      <div>
        <p className="text-[11px] text-muted">Due Today</p>
        <p className="text-lg font-extrabold text-primary tabular-nums leading-tight">
          ${depositDue}.00{' '}
          <span className="text-[11px] font-medium text-muted">/ ${grandTotal}</span>
        </p>
      </div>
      <Button
        type="submit"
        form="booking-form"
        variant="primary"
        className="flex-1 max-w-[235px] glam-shimmer"
      >
        Confirm &amp; Hold Date
      </Button>
    </div>
  );

  return (
    <form id="booking-form" onSubmit={handleSubmit}>
      <div className="px-4 py-4 space-y-4 tablet:grid tablet:grid-cols-12 tablet:gap-5 tablet:space-y-0">
        <div className="tablet:col-span-7 space-y-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">Book Your Event</h1>
            <p className="text-xs text-muted mt-0.5">
              Sanford &amp; Central Florida mobile bartending • ${depositDue} deposit locks your date
            </p>
          </div>

          {/* 1. Package Summary & Selector */}
          <Card className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="book-pkg" className="text-xs font-bold uppercase tracking-wider text-muted">
                Package Selection
              </label>
              <span className="text-xs font-bold text-accent">{selectedPkg.durationLabel}</span>
            </div>
            <select
              id="book-pkg"
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              className="w-full min-h-[44px] rounded-2xl border border-border bg-surface-low px-3.5 text-sm font-bold text-ink focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {SERVICES.map((svc) => (
                <option key={svc.id} value={svc.id}>
                  {svc.name} — ${svc.price.toLocaleString()} ({svc.durationLabel})
                </option>
              ))}
            </select>

            {/* Event Type Chips */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-muted">Event Type</span>
              <div className="flex flex-wrap gap-1.5">
                {EVENT_TYPES.map((type) => {
                  const active = eventType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setEventType(type)}
                      className={`min-h-[38px] px-3 rounded-full text-xs font-semibold border transition ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface text-ink border-border hover:bg-surface-low'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* 2. Calendar (past dates disabled) & Time Slots */}
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-ink flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4 text-accent" aria-hidden="true" />
                Select Date &amp; Start Time
              </h2>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Previous month"
                  className="w-8 h-8 rounded-full bg-surface-low text-xs font-bold hover:bg-surface-tint"
                >
                  ‹
                </button>
                <span className="text-xs font-bold text-ink px-1.5">{monthLabel}</span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="w-8 h-8 rounded-full bg-surface-low text-xs font-bold hover:bg-surface-tint"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-muted">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((day, idx) => {
                if (!day) return <span key={`empty-${idx}`} />;
                const dateObj = new Date(viewYear, viewMonth, day);
                const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(
                  day
                ).padStart(2, '0')}`;
                const isPast = dateObj < today;
                const isSelected = selectedDate === iso;

                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={isPast}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedDate(iso)}
                    className={`h-9 rounded-xl text-xs font-bold tabular-nums transition ${
                      isPast
                        ? 'text-muted/40 cursor-not-allowed'
                        : isSelected
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-low/60 text-ink hover:bg-surface-tint'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-border/50">
              <p className="text-xs font-semibold text-muted flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                Start Time
              </p>
              <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Start time">
                {TIME_SLOTS.map((slot) => {
                  const active = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTimeSlot(slot)}
                      className={`min-h-[40px] rounded-2xl text-[11px] font-bold border transition ${
                        active
                          ? 'bg-accent text-onAccent border-accent'
                          : 'bg-surface text-ink border-border hover:bg-surface-low'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* 3. Frequency + Guest Count + Location */}
          <Card className="space-y-3.5">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-ink">Booking Cadence</span>
              <div className="grid grid-cols-3 gap-2">
                {FREQUENCIES.map((f) => {
                  const active = frequency === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFrequency(f.id)}
                      className={`p-2 rounded-2xl border text-[11px] font-bold transition min-h-[46px] ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-low/60 text-ink border-border'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Count Stepper */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-low border border-border/70">
              <div>
                <p className="text-xs font-bold text-ink">Estimated Guests</p>
                <p className="text-[11px] text-muted">Used for bar staffing &amp; shopping list</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  onClick={() => setGuestCount((g) => Math.max(10, g - 5))}
                  className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-9 text-center text-sm font-extrabold tabular-nums">
                  {guestCount}
                </span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  onClick={() => setGuestCount((g) => Math.min(300, g + 5))}
                  className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Address & ZIP */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2 space-y-1">
                <label htmlFor="venue-address" className="text-xs font-semibold text-ink">
                  Venue / Event Address
                </label>
                <div className="flex items-center rounded-2xl border border-border bg-surface px-3 min-h-[44px]">
                  <MapPin className="w-4 h-4 text-accent mr-1.5 shrink-0" aria-hidden="true" />
                  <input
                    id="venue-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street & city"
                    className="w-full bg-transparent text-xs text-ink focus:outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="venue-zip" className="text-xs font-semibold text-ink">
                  ZIP Code
                </label>
                <input
                  id="venue-zip"
                  type="text"
                  maxLength={10}
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3 text-xs text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-2xl bg-gold-tint px-3 py-2 text-[11px] text-gold-text font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {isOutsideLocal
                  ? `Outside local Sanford radius: +$${APP_CONFIG.BOOKING.travelFeeOutsideLocal} travel fee included.`
                  : 'Local Sanford / Orlando zone detected — $0 travel fee. Travel fees may apply outside the local area.'}
              </span>
            </div>
          </Card>
        </div>

        {/* Right Column on Tablet */}
        <div className="tablet:col-span-5 space-y-4">
          {/* Quick-tap Note Chips & Notes */}
          <Card className="space-y-3">
            <h2 className="text-sm font-bold text-ink">Vibe, Drinks &amp; Add-Ons</h2>
            <div className="flex flex-wrap gap-1.5">
              {NOTE_CHIPS.map((chip) => {
                const active = selectedChips.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleNoteChip(chip)}
                    className={`min-h-[38px] px-3 rounded-full text-xs font-semibold border transition ${
                      active
                        ? 'bg-primary-tint text-primary border-primary'
                        : 'bg-surface text-ink border-border hover:bg-surface-low'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1">
              <label htmlFor="book-bartender" className="text-xs font-semibold text-ink">
                Preferred Bartender
              </label>
              <select
                id="book-bartender"
                value={bartenderName}
                onChange={(e) => setBartenderName(e.target.value)}
                className="w-full min-h-[44px] rounded-2xl border border-border bg-surface px-3 text-xs font-semibold text-ink"
              >
                {TEAM_MEMBERS.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name} ({m.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-ink">Optional Add-Ons</span>
              <div className="grid grid-cols-2 gap-1.5">
                {ADD_ONS.slice(0, 4).map((addon) => {
                  const active = selectedAddOnIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleAddOn(addon.id)}
                      className={`p-2 rounded-2xl border text-left text-[11px] font-semibold flex items-center justify-between gap-1 ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-low/60 text-ink border-border'
                      }`}
                    >
                      <span className="truncate">{addon.name}</span>
                      <span className="tabular-nums shrink-0">+${addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="book-notes" className="text-xs font-semibold text-ink">
                Custom Notes &amp; Theme Colors
              </label>
              <textarea
                id="book-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Theme colors, signature cocktail names, gate code..."
                className="w-full rounded-2xl border border-border bg-surface p-3 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </Card>

          {/* Alcohol Shopping List Helper */}
          {selectedPkg.id !== 'kids-mocktail' && (
            <AlcoholHelperCard
              guestCount={guestCount}
              onOpenFullList={() => onOpenShoppingList(guestCount)}
            />
          )}

          {/* Contact Details + Payment Summary */}
          <Card className="space-y-3">
            <h2 className="text-sm font-bold text-ink">Contact &amp; Deposit Summary</h2>
            <div className="space-y-2">
              <input
                type="text"
                required
                aria-label="Your full name"
                placeholder="Full Name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full min-h-[42px] rounded-2xl border border-border bg-surface px-3 text-xs text-ink"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="tel"
                  required
                  aria-label="Your phone number"
                  placeholder="Phone Number"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full min-h-[42px] rounded-2xl border border-border bg-surface px-3 text-xs text-ink"
                />
                <input
                  type="email"
                  required
                  aria-label="Your email"
                  placeholder="Email Address"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full min-h-[42px] rounded-2xl border border-border bg-surface px-3 text-xs text-ink"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-surface-low p-3 space-y-1.5 text-xs border border-border/70">
              <div className="flex justify-between">
                <span className="text-muted">Estimated Event Total</span>
                <span className="font-bold text-ink tabular-nums">${grandTotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Promo ({APP_CONFIG.BOOKING.promoCode})</span>
                  <span className="font-bold tabular-nums">−${discount}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 border-t border-border/60">
                <span className="font-bold text-ink flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  Due Today ($100 Deposit)
                </span>
                <span className="font-extrabold text-primary text-sm tabular-nums">
                  ${depositDue}.00
                </span>
              </div>
              <label className="flex items-center gap-2 pt-1 text-[11px] text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={promoApplied}
                  onChange={(e) => setPromoApplied(e.target.checked)}
                  className="rounded text-accent"
                />
                Apply {APP_CONFIG.BOOKING.promoCode} (-$15 when add-ons selected)
              </label>
            </div>
          </Card>
        </div>
      </div>

      {/* Fixed Confirm Bar inside #app-shell */}
      {portalTarget ? ReactDOM.createPortal(stickyBar, portalTarget) : stickyBar}
    </form>
  );
}
