import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Instagram,
  Facebook,
  MapPin,
  Clock,
  Send,
  ChevronRight,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function ContactScreen({ onOpenCallSheet, onOpenFaq, onSubmitInquiry }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitInquiry(form);
    setForm({ firstName: '', lastName: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Contact Us</h1>
          <p className="text-xs text-muted mt-0.5">
            {APP_CONFIG.SERVICE_AREA} • Fast replies
          </p>
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-tint text-gold-text text-[11px] font-bold">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          Sanford, FL
        </span>
      </div>

      {/* Direct Channels matching Stitch contact/code.html */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={onOpenCallSheet}
          className="w-full text-left bg-surface rounded-card p-3.5 border border-border shadow-soft flex items-center gap-3.5 hover:bg-surface-low transition"
        >
          <div className="w-11 h-11 rounded-full bg-surface-low flex items-center justify-center text-accent shrink-0">
            <Phone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-muted">Call or Text</p>
            <p className="text-sm font-bold text-ink tabular-nums">
              {APP_CONFIG.CONTACT.phonePrimary} / {APP_CONFIG.CONTACT.phoneSecondary}
            </p>
          </div>
        </button>

        <a
          href={`mailto:${APP_CONFIG.CONTACT.email}`}
          className="w-full bg-surface rounded-card p-3.5 border border-border shadow-soft flex items-center gap-3.5 hover:bg-surface-low transition"
        >
          <div className="w-11 h-11 rounded-full bg-surface-low flex items-center justify-center text-accent shrink-0">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-muted">Email</p>
            <p className="text-sm font-bold text-ink truncate">{APP_CONFIG.CONTACT.email}</p>
          </div>
        </a>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={APP_CONFIG.CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-surface rounded-card p-3 border border-border shadow-soft flex items-center gap-2.5 hover:bg-surface-low transition"
          >
            <div className="w-9 h-9 rounded-full bg-surface-low flex items-center justify-center text-accent shrink-0">
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-muted">Instagram</p>
              <p className="text-xs font-bold text-ink truncate">{APP_CONFIG.CONTACT.instagram}</p>
            </div>
          </a>

          <a
            href={APP_CONFIG.CONTACT.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-surface rounded-card p-3 border border-border shadow-soft flex items-center gap-2.5 hover:bg-surface-low transition"
          >
            <div className="w-9 h-9 rounded-full bg-surface-low flex items-center justify-center text-accent shrink-0">
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-muted">Facebook</p>
              <p className="text-xs font-bold text-ink truncate">{APP_CONFIG.CONTACT.facebook}</p>
            </div>
          </a>
        </div>

        <Card padding="p-3.5" className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-accent shrink-0">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="text-xs space-y-0.5">
            <p className="font-bold text-ink">Service Hub: {APP_CONFIG.CONTACT.address}</p>
            <p className="text-muted">Mon–Fri: 9:00 AM+ • Sat–Sun: 8:00 AM+</p>
          </div>
        </Card>
      </div>

      {/* Sign Up & Get a Quote Form */}
      <Card className="space-y-3">
        <h2 className="font-display text-lg font-bold text-ink">Sign Up &amp; Get A Quote</h2>
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              aria-label="First name"
              placeholder="First Name *"
              value={form.firstName}
              onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
              className="min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs text-ink"
            />
            <input
              type="text"
              required
              aria-label="Last name"
              placeholder="Last Name *"
              value={form.lastName}
              onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
              className="min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs text-ink"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="tel"
              required
              aria-label="Phone"
              placeholder="Phone *"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs text-ink"
            />
            <input
              type="email"
              required
              aria-label="Email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs text-ink"
            />
          </div>
          <textarea
            rows={3}
            required
            aria-label="Message"
            placeholder="Event date, location, guest count & package questions..."
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className="w-full rounded-2xl border border-border bg-surface-low p-3 text-xs text-ink"
          />
          <Button type="submit" variant="primary" className="w-full">
            <Send className="w-4 h-4" aria-hidden="true" />
            Send Inquiry
          </Button>
        </form>
      </Card>

      <button
        type="button"
        onClick={onOpenFaq}
        className="w-full rounded-card p-3.5 bg-surface-low border border-border flex items-center justify-between gap-3 hover:bg-surface-tint transition"
      >
        <span className="text-xs font-bold text-ink">
          Read FAQs &amp; Bartending Classes
        </span>
        <ChevronRight className="w-4 h-4 text-muted" aria-hidden="true" />
      </button>
    </div>
  );
}
