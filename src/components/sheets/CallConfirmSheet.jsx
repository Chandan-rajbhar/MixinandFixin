import React from 'react';
import { Phone, Clock, MapPin } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../ui/Button';
import { APP_CONFIG } from '../../config';

export function CallConfirmSheet({ isOpen, onClose, onCallTriggered }) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={`Call ${APP_CONFIG.APP_NAME}`}
      subtitle={`${APP_CONFIG.FOUNDER_NAME} • ${APP_CONFIG.SERVICE_AREA}`}
      footer={
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <a
            href={`tel:${APP_CONFIG.CONTACT.phonePrimary.replace(/[^0-9]/g, '')}`}
            onClick={() => {
              onCallTriggered(APP_CONFIG.CONTACT.phonePrimary);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-5 py-2.5 text-sm font-semibold bg-primary text-on-primary shadow-soft hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call Primary
          </a>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="p-3.5 rounded-card bg-surface-low border border-border flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted">Primary Booking Line</p>
            <p className="text-base font-bold text-ink tabular-nums">
              {APP_CONFIG.CONTACT.phonePrimary}
            </p>
          </div>
          <a
            href={`tel:${APP_CONFIG.CONTACT.phonePrimary.replace(/[^0-9]/g, '')}`}
            onClick={() => {
              onCallTriggered(APP_CONFIG.CONTACT.phonePrimary);
              onClose();
            }}
            className="min-h-[40px] px-4 rounded-full bg-surface border border-border text-xs font-semibold text-ink inline-flex items-center gap-1.5 hover:bg-surface-tint"
          >
            <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            Dial
          </a>
        </div>

        <div className="p-3.5 rounded-card bg-surface-low border border-border flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted">Direct Mobile / Text</p>
            <p className="text-base font-bold text-ink tabular-nums">
              {APP_CONFIG.CONTACT.phoneSecondary}
            </p>
          </div>
          <a
            href={`tel:${APP_CONFIG.CONTACT.phoneSecondary.replace(/[^0-9]/g, '')}`}
            onClick={() => {
              onCallTriggered(APP_CONFIG.CONTACT.phoneSecondary);
              onClose();
            }}
            className="min-h-[40px] px-4 rounded-full bg-surface border border-border text-xs font-semibold text-ink inline-flex items-center gap-1.5 hover:bg-surface-tint"
          >
            <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            Dial
          </a>
        </div>

        <div className="p-3.5 rounded-card bg-surface border border-border space-y-1.5 text-xs text-muted">
          <p className="flex items-center gap-2 text-ink font-semibold">
            <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
            Availability Hours
          </p>
          <p>Mon–Fri: from 9:00 AM • Sat–Sun: from 8:00 AM</p>
          <p className="flex items-center gap-1.5 pt-1">
            <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            {APP_CONFIG.CONTACT.address}
          </p>
        </div>
      </div>
    </BottomSheet>
  );
}
