import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import {
  X,
  Home,
  Martini,
  Calendar,
  CalendarCheck,
  MessageCircle,
  Image,
  ShoppingBag,
  HelpCircle,
  Info,
  Phone,
  Settings,
  User,
  Copy,
  Wine,
} from 'lucide-react';
import { APP_CONFIG } from '../../config';
import { SafeImage } from '../ui/SafeImage';

const DRAWER_LINKS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Packages & Services', icon: Martini },
  { id: 'schedule', label: 'Book an Event', icon: Calendar },
  { id: 'bookings', label: 'My Bookings', icon: CalendarCheck },
  { id: 'gallery', label: 'Event Gallery', icon: Image },
  { id: 'shop', label: 'Glam Merch Shop', icon: ShoppingBag },
  { id: 'chat', label: 'Message Team', icon: MessageCircle },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'about', label: "About Ca'Twinkle", icon: Info },
  { id: 'faq', label: 'Help & FAQ', icon: HelpCircle },
  { id: 'contact', label: 'Contact & Support', icon: Phone },
  { id: 'settings', label: 'Settings & Theme', icon: Settings },
];

/**
 * Left slide-out SideDrawer rendered inside #app-shell via portal.
 * Supports backdrop click, Escape key, and horizontal swipe-left-to-close.
 */
export function SideDrawer({
  isOpen,
  onClose,
  currentScreen,
  userProfile,
  onNavigate,
  onCopyPromo,
  onOpenCall,
  onOpenShoppingList,
}) {
  const [portalTarget, setPortalTarget] = useState(null);
  const startXRef = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);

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
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (startXRef.current === null) return;
    const delta = e.touches[0].clientX - startXRef.current;
    if (delta < 0) setDragOffset(delta);
  };

  const handleTouchEnd = () => {
    if (dragOffset < -65) {
      onClose();
    }
    setDragOffset(0);
    startXRef.current = null;
  };

  const content = (
    <div className="absolute inset-0 z-[70] flex" role="dialog" aria-modal="true" aria-label="Navigation menu">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 z-[60] bg-black/50 backdrop-blur-[1px]"
      />

      {/* Drawer Panel */}
      <aside
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ transform: `translateX(${dragOffset}px)` }}
        className="relative z-[70] w-[82%] max-w-[310px] h-full bg-surface text-ink shadow-2xl border-r border-border flex flex-col transition-transform duration-150 ease-out"
      >
        {/* Top Profile Summary */}
        <div className="shrink-0 bg-hero text-heroText px-4 pt-[max(16px,var(--safe-top))] pb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('profile');
            }}
            className="flex items-center gap-3 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl p-1"
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/25 shrink-0 bg-surface-low">
              <SafeImage
                src={APP_CONFIG.LOGO_PLACEHOLDER}
                alt={userProfile.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">{userProfile.name}</p>
              <p className="text-xs opacity-80 truncate">{userProfile.city}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-accent text-onAccent">
                VIP Member
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-heroText shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Links List */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 py-3 space-y-1">
          {DRAWER_LINKS.map((item) => {
            const Icon = item.icon;
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(item.id);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold min-h-[44px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? 'bg-primary-tint text-primary'
                    : 'text-ink hover:bg-surface-low'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenShoppingList();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold min-h-[44px] text-ink hover:bg-surface-low transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Wine className="w-4 h-4 shrink-0 text-accent" aria-hidden="true" />
            <span className="truncate">Alcohol Shopping Helper</span>
          </button>

          {/* Referral / Promo Card */}
          <div className="mt-3 p-3.5 rounded-card bg-surface-low border border-border/80">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-text">
                Glam Perk
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gold-tint text-gold-text">
                Save ${APP_CONFIG.BOOKING.promoDiscount}
              </span>
            </div>
            <p className="text-xs text-muted mt-1">
              Use code <strong className="text-ink">{APP_CONFIG.BOOKING.promoCode}</strong> on any Signature Drink Station or Add-On.
            </p>
            <button
              type="button"
              onClick={onCopyPromo}
              className="mt-2.5 w-full min-h-[40px] rounded-full bg-surface border border-border text-xs font-semibold text-ink flex items-center justify-center gap-1.5 hover:bg-surface-tint transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              Copy Code {APP_CONFIG.BOOKING.promoCode}
            </button>
          </div>
        </div>

        {/* Footer Call Action */}
        <div className="shrink-0 border-t border-border p-3 bg-surface pb-[max(12px,var(--safe-bottom))]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCall();
            }}
            className="w-full min-h-[44px] rounded-full bg-primary text-on-primary text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call {APP_CONFIG.CONTACT.phonePrimary}
          </button>
        </div>
      </aside>
    </div>
  );

  return ReactDOM.createPortal(content, portalTarget);
}
