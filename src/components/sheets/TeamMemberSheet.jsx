import React from 'react';
import { Star, ShieldCheck, MapPin } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

export function TeamMemberSheet({ member, isOpen, onClose, onRequestMember }) {
  if (!member) return null;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={member.name}
      subtitle={member.role}
      footer={
        <Button
          variant="primary"
          className="w-full"
          onClick={() => {
            onRequestMember(member);
            onClose();
          }}
        >
          Request {member.name.split(' ')[0]} for Event
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-20 h-20 rounded-card overflow-hidden border border-border shrink-0 bg-surface-low">
            <SafeImage
              src={member.portrait || member.image}
              alt={member.name}
              width={80}
              height={80}
            />
          </div>
          <div className="space-y-1.5 min-w-0">
            {member.verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-tint text-gold-text text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Licensed & Insured
              </span>
            )}
            <div className="flex items-center gap-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1 font-semibold text-ink">
                <Star className="w-3.5 h-3.5 text-accent fill-current" aria-hidden="true" />
                {member.rating.toFixed(1)}
              </span>
              <span className="tabular-nums">{member.eventsCount}+ events</span>
            </div>
            <p className="inline-flex items-center gap-1 text-xs text-muted">
              <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              {member.location}
            </p>
          </div>
        </div>

        <p className="text-sm text-ink leading-relaxed">{member.bio}</p>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
            Specialties
          </h3>
          <div className="flex flex-wrap gap-2">
            {member.specialties.map((spec) => (
              <span
                key={spec}
                className="px-3 py-1.5 rounded-full bg-surface-low border border-border text-xs font-semibold text-ink"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}
