import React, { useState } from 'react';
import {
  User,
  Edit3,
  Check,
  Heart,
  Image,
  ShoppingBag,
  Wine,
  HelpCircle,
  Info,
  Phone,
  Settings,
  ChevronRight,
  Calendar,
  CalendarCheck,
  MessageCircle,
  Copy,
  Home,
  Martini,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import { SERVICES } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

export function ProfileScreen({
  userProfile,
  onSaveProfile,
  favorites,
  onSelectService,
  onNavigate,
  onOpenShoppingList,
  onCopyPromo,
  onOpenCall,
}) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(userProfile);

  const savedServices = SERVICES.filter((s) => favorites.includes(s.id));

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile(form);
    setEditing(false);
  };

  return (
    <div className="px-4 py-4 space-y-5">
      {/* Avatar & Details Card */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-border bg-surface-low shrink-0">
              <SafeImage
                src={APP_CONFIG.LOGO_PLACEHOLDER}
                alt={userProfile.name}
                width={56}
                height={56}
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-xl font-bold text-ink truncate">
                {userProfile.name}
              </h1>
              <p className="text-xs text-muted truncate">{userProfile.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] font-semibold text-accent">{userProfile.city}</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-gold-tint text-gold-text text-[10px] font-bold">
                  VIP Member
                </span>
              </div>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setForm(userProfile);
              setEditing((v) => !v);
            }}
          >
            {editing ? <User className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {editing ? 'Cancel' : 'Edit'}
          </Button>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="space-y-2.5 pt-2 border-t border-border/60">
            <input
              type="text"
              required
              aria-label="Full name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs font-semibold text-ink"
            />
            <input
              type="email"
              required
              aria-label="Email address"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs font-semibold text-ink"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="tel"
                aria-label="Phone number"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="w-full min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs font-semibold text-ink"
              />
              <input
                type="text"
                aria-label="City and ZIP"
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className="w-full min-h-[42px] rounded-2xl border border-border bg-surface-low px-3 text-xs font-semibold text-ink"
              />
            </div>
            <Button type="submit" variant="primary" size="sm" className="w-full">
              <Check className="w-4 h-4" aria-hidden="true" />
              Save Profile
            </Button>
          </form>
        ) : (
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60 text-xs">
            <div className="bg-surface-low rounded-2xl p-2.5">
              <span className="text-[10px] text-muted block">Phone</span>
              <strong className="text-ink tabular-nums">{userProfile.phone}</strong>
            </div>
            <div className="bg-surface-low rounded-2xl p-2.5">
              <span className="text-[10px] text-muted block">Favorite Drink</span>
              <strong className="text-ink">{userProfile.favoriteDrink}</strong>
            </div>
          </div>
        )}
      </Card>

      {/* Saved Favorite Packages */}
      {savedServices.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-accent fill-current" aria-hidden="true" />
            Saved Packages
          </h2>
          <div className="space-y-2">
            {savedServices.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => onSelectService(svc.id)}
                className="w-full bg-surface rounded-2xl p-3 border border-border flex items-center justify-between gap-3 hover:bg-surface-low transition text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
                    <SafeImage src={svc.image} alt={svc.name} width={44} height={44} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-ink truncate">{svc.name}</p>
                    <p className="text-[11px] text-primary font-bold tabular-nums">${svc.price}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Full Navigation & Menu (formerly 3-bar drawer content) */}
      <Card padding="p-2" className="divide-y divide-border/50">
        {[
          { label: 'Home', icon: Home, action: () => onNavigate('home') },
          { label: 'Packages & Services', icon: Martini, action: () => onNavigate('services') },
          { label: 'Book an Event', icon: Calendar, action: () => onNavigate('schedule') },
          { label: 'My Bookings', icon: CalendarCheck, action: () => onNavigate('bookings') },
          { label: 'Event Gallery', icon: Image, action: () => onNavigate('gallery') },
          { label: 'Glam Merch Shop', icon: ShoppingBag, action: () => onNavigate('shop') },
          { label: 'Message Team', icon: MessageCircle, action: () => onNavigate('chat') },
          { label: 'Alcohol Shopping Helper', icon: Wine, action: () => onOpenShoppingList(40) },
          { label: "About Ca'Twinkle", icon: Info, action: () => onNavigate('about') },
          { label: 'Help & FAQ', icon: HelpCircle, action: () => onNavigate('faq') },
          { label: 'Contact & Support', icon: Phone, action: () => onNavigate('contact') },
          { label: 'Settings & Theme', icon: Settings, action: () => onNavigate('settings') },
        ].map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.label}
              type="button"
              onClick={row.action}
              className="w-full px-3 py-3 min-h-[46px] flex items-center justify-between gap-3 text-left hover:bg-surface-low rounded-xl transition"
            >
              <span className="flex items-center gap-3 text-xs font-bold text-ink">
                <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
                {row.label}
              </span>
              <ChevronRight className="w-4 h-4 text-muted" aria-hidden="true" />
            </button>
          );
        })}
      </Card>

      {/* Referral / Promo Card */}
      <Card className="bg-surface-low border-border/80 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-text">
            Glam Perk
          </span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gold-tint text-gold-text">
            Save ${APP_CONFIG.BOOKING.promoDiscount}
          </span>
        </div>
        <p className="text-xs text-muted">
          Use code <strong className="text-ink">{APP_CONFIG.BOOKING.promoCode}</strong> on any Signature Drink Station or Add-On.
        </p>
        <Button variant="outline" size="sm" className="w-full" onClick={onCopyPromo}>
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          Copy Code {APP_CONFIG.BOOKING.promoCode}
        </Button>
      </Card>

      {/* Direct Call Action */}
      <Button variant="primary" className="w-full" onClick={onOpenCall}>
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call {APP_CONFIG.CONTACT.phonePrimary}
      </Button>
    </div>
  );
}
