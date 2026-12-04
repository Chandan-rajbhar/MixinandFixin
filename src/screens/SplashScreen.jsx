import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { APP_CONFIG } from '../config';
import { SERVICES, BRAND_IMAGES } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

const SLIDES = [
  {
    title: 'Make Your Event Feel Like a Glam Party',
    subtitle:
      'Licensed, insured mobile bartending for birthdays, weddings, girls’ nights & kids’ mocktails.',
    image: SERVICES[0].image,
    alt: 'The Luxe Mix gold cocktail bar cart with champagne flutes',
  },
  {
    title: 'Signature Menus & Bar Styling Included',
    subtitle:
      'From Strawberry Henny & Lemon Drops to cotton candy flutes — setup & breakdown handled.',
    image: SERVICES[1].image,
    alt: 'The Glam Pour pink cocktail with gold shaker',
  },
  {
    title: 'Lock Your Date With a $100 Deposit',
    subtitle:
      'Pick your package, get your dry-hire alcohol shopping list, and celebrate stress-free.',
    image: BRAND_IMAGES.gallery6BarServiceImg,
    alt: "Ca'Twinkle Holley serving at a Central Florida mobile bar",
  },
];

export function SplashScreen({ onGetStarted, onBrowsePackages }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = SLIDES[slideIdx];

  return (
    <div className="flex-1 min-h-full bg-hero text-heroText px-5 pt-[max(20px,var(--safe-top))] pb-[max(24px,var(--safe-bottom))] flex flex-col justify-between gap-5">
      {/* Top Brand Bar */}
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-white/25 bg-white/10 shrink-0">
            <SafeImage
              src={APP_CONFIG.LOGO_PLACEHOLDER}
              alt={APP_CONFIG.APP_NAME}
              width={36}
              height={36}
              loading="eager"
            />
          </div>
          <span className="font-brand text-xl font-bold tracking-tight truncate">
            {APP_CONFIG.APP_NAME}
          </span>
        </div>
      </div>

      {/* Editorial Copy + Clean Photo Showcase */}
      <div className="space-y-4 my-auto">
        <div className="space-y-2">
          <h1 className="font-display text-[28px] font-bold leading-[1.15] tracking-tight text-balance">
            {current.title}
          </h1>
          <p className="text-sm text-heroText/80 leading-relaxed">
            {current.subtitle}
          </p>
        </div>

        <div className="rounded-card-lg overflow-hidden border border-white/15 shadow-2xl h-64 bg-black/20">
          <SafeImage
            src={current.image}
            alt={current.alt}
            width={400}
            height={260}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Slide Dots + Next */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2" role="tablist" aria-label="Welcome slides">
            {SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={idx === slideIdx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-accent' : 'w-2 bg-white/30 hover:bg-white/55'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              slideIdx < SLIDES.length - 1 ? setSlideIdx((i) => i + 1) : onGetStarted()
            }
            className="min-h-[40px] px-3 rounded-full text-xs font-semibold text-heroText/85 hover:bg-white/10 inline-flex items-center gap-1"
          >
            {slideIdx < SLIDES.length - 1 ? 'Next' : 'Enter App'}
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Primary & Secondary CTAs */}
      <div className="space-y-2 shrink-0">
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
          className="w-full min-h-[42px] rounded-full border border-white/20 text-xs font-semibold text-heroText/90 hover:bg-white/10 transition"
        >
          Browse Packages &amp; Pricing
        </button>
      </div>
    </div>
  );
}
