import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Phone,
  Star,
  Copy,
  Minus,
  Plus,
  ShieldCheck,
  Wine,
  Martini,
  Crown,
  Candy,
  Award,
  Palette,
  Gift,
  FileCheck2,
  Image as ImageIcon,
  ShoppingBag,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';
import { APP_CONFIG } from '../config';
import {
  CATEGORIES,
  SERVICES,
  ADD_ONS,
  TEAM_MEMBERS,
  REVIEWS,
} from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

const ICON_MAP = {
  Star,
  Wine,
  Martini,
  Crown,
  Candy,
  Award,
  Palette,
  Gift,
  FileCheck2,
};

export function HomeScreen({
  selectedCategory,
  onSelectCategory,
  selectedAddOnIds,
  onToggleAddOn,
  onSelectService,
  onNavigate,
  onBookWithEstimate,
  onOpenCallSheet,
  onOpenTeamMember,
  onOpenShoppingList,
  onCopyPromo,
  showToast,
}) {
  // 5. Instant price estimator state
  const [estGuests, setEstGuests] = useState(35);
  const [estHours, setEstHours] = useState(4);

  // 9. Meet our team horizontal scroll pagination dot
  const teamScrollRef = useRef(null);
  const [activeTeamDot, setActiveTeamDot] = useState(0);

  // Optional Glam Spin Reward card
  const [rewardUnlocked, setRewardUnlocked] = useState(null);

  // Filtered recommended packages
  const recommendedList = SERVICES.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  // Live estimator math
  const selectedAddOnsTotal = ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0
  );
  const basePackageForEst = estHours >= 5 ? 1300 : estHours >= 3.5 ? 475 : 350;
  const guestSurcharge = estGuests > 50 ? Math.round((estGuests - 50) * 4) : 0;
  const liveEstimateTotal = basePackageForEst + guestSurcharge + selectedAddOnsTotal;

  const handleTeamScroll = () => {
    const el = teamScrollRef.current;
    if (!el) return;
    const cardStep = 162;
    const idx = Math.min(TEAM_MEMBERS.length - 1, Math.round(el.scrollLeft / cardStep));
    setActiveTeamDot(idx);
  };

  const handleSpinPerk = () => {
    const perks = ['Free Cotton Candy Garnish ($45 value)', '$15 Off Glam Bar Add-On (GLAM15)', 'Free Custom Printed Menu Signage'];
    const pick = perks[Math.floor(Math.random() * perks.length)];
    setRewardUnlocked(pick);
    showToast(`Glam Perk unlocked: ${pick}`, 'success');
  };

  return (
    <div className="px-4 pt-4 pb-2 space-y-6">
      {/* Hero Banner Card (clean split layout matching Stitch reference) */}
      <section aria-label="Featured promotion">
        <article className="bg-surface-low text-ink rounded-card-lg p-4 shadow-soft border border-border/80 grid grid-cols-12 gap-3 items-center">
          <div className="col-span-7 flex flex-col gap-3">
            <h1 className="font-display text-xl font-bold leading-snug text-ink">
              Glam Meets Hustle
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="accent"
                size="sm"
                className="glam-shimmer"
                onClick={() => onNavigate('schedule')}
              >
                Book Now
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onOpenCallSheet}
              >
                <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                Call Us
              </Button>
            </div>
          </div>

          <div className="col-span-5">
            <div className="w-full h-32 rounded-2xl overflow-hidden shadow-sm border border-border/60 bg-surface">
              <SafeImage
                src={SERVICES[1].image}
                alt="Signature pink cocktail with gold shaker"
                width={200}
                height={140}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </article>
      </section>

      {/* Why Mixin & Fixin? 4-pill Highlight Grid (from Stitch / Website) */}
      <section aria-label="Why Mixin and Fixin" className="grid grid-cols-2 tablet:grid-cols-4 gap-2.5">
        {[
          { icon: ShieldCheck, label: 'Licensed & Insured' },
          { icon: Martini, label: 'Fully Mobile Bar' },
          { icon: Wine, label: 'Custom Drink Menus' },
          { icon: CheckCircle2, label: 'Setup & Breakdown' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="bg-surface rounded-2xl p-3 border border-border/70 shadow-sm flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-badge bg-primary-tint text-primary flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
              </div>
              <span className="text-xs font-bold text-ink leading-tight">{item.label}</span>
            </div>
          );
        })}
      </section>

      {/* 3. Category Quick Filters */}
      <section aria-label="Package categories" className="space-y-3">
        <div
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4"
          role="tablist"
          aria-label="Filter packages by category"
        >
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Star;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className="flex flex-col items-center gap-1.5 shrink-0 min-w-[66px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl p-1"
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition ${
                    active
                      ? 'bg-primary text-on-primary border-primary shadow-soft'
                      : 'bg-surface text-ink border-border group-hover:bg-surface-low'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className={`text-[11px] font-semibold whitespace-nowrap ${
                    active ? 'text-primary' : 'text-muted'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Recommended Packages */}
      <section aria-labelledby="recommended-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="recommended-heading" className="font-display text-xl font-bold text-ink">
            Recommended Packages
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="min-h-[40px] px-2 text-xs font-bold text-accent inline-flex items-center gap-0.5 hover:underline"
          >
            See All
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex tablet:grid tablet:grid-cols-3 gap-3 overflow-x-auto tablet:overflow-visible no-scrollbar pb-2 -mx-4 px-4 tablet:mx-0 tablet:px-0">
          {recommendedList.map((pkg) => (
            <article
              key={pkg.id}
              className="shrink-0 w-52 tablet:w-auto bg-surface rounded-card border border-border/80 shadow-soft p-3 flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="h-32 rounded-2xl overflow-hidden bg-surface-low mb-2.5">
                  <SafeImage src={pkg.image} alt={pkg.name} width={240} height={140} />
                </div>
                <h3 className="font-bold text-sm text-ink leading-snug">{pkg.name}</h3>
                <p className="text-[11px] text-muted mt-1 inline-flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-0.5 font-semibold text-ink">
                    <Star className="w-3 h-3 text-accent fill-current" aria-hidden="true" />
                    {pkg.rating.toFixed(1)}
                  </span>
                  <span>•</span>
                  <span>{pkg.durationLabel}</span>
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/50">
                <span className="text-base font-extrabold text-primary tabular-nums">
                  ${pkg.price.toLocaleString()}
                </span>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => onSelectService(pkg.id)}
                >
                  View
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Instant Price Estimator */}
      <section aria-labelledby="estimator-heading">
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="estimator-heading" className="font-display text-lg font-bold text-ink">
              Price Estimator
            </h2>
            <p className="text-2xl font-extrabold text-primary tabular-nums">
              ${liveEstimateTotal.toLocaleString()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Guest stepper */}
            <div className="p-2.5 rounded-2xl bg-surface-low border border-border/70 flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-muted">Guests</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease estimated guests"
                  onClick={() => setEstGuests((g) => Math.max(10, g - 5))}
                  className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-ink"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="font-bold text-sm tabular-nums">{estGuests}</span>
                <button
                  type="button"
                  aria-label="Increase estimated guests"
                  onClick={() => setEstGuests((g) => Math.min(250, g + 5))}
                  className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-ink"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Hours stepper */}
            <div className="p-2.5 rounded-2xl bg-surface-low border border-border/70 flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-muted">Service Hours</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease service hours"
                  onClick={() => setEstHours((h) => Math.max(2, h - 0.5))}
                  className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-ink"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="font-bold text-sm tabular-nums">{estHours}h</span>
                <button
                  type="button"
                  aria-label="Increase service hours"
                  onClick={() => setEstHours((h) => Math.min(8, h + 0.5))}
                  className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-ink"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onOpenShoppingList(estGuests)}
            >
              <Wine className="w-4 h-4" aria-hidden="true" />
              Alcohol List
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() =>
                onBookWithEstimate({
                  guests: estGuests,
                  hours: estHours,
                  packageId: estHours >= 5 ? 'vip-vibes' : estHours >= 3.5 ? 'luxe-mix' : 'glam-pour',
                })
              }
            >
              Book This Setup
            </Button>
          </div>
        </Card>
      </section>

      {/* 6. Promo Banner with Copy Code */}
      <section aria-label="Promotional offer">
        <div className="rounded-card bg-gold-tint border border-border p-4 flex items-center justify-between gap-3 shadow-sm">
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink">
              Save ${APP_CONFIG.BOOKING.promoDiscount} on Add-Ons
            </p>
            <p className="text-xs text-muted mt-0.5">
              Use code <strong>{APP_CONFIG.BOOKING.promoCode}</strong>
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={onCopyPromo}
            className="shrink-0"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            {APP_CONFIG.BOOKING.promoCode}
          </Button>
        </div>
      </section>

      {/* 7. How It Works (3 Steps) */}
      <section aria-labelledby="how-heading" className="space-y-3">
        <h2 id="how-heading" className="font-display text-xl font-bold text-ink">
          How It Works
        </h2>
        <div className="grid grid-cols-1 tablet:grid-cols-3 gap-2.5">
          {[
            {
              step: '1',
              title: 'Pick Your Package',
              desc: 'Choose Glam Pour, Luxe Mix, VIP Vibes, or Kids Mocktail Party.',
            },
            {
              step: '2',
              title: 'Lock Date ($100 Deposit)',
              desc: 'Pick your date & receive a custom dry-hire alcohol shopping list.',
            },
            {
              step: '3',
              title: 'We Pour & Glam It Up',
              desc: 'We arrive early, style your bar, serve signature drinks & clean up.',
            },
          ].map((item) => (
            <Card key={item.step} padding="p-3.5" className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-badge bg-primary text-on-primary text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                {item.step}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                <p className="text-xs text-muted mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 8. Add-Ons Grid (Selectable Cards) */}
      <section aria-labelledby="addons-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="addons-heading" className="font-display text-xl font-bold text-ink">
            Glam Add-Ons
          </h2>
          <span className="text-xs font-semibold text-muted">
            {selectedAddOnIds.length} selected
          </span>
        </div>

        <div className="grid grid-cols-2 tablet:grid-cols-3 gap-2.5">
          {ADD_ONS.map((addon) => {
            const Icon = ICON_MAP[addon.icon] || Martini;
            const selected = selectedAddOnIds.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onToggleAddOn(addon.id)}
                className={`text-left rounded-card p-3 border transition flex flex-col justify-between gap-2 min-h-[104px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  selected
                    ? 'bg-primary-tint/70 border-primary shadow-soft'
                    : 'bg-surface border-border/80 hover:bg-surface-low'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`w-9 h-9 rounded-badge flex items-center justify-center ${
                      selected ? 'bg-primary text-on-primary' : 'bg-surface-low text-accent'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-extrabold text-primary tabular-nums">
                    +${addon.price}
                  </span>
                </div>
                <p className="text-xs font-bold text-ink leading-snug">{addon.name}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 9. Meet Our Team (150px swipe cards + pagination dots on phone; 4-col grid on tablet) */}
      <section aria-labelledby="team-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="team-heading" className="font-display text-xl font-bold text-ink">
            Meet Our Team
          </h2>
          <span className="text-xs font-semibold text-muted">Licensed &amp; Certified</span>
        </div>

        <div
          ref={teamScrollRef}
          onScroll={handleTeamScroll}
          className="flex tablet:grid tablet:grid-cols-4 gap-3 overflow-x-auto tablet:overflow-visible no-scrollbar pb-1 -mx-4 px-4 tablet:mx-0 tablet:px-0"
        >
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="shrink-0 w-[150px] tablet:w-auto bg-surface rounded-card border border-border/80 shadow-soft p-2.5 flex flex-col justify-between gap-2"
            >
              <div>
                <div className="h-28 rounded-2xl overflow-hidden bg-surface-low mb-2">
                  <SafeImage
                    src={member.image}
                    alt={member.name}
                    width={150}
                    height={120}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xs font-bold text-ink truncate">{member.name}</h3>
                <p className="text-[11px] text-muted truncate">{member.role}</p>
                <div className="flex items-center gap-1 mt-1 text-[11px] font-bold text-ink">
                  <Star className="w-3 h-3 text-accent fill-current" aria-hidden="true" />
                  <span>{member.rating.toFixed(1)}</span>
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => onOpenTeamMember(member)}
              >
                Request
              </Button>
            </article>
          ))}
        </div>

        {/* Pagination Dots (mobile) */}
        <div className="flex tablet:hidden items-center justify-center gap-1.5" aria-hidden="true">
          {TEAM_MEMBERS.map((m, i) => (
            <span
              key={m.id}
              className={`h-1.5 rounded-full transition-all ${
                i === activeTeamDot ? 'w-5 bg-primary' : 'w-1.5 bg-border'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Explore Gallery, Merch Shop & FAQ Shortcuts */}
      <section aria-label="Explore more" className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          className="bg-surface rounded-card border border-border/80 p-3 shadow-sm flex flex-col items-center gap-1.5 hover:bg-surface-low transition min-h-[76px]"
        >
          <ImageIcon className="w-5 h-5 text-accent" aria-hidden="true" />
          <span className="text-xs font-bold text-ink">Gallery</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="bg-surface rounded-card border border-border/80 p-3 shadow-sm flex flex-col items-center gap-1.5 hover:bg-surface-low transition min-h-[76px]"
        >
          <ShoppingBag className="w-5 h-5 text-accent" aria-hidden="true" />
          <span className="text-xs font-bold text-ink">Glam Shop</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('faq')}
          className="bg-surface rounded-card border border-border/80 p-3 shadow-sm flex flex-col items-center gap-1.5 hover:bg-surface-low transition min-h-[76px]"
        >
          <HelpCircle className="w-5 h-5 text-accent" aria-hidden="true" />
          <span className="text-xs font-bold text-ink">FAQ</span>
        </button>
      </section>

      {/* Optional Spin Reward Card (behind config flag) */}
      {APP_CONFIG.FEATURES.enableRewardSpinner && (
        <Card className="bg-surface-low border-border flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
              Glam Spin Bonus
            </p>
            <p className="text-xs font-bold text-ink mt-0.5">
              {rewardUnlocked || 'Tap to spin for a complimentary party perk!'}
            </p>
          </div>
          <Button variant="accent" size="sm" onClick={handleSpinPerk} className="shrink-0">
            {rewardUnlocked ? 'Respin' : 'Spin'}
          </Button>
        </Card>
      )}

      {/* 10. Client Reviews */}
      <section aria-labelledby="reviews-heading" className="space-y-3">
        <h2 id="reviews-heading" className="font-display text-xl font-bold text-ink">
          Client Love
        </h2>
        <div className="space-y-2.5">
          {REVIEWS.map((rev) => (
            <Card key={rev.id} padding="p-3.5" className="space-y-2">
              <div className="flex items-center gap-1 text-accent" aria-label={`${rev.rating} out of 5 stars`}>
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-xs text-ink leading-relaxed">“{rev.quote}”</p>
              <p className="text-[11px] font-semibold text-muted">— {rev.author}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
