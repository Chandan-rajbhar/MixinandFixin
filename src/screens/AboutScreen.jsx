import React from 'react';
import { ShieldCheck, MapPin, Award } from 'lucide-react';
import { APP_CONFIG } from '../config';
import { BRAND_IMAGES } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

export function AboutScreen({ onBookNow, onOpenContact }) {
  return (
    <div className="px-4 py-4 space-y-5">
      <div className="relative rounded-card-lg overflow-hidden border border-border shadow-soft h-60 bg-surface-low">
        <SafeImage
          src={BRAND_IMAGES.founderGlamBehind}
          alt="Ca'Twinkle Holley — The Glam Behind the Brand"
          width={500}
          height={260}
          loading="eager"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-tint text-gold-text text-xs font-bold">
          Est. {APP_CONFIG.ESTABLISHED} • {APP_CONFIG.SERVICE_AREA}
        </span>
        <h1 className="font-display text-2xl font-bold text-ink">
          Meet {APP_CONFIG.FOUNDER_NAME}
        </h1>
        <p className="text-sm text-ink leading-relaxed">
          I&apos;m Ca&apos;Twinkle Holley — licensed, certified, and glam by nature. Every service I offer
          is done with sparkle, professionalism, and a bold touch of personality.
        </p>
      </div>

      <Card className="space-y-3">
        <h2 className="font-display text-lg font-bold text-ink">About Mixin &amp; Fixin</h2>
        <p className="text-xs text-muted leading-relaxed">
          Founded in 2021, Mixin &amp; Fixin is more than just bartending — it&apos;s a full glam
          experience. From birthday parties to weddings, girls&apos; nights to corporate events and kids&apos;
          mocktail celebrations, we bring style, sparkle, and skilled service right to your event
          space.
        </p>
        <p className="text-xs text-muted leading-relaxed">
          Whether you&apos;re sipping on a signature Strawberry Henny or watching a mocktail tower come
          to life, Mixin &amp; Fixin creates unforgettable drink moments, every time.
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card padding="p-3.5" className="space-y-1.5">
          <ShieldCheck className="w-5 h-5 text-accent" aria-hidden="true" />
          <p className="text-xs font-bold text-ink">Licensed &amp; Insured</p>
          <p className="text-[11px] text-muted">Full liability coverage &amp; venue COI ready.</p>
        </Card>
        <Card padding="p-3.5" className="space-y-1.5">
          <Award className="w-5 h-5 text-accent" aria-hidden="true" />
          <p className="text-xs font-bold text-ink">Notary &amp; Officiant</p>
          <p className="text-[11px] text-muted">Florida marriage licensing &amp; elopements.</p>
        </Card>
      </div>

      <Card padding="p-3.5" className="flex items-center gap-3 bg-surface-low">
        <MapPin className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
        <div className="text-xs">
          <p className="font-bold text-ink">Based in {APP_CONFIG.CONTACT.address}</p>
          <p className="text-muted">Serving Sanford, Lake Mary, Orlando &amp; surrounding areas.</p>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-2.5">
        <Button variant="secondary" onClick={onOpenContact}>
          Contact Us
        </Button>
        <Button variant="primary" onClick={onBookNow}>
          Book Event
        </Button>
      </div>
    </div>
  );
}
