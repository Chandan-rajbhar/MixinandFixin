import React, { useState } from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { APP_CONFIG } from '../config';
import { BRAND_IMAGES } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

const SLIDES = [
  {
    title: 'Make Your Event Feel Like a Glam Party',
    subtitle:
      'Licensed, insured, and full of sparkle. Mobile bartending for birthdays, weddings, girls’ nights & kids’ mocktail parties.',
    badge: 'Est. 2021 • Central Florida',
    image: BRAND_IMAGES.founderBartendingShirt,
  },
  {
    title: 'Custom Signature Menus & Bar Styling',
    subtitle:
      'From Strawberry Henny & Lemon Drops to cotton candy mocktail flutes — setup & breakdown are always included.',
    badge: 'Dry-Hire Friendly',
    image: BRAND_IMAGES.gallery8SignatureMenuImg,
  },
  {
    title: 'Lock Your Date With a $100 Deposit',
    subtitle:
      'Pick your package, generate your alcohol shopping list in seconds, and celebrate stress-free.',
    badge: 'Sanford & Orlando, FL',
    image: BRAND_IMAGES.gallery6BarServiceImg,
  },
];

export function SplashScreen({ onGetStarted, onBrowsePackages }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = SLIDES[slideIdx];

  return (
    <div className="min-h-full bg-hero text-heroText px-5 pt-[max(24px,calc(12px+var(--safe-top)))] pb-[max(28px,calc(16px+var(--safe-bottom)))] flex flex-col justify-between gap-6">
      {/* Top Brand Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl overflow-hidden border border-white/25 bg-white/10 shrink-0">
            <SafeImage
              src={APP_CONFIG.LOGO_PLACEHOLDER}
              alt={APP_CONFIG.APP_NAME}
              width={40}
              height={40}
              loading="eager"
            />
          </div>
          <span className="font-brand text-3xl leading-none">{APP_CONFIG.APP_NAME}</span>
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          Licensed
        </span>
      </div>

      {/* Hero Photo Card + Copy */}
      <div className="space-y-5 my-auto">
        <div className="relative rounded-card-lg overflow-hidden border border-white/15 shadow-2xl h-64 bg-black/25">
          <SafeImage
            src={current.image}
            alt={current.title}
            width={400}
            height={260}
            loading="eager"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
          <span className="absolute bottom-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-accent text-onAccent text-xs font-bold shadow">
            {current.badge}
          </span>
        </div>

        <div className="space-y-2.5">
          <h1 className="font-display text-3xl font-bold leading-tight text-balance">
            {current.title}
          </h1>
          <p className="text-sm text-heroText/85 leading-relaxed">
            {current.subtitle}
          </p>
        </div>

        {/* Slide Dots + Next */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2" role="tablist" aria-label="Intro slides">
            {SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={idx === slideIdx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-accent' : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {slideIdx < SLIDES.length - 1 && (
            <button
              type="button"
              onClick={() => setSlideIdx((i) => i + 1)}
              className="min-h-[40px] px-3 rounded-full text-xs font-semibold text-heroText/90 hover:bg-white/10 inline-flex items-center gap-1"
            >
              Next
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Primary Pill CTA */}
      <div className="space-y-2.5 pt-2">
        <Button
          variant="accent"
          size="lg"
          className="w-full glam-shimmer"
          onClick={onGetStarted}
        >
          Get Started
        </Button>

        <button
          type="button"
          onClick={onBrowsePackages}
          className="w-full min-h-[40px] text-xs font-semibold text-heroText/85 hover:text-heroText underline underline-offset-4"
        >
          Browse Packages & Pricing
        </button>
      </div>
    </div>
  );
}
