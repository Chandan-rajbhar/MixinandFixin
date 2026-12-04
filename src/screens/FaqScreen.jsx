import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { FAQS } from '../data/mockData';
import { Button } from '../components/ui/Button';

export function FaqScreen({ onBookNow }) {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(FAQS[0].id);

  const filtered = FAQS.filter((f) => {
    const q = query.trim().toLowerCase();
    return !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
  });

  return (
    <div className="px-4 py-4 space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Frequently Asked Questions</h1>
        <p className="text-xs text-muted mt-0.5">Everything you need to know before you book</p>
      </div>

      {/* Searchable input */}
      <div className="flex items-center bg-surface rounded-full border border-border px-4 min-h-[44px] shadow-sm">
        <Search className="w-4 h-4 text-muted mr-2 shrink-0" aria-hidden="true" />
        <input
          type="search"
          aria-label="Search FAQs"
          placeholder="Search alcohol policy, deposit, classes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none"
        />
      </div>

      <div className="space-y-2.5">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="bg-surface rounded-card border border-border/80 shadow-soft overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full px-4 py-3.5 min-h-[48px] flex items-center justify-between gap-3 text-left hover:bg-surface-low/50 transition"
              >
                <span className="text-xs font-bold text-ink leading-snug">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-border/50">
                  <p className="text-xs text-muted leading-relaxed">{item.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-2">
        <Button variant="primary" className="w-full" onClick={onBookNow}>
          Book Your Event
        </Button>
      </div>
    </div>
  );
}
