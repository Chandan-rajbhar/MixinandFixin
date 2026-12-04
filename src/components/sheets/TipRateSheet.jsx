import React, { useState } from 'react';
import { Star, Heart } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../ui/Button';

const COMPLIMENT_TAGS = [
  'Glam Bar Setup',
  'Signature Cocktails',
  'Super Punctual',
  'Spotless Breakdown',
  'Great Energy',
];

const TIP_AMOUNTS = [0, 20, 40, 65, 100];

export function TipRateSheet({ booking, isOpen, onClose, onSubmitRating }) {
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState(['Glam Bar Setup', 'Great Energy']);
  const [tip, setTip] = useState(40);
  const [note, setNote] = useState('');

  if (!booking) return null;

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Tip & Rate Your Bartender"
      subtitle={`${booking.packageName} • ${booking.bartender}`}
      footer={
        <Button
          variant="primary"
          className="w-full"
          onClick={() => {
            onSubmitRating(booking.id, { rating, tip, tags: selectedTags, note });
            onClose();
          }}
        >
          <Heart className="w-4 h-4" aria-hidden="true" />
          Submit {rating}-Star Review{tip > 0 ? ` + $${tip} Tip` : ''}
        </Button>
      }
    >
      <div className="space-y-5">
        {/* Star Rating */}
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold text-muted">Tap a star to rate your experience</p>
          <div className="flex items-center justify-center gap-2" role="radiogroup" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                aria-label={`${value} star${value > 1 ? 's' : ''}`}
                onClick={() => setRating(value)}
                className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-surface-low transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Star
                  className={`w-7 h-7 ${
                    value <= rating ? 'text-accent fill-current' : 'text-border'
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Compliment Tags */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            What stood out?
          </p>
          <div className="flex flex-wrap gap-2">
            {COMPLIMENT_TAGS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleTag(tag)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-ink border-border hover:bg-surface-low'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tip Pills */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            Add a Gratuity Tip
          </p>
          <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Tip amount">
            {TIP_AMOUNTS.map((amt) => {
              const active = tip === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTip(amt)}
                  className={`min-h-[42px] rounded-2xl text-xs font-bold tabular-nums border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? 'bg-accent text-onAccent border-accent'
                      : 'bg-surface-low text-ink border-border hover:bg-surface-tint'
                  }`}
                >
                  {amt === 0 ? 'None' : `$${amt}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="tip-note" className="block text-xs font-semibold text-ink">
            Shoutout Note (Optional)
          </label>
          <textarea
            id="tip-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Share a sparkle moment from your event..."
            className="w-full rounded-2xl border border-border bg-surface p-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>
    </BottomSheet>
  );
}
