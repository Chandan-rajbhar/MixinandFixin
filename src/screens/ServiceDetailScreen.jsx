import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  Heart,
  Clock,
  CheckCircle2,
  ChevronDown,
  Wine,
} from 'lucide-react';
import { SERVICES } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider';

export function ServiceDetailScreen({
  serviceId,
  isFavorite,
  onToggleFavorite,
  onBookNow,
  onOpenShoppingList,
}) {
  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const [selectedTierId, setSelectedTierId] = useState(service.guestTiers[0].id);
  const [openSection, setOpenSection] = useState(service.prepChecklists[0]?.section || '');
  const [checkedItems, setCheckedItems] = useState({});

  const activeTier =
    service.guestTiers.find((t) => t.id === selectedTierId) || service.guestTiers[0];

  const computedTotal = Math.round(service.price * activeTier.multiplier);
  const computedOriginal = Math.round(service.originalPrice * activeTier.multiplier);
  const totalSavings = Math.max(activeTier.savings, computedOriginal - computedTotal);

  const toggleCheckItem = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <div className="px-4 py-4 space-y-5 tablet:grid tablet:grid-cols-12 tablet:gap-5 tablet:space-y-0">
        {/* Left/Top Column on Tablet */}
        <div className="tablet:col-span-6 space-y-4">
          {/* Photo Banner */}
          <div className="relative rounded-card-lg overflow-hidden border border-border shadow-soft h-64 bg-surface-low">
            <SafeImage
              src={service.image}
              alt={service.name}
              width={500}
              height={260}
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface/95 text-ink text-xs font-bold shadow">
                  <Star className="w-3.5 h-3.5 text-accent fill-current" aria-hidden="true" />
                  {service.rating.toFixed(1)}
                </span>
                {service.verified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-tint text-gold-text text-[11px] font-bold shadow">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Verified
                  </span>
                )}
              </div>

              <button
                type="button"
                aria-label={isFavorite ? 'Remove from favorites' : 'Save package'}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(service.id)}
                className="w-10 h-10 rounded-full bg-surface/95 shadow flex items-center justify-center text-accent hover:scale-105 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Heart
                  className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-accent text-onAccent text-xs font-bold shadow">
              {service.badge}
            </span>
          </div>

          {/* Title Block */}
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-bold text-ink leading-tight">
                  {service.name}
                </h1>
                <p className="text-xs font-medium text-muted mt-0.5">{service.byLine}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-display text-2xl font-bold text-primary tabular-nums">
                  ${computedTotal.toLocaleString()}
                </p>
                <p className="text-xs text-muted line-through tabular-nums">
                  ${computedOriginal.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-low border border-border text-xs font-semibold text-ink">
                <Clock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                {service.durationLabel}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold-tint text-gold-text text-xs font-semibold tabular-nums">
                ${service.deposit} Deposit Holds Date
              </span>
            </div>

            <p className="text-sm text-muted leading-relaxed pt-1">{service.shortDesc}</p>
          </div>
        </div>

        {/* Right/Main Column on Tablet */}
        <div className="tablet:col-span-6 space-y-5">
          {/* 2x2 Guest Tier / Frequency Card with Savings */}
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-ink">
                Select Guest Size / Tier
              </h2>
              <span className="text-xs font-semibold text-muted">{activeTier.note}</span>
            </div>

            <div
              className="grid grid-cols-2 gap-2.5"
              role="radiogroup"
              aria-label="Event guest size tier"
            >
              {service.guestTiers.map((tier) => {
                const active = tier.id === selectedTierId;
                const tierPrice = Math.round(service.price * tier.multiplier);
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`text-left p-3 rounded-2xl border transition min-h-[68px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? 'bg-primary-tint/70 border-primary shadow-sm'
                        : 'bg-surface-low/60 border-border hover:bg-surface-low'
                    }`}
                  >
                    <p className="text-xs font-bold text-ink">{tier.label}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm font-extrabold text-primary tabular-nums">
                        ${tierPrice.toLocaleString()}
                      </span>
                      {tier.savings > 0 && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gold-tint text-gold-text">
                          Save ${tier.savings}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-surface-low px-3.5 py-2.5 border border-border/70 flex items-center justify-between text-xs">
              <span className="text-muted font-medium">Bundle &amp; tier savings</span>
              <span className="font-extrabold text-success tabular-nums">
                −${totalSavings.toLocaleString()} saved
              </span>
            </div>
          </Card>

          {/* What's Included */}
          <Card className="space-y-3">
            <h2 className="font-display text-lg font-bold text-ink">What&apos;s Included</h2>
            <ul className="space-y-2.5">
              {service.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5 text-xs text-ink leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>

            {service.id !== 'kids-mocktail' && service.id !== 'wedding-notary' && (
              <button
                type="button"
                onClick={() => onOpenShoppingList(35)}
                className="w-full min-h-[42px] rounded-full bg-surface-low border border-border text-xs font-bold text-ink flex items-center justify-center gap-2 hover:bg-surface-tint transition"
              >
                <Wine className="w-4 h-4 text-accent" aria-hidden="true" />
                Preview Dry-Hire Alcohol Shopping List
              </button>
            )}
          </Card>

          {/* See the Difference (Heading + Interactive chip only, no subtitle) */}
          <BeforeAfterSlider
            beforeImage={service.beforeImage}
            afterImage={service.afterImage}
            beforeLabel="DIY Table"
            afterLabel="Mixin & Fixin"
          />

          {/* Section Accordion Checklist with Progress Counts */}
          <section aria-label="Event prep checklist" className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-ink">Prep &amp; Bar Checklist</h2>
            {service.prepChecklists.map((group) => {
              const isOpen = openSection === group.section;
              const completedCount = group.items.filter(
                (item) => checkedItems[`${group.section}:${item}`]
              ).length;

              return (
                <div
                  key={group.section}
                  className="bg-surface rounded-card border border-border/80 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSection(isOpen ? '' : group.section)}
                    className="w-full px-4 py-3.5 min-h-[48px] flex items-center justify-between gap-3 text-left hover:bg-surface-low/60 transition"
                  >
                    <div>
                      <p className="text-sm font-bold text-ink">{group.section}</p>
                      <p className="text-[11px] text-muted tabular-nums">
                        {completedCount} of {group.items.length} checked
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-accent transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-3.5 pt-1 border-t border-border/50 space-y-2">
                      {group.items.map((item) => {
                        const key = `${group.section}:${item}`;
                        const checked = !!checkedItems[key];
                        return (
                          <label
                            key={key}
                            className="flex items-start gap-2.5 py-1 cursor-pointer text-xs text-ink"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCheckItem(key)}
                              className="mt-0.5 w-4 h-4 rounded text-accent focus:ring-accent"
                            />
                            <span className={checked ? 'line-through text-muted' : ''}>{item}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        </div>
      </div>

      {/* Sticky Bottom Bar inside #app-shell */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-surface/95 backdrop-blur-md border-t border-border px-4 pt-3 pb-[calc(0.85rem+var(--safe-bottom))] flex items-center justify-between gap-3 shadow-nav">
        <div>
          <p className="text-[11px] text-muted">Package Rate</p>
          <p className="text-xl font-extrabold text-primary tabular-nums leading-tight">
            ${computedTotal.toLocaleString()}
          </p>
        </div>
        <Button
          variant="primary"
          className="flex-1 max-w-[230px] glam-shimmer"
          onClick={() => onBookNow(service.id, computedTotal, activeTier.label)}
        >
          Book Now (${service.deposit} Deposit)
        </Button>
      </div>
    </div>
  );
}
