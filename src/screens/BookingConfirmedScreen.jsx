import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  MessageCircle,
  Phone,
  Home,
  RefreshCw,
  Wine,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import { TEAM_MEMBERS } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

export function BookingConfirmedScreen({
  booking,
  onMessageTeam,
  onOpenCallSheet,
  onReschedule,
  onGoHome,
  onOpenShoppingList,
  showToast,
}) {
  const [showConfetti, setShowConfetti] = useState(APP_CONFIG.FEATURES.enableConfetti);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  if (!booking) return null;

  const assignedPerson =
    TEAM_MEMBERS.find((m) => m.name === booking.bartender) || TEAM_MEMBERS[0];

  const handleAddToCalendar = () => {
    const start = booking.date.replace(/-/g, '') + 'T140000';
    const end = booking.date.replace(/-/g, '') + 'T180000';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:${APP_CONFIG.APP_NAME} — ${booking.packageName}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `LOCATION:${booking.location}`,
      `DESCRIPTION:Booking Ref ${booking.id} • ${booking.guestCount} guests`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    try {
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${booking.id}.ics`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback gracefully
    }
    showToast('Event calendar invite (.ics) added!', 'success');
  };

  return (
    <div className="relative px-4 py-6 space-y-5 overflow-hidden">
      {/* Confetti Burst (respects prefers-reduced-motion via CSS) */}
      {showConfetti && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 flex justify-around overflow-hidden"
        >
          {['✨', '🍸', '💖', '🥂', '✨', '🎉', '💫', '🍓'].map((emoji, i) => (
            <span
              key={i}
              className="text-xl animate-bounce"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      )}

      {/* Confirmation Hero */}
      <div className="text-center space-y-2.5 pt-2">
        <div className="w-16 h-16 rounded-full bg-primary text-accent mx-auto flex items-center justify-center shadow-soft">
          <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-tint text-gold-text text-xs font-bold tabular-nums">
          Ref: {booking.id}
        </span>
        <h1 className="font-display text-2xl font-bold text-ink">
          Your Glam Date Is Locked!
        </h1>
        <p className="text-xs text-muted max-w-xs mx-auto leading-relaxed">
          ${booking.depositPaid} deposit recorded for {booking.date} at {booking.timeSlot}.
        </p>
      </div>

      {/* Assigned Bartender Card */}
      <Card className="flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl overflow-hidden border border-border shrink-0 bg-surface-low">
          <SafeImage
            src={assignedPerson.image}
            alt={assignedPerson.name}
            width={56}
            height={56}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
            Assigned Lead Bartender
          </p>
          <p className="text-sm font-bold text-ink truncate">{assignedPerson.name}</p>
          <p className="text-xs text-muted truncate">{assignedPerson.role}</p>
        </div>
      </Card>

      {/* Summary Card */}
      <Card className="space-y-2.5 text-xs">
        <h2 className="font-display text-base font-bold text-ink">Booking Summary</h2>
        <div className="flex justify-between">
          <span className="text-muted">Package</span>
          <strong className="text-ink">{booking.packageName}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Date &amp; Time</span>
          <strong className="text-ink tabular-nums">
            {booking.date} • {booking.timeSlot}
          </strong>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Location</span>
          <strong className="text-ink text-right max-w-[60%]">{booking.location}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Guests</span>
          <strong className="text-ink tabular-nums">{booking.guestCount} guests</strong>
        </div>
        <div className="flex justify-between pt-2 border-t border-border/60">
          <span className="text-muted">Deposit Paid / Balance</span>
          <strong className="text-primary tabular-nums">
            ${booking.depositPaid} paid • ${booking.balanceDue} due event day
          </strong>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="primary" size="sm" onClick={onMessageTeam}>
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Message Team
          </Button>
          <Button variant="secondary" size="sm" onClick={onOpenCallSheet}>
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call Us
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="outline" size="sm" onClick={handleAddToCalendar}>
            <Calendar className="w-4 h-4 text-accent" aria-hidden="true" />
            Add to Calendar
          </Button>
          <Button variant="outline" size="sm" onClick={onReschedule}>
            <RefreshCw className="w-4 h-4 text-accent" aria-hidden="true" />
            Reschedule
          </Button>
        </div>

        <Button
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={() => onOpenShoppingList(booking.guestCount)}
        >
          <Wine className="w-4 h-4 text-accent" aria-hidden="true" />
          Open Dry-Hire Alcohol Shopping List
        </Button>

        <Button variant="ghost" className="w-full" onClick={onGoHome}>
          <Home className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
