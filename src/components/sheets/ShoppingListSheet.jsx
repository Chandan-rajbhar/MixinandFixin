import React, { useState } from 'react';
import { Copy, Minus, Plus, CheckCircle2, Wine } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../ui/Button';
import { SIGNATURE_DRINKS } from '../../data/mockData';
import { calculateDryHireList } from '../ui/AlcoholHelperCard';

export function ShoppingListSheet({ isOpen, onClose, initialGuests = 40, onCopyList }) {
  const [guests, setGuests] = useState(initialGuests);
  const [selectedDrinks, setSelectedDrinks] = useState(['strawberry-henny', 'lemon-drop']);
  const [mocktailOnly, setMocktailOnly] = useState(false);

  const stats = calculateDryHireList(guests, mocktailOnly);

  const toggleDrink = (id) => {
    setSelectedDrinks((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((d) => d !== id)
          : prev
        : [...prev, id]
    );
  };

  const chosenMenu = SIGNATURE_DRINKS.filter((d) => selectedDrinks.includes(d.id));

  const handleCopy = () => {
    const lines = [
      `Mixin & Fixin Dry-Hire Shopping List (${guests} guests)`,
      mocktailOnly ? '- 100% Mocktail / Sparkling Cider Bar' : `- ${stats.spiritBottles}x 750ml Base Spirits (${chosenMenu.map((d) => d.spirit).join(', ')})`,
      `- ${stats.wineOrBubbly}x Bottles Champagne / Sparkling Wine`,
      `- ${stats.mixersLiters}L Mixers & Juices`,
      `- ${stats.iceLbs} lbs Bagged Ice`,
      `- ${stats.garnishPacks}x Fresh Garnish Packs`,
    ].join('\n');
    onCopyList(lines);
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Alcohol Shopping List Helper"
      subtitle="Dry-hire spirit & mixer estimator by guest count"
      footer={
        <Button variant="primary" className="w-full" onClick={handleCopy}>
          <Copy className="w-4 h-4" aria-hidden="true" />
          Copy Shopping List
        </Button>
      }
    >
      <div className="space-y-4">
        {/* Guest Count Stepper */}
        <div className="p-3.5 rounded-card bg-surface-low border border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-ink">Guest Count</p>
            <p className="text-[11px] text-muted">Adjust to recalculate bottle totals</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Decrease guest count"
              onClick={() => setGuests((g) => Math.max(10, g - 5))}
              className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-ink hover:bg-surface-tint"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="w-10 text-center font-bold text-base tabular-nums">{guests}</span>
            <button
              type="button"
              aria-label="Increase guest count"
              onClick={() => setGuests((g) => Math.min(300, g + 5))}
              className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-ink hover:bg-surface-tint"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mocktail toggle */}
        <label className="flex items-center justify-between p-3 rounded-2xl bg-surface border border-border cursor-pointer min-h-[44px]">
          <span className="text-xs font-semibold text-ink">Alcohol-free / Mocktail Party Mode</span>
          <input
            type="checkbox"
            checked={mocktailOnly}
            onChange={(e) => setMocktailOnly(e.target.checked)}
            className="w-5 h-5 accent-current text-accent rounded"
          />
        </label>

        {/* Signature Menu Picker */}
        {!mocktailOnly && (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Choose Signature Cocktails
            </p>
            <div className="space-y-2">
              {SIGNATURE_DRINKS.map((drink) => {
                const active = selectedDrinks.includes(drink.id);
                return (
                  <button
                    key={drink.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDrink(drink.id)}
                    className={`w-full text-left p-3 rounded-2xl border transition flex items-start gap-2.5 ${
                      active
                        ? 'bg-primary-tint/60 border-primary'
                        : 'bg-surface border-border hover:bg-surface-low'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-accent' : 'text-border'}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-ink">
                        {drink.name} <span className="text-muted font-medium">({drink.spirit})</span>
                      </p>
                      <p className="text-[11px] text-muted mt-0.5">{drink.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Calculated List */}
        <div className="p-3.5 rounded-card bg-surface-low border border-border space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-gold-text flex items-center gap-1.5">
            <Wine className="w-3.5 h-3.5" aria-hidden="true" />
            Suggested Purchase Quantities
          </p>
          <ul className="space-y-1.5 text-xs text-ink">
            {!mocktailOnly && (
              <li className="flex justify-between">
                <span>750ml Base Spirits ({chosenMenu.map((d) => d.spirit).join(' / ')})</span>
                <strong className="tabular-nums">{stats.spiritBottles} bottles</strong>
              </li>
            )}
            <li className="flex justify-between">
              <span>{mocktailOnly ? 'Sparkling Cider / Zero-Proof Bubbly' : 'Champagne / Prosecco'}</span>
              <strong className="tabular-nums">{stats.wineOrBubbly} bottles</strong>
            </li>
            <li className="flex justify-between">
              <span>Juices, Syrups & Sodas</span>
              <strong className="tabular-nums">{stats.mixersLiters} liters</strong>
            </li>
            <li className="flex justify-between">
              <span>Bagged Ice (Cooler + Service)</span>
              <strong className="tabular-nums">{stats.iceLbs} lbs</strong>
            </li>
            <li className="flex justify-between">
              <span>Fresh Citrus & Berry Garnishes</span>
              <strong className="tabular-nums">{stats.garnishPacks} packs</strong>
            </li>
          </ul>
        </div>
      </div>
    </BottomSheet>
  );
}
