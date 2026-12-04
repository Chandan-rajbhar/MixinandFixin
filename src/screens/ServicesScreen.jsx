import React, { useEffect, useRef, useState } from 'react';
import { Search, Star, Clock, Martini, X } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

export function ServicesScreen({
  selectedCategory,
  onSelectCategory,
  onSelectService,
  onBookService,
  favorites,
  onToggleFavorite,
}) {
  const [query, setQuery] = useState('');
  const tabRefs = useRef({});

  useEffect(() => {
    const activeEl = tabRefs.current[selectedCategory];
    if (activeEl?.scrollIntoView) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [selectedCategory]);

  const filtered = SERVICES.filter((svc) => {
    const matchesCat = selectedCategory === 'all' || svc.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      svc.name.toLowerCase().includes(q) ||
      svc.shortDesc.toLowerCase().includes(q) ||
      svc.badge.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <div className="px-4 py-4 space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Packages &amp; Services</h1>
        <p className="text-xs text-muted mt-0.5">
          Licensed mobile bartending, kids mocktail bars, classes &amp; notary
        </p>
      </div>

      {/* Search Bar (Stitch searchbar-standard) */}
      <div className="flex items-center w-full bg-surface rounded-full border border-border px-4 min-h-[44px] shadow-sm focus-within:ring-2 focus-within:ring-accent">
        <Search className="w-4 h-4 text-muted mr-2 shrink-0" aria-hidden="true" />
        <input
          type="search"
          aria-label="Search packages and services"
          placeholder="Search packages (e.g. Luxe Mix, Kids, Notary)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-xs font-medium text-ink placeholder:text-muted focus:outline-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery('')}
            className="w-7 h-7 rounded-full hover:bg-surface-low flex items-center justify-center text-muted"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Auto-centering Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Service category filters"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              ref={(el) => {
                tabRefs.current[cat.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                active
                  ? 'bg-primary text-on-primary border-primary shadow-sm'
                  : 'bg-surface text-ink border-border hover:bg-surface-low'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Package Cards Grid (1-col phone, 3-col tablet) */}
      {filtered.length === 0 ? (
        <Card className="py-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-surface-low mx-auto flex items-center justify-center text-accent">
            <Martini className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-ink">No matching packages</p>
            <p className="text-xs text-muted">
              Try clearing your search or switching back to all packages.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setQuery('');
              onSelectCategory('all');
            }}
          >
            Show All Packages
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 tablet:grid-cols-3 gap-3.5">
          {filtered.map((svc) => {
            const isFav = favorites.includes(svc.id);
            return (
              <Card
                key={svc.id}
                padding="p-3.5"
                className="flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-surface-low">
                    <SafeImage src={svc.image} alt={svc.name} width={360} height={180} />
                    <button
                      type="button"
                      aria-label={isFav ? `Remove ${svc.name} from favorites` : `Save ${svc.name}`}
                      aria-pressed={isFav}
                      onClick={() => onToggleFavorite(svc.id)}
                      className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-surface/90 shadow flex items-center justify-center transition ${
                        isFav ? 'text-accent' : 'text-muted hover:text-ink'
                      }`}
                    >
                      <span className="text-sm leading-none">{isFav ? '♥' : '♡'}</span>
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg font-bold text-ink leading-snug">
                        {svc.name}
                      </h2>
                      <div className="flex items-center gap-2.5 mt-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-1 font-bold text-ink">
                          <Star className="w-3.5 h-3.5 text-accent fill-current" aria-hidden="true" />
                          {svc.rating.toFixed(1)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          {svc.durationLabel}
                        </span>
                      </div>
                    </div>
                    <p className="text-lg font-extrabold text-primary tabular-nums shrink-0">
                      ${svc.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onSelectService(svc.id)}
                  >
                    Package Details
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onBookService(svc.id)}
                  >
                    Book Now
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
