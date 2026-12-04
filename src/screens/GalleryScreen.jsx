import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { APP_CONFIG } from '../config';
import { SafeImage } from '../components/ui/SafeImage';

const GALLERY_CATS = [
  { id: 'all', label: 'All' },
  { id: 'weddings', label: 'Weddings & VIP' },
  { id: 'birthdays', label: 'Birthdays & Brunch' },
  { id: 'kids', label: 'Kids Mocktails' },
  { id: 'menus', label: 'Menus & Drinks' },
  { id: 'classes', label: 'Notary & Classes' },
];

export function GalleryScreen() {
  const [filter, setFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    setPortalTarget(document.getElementById('app-shell'));
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const items = GALLERY_ITEMS.filter((g) => filter === 'all' || g.category === filter);

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Event Gallery</h1>
          <p className="text-xs text-muted mt-0.5">Real moments from Central Florida events</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold-tint text-gold-text text-[11px] font-bold">
          {APP_CONFIG.CONTACT.instagram}
        </span>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4" role="tablist">
        {GALLERY_CATS.map((c) => {
          const active = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition ${
                active
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface text-ink border-border hover:bg-surface-low'
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Masonry Grid (2 cols phone, 3 cols tablet) */}
      <div className="columns-2 tablet:columns-3 gap-3 space-y-3">
        {items.map((item) => (
          <figure
            key={item.id}
            className="break-inside-avoid bg-surface rounded-card p-2 border border-border/80 shadow-soft"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(item)}
              className="w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
            >
              <div
                className={`w-full rounded-2xl overflow-hidden bg-surface-low mb-2 ${
                  item.aspect === 'wide' ? 'h-36' : item.aspect === 'square' ? 'h-40' : 'h-52'
                }`}
              >
                <SafeImage src={item.image} alt={item.caption} width={300} height={320} />
              </div>
              <figcaption className="px-1 pb-1">
                <span className="block text-xs font-bold text-ink leading-snug">{item.title}</span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Lightbox Viewer inside #app-shell */}
      {portalTarget &&
        lightboxItem &&
        ReactDOM.createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="absolute inset-0 z-[75] bg-black/88 flex flex-col justify-between p-4 text-white"
          >
            <div className="flex items-center justify-between pt-[max(8px,var(--safe-top))]">
              <p className="text-sm font-bold truncate pr-3">{lightboxItem.title}</p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center py-4">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.caption}
                className="max-w-full max-h-full object-contain rounded-2xl"
              />
            </div>
            <p className="text-xs text-white/85 text-center pb-[max(8px,var(--safe-bottom))]">
              {lightboxItem.caption}
            </p>
          </div>,
          portalTarget
        )}
    </div>
  );
}
