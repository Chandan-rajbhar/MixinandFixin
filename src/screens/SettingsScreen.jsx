import React, { useState } from 'react';
import { Palette, Bell, RotateCcw, Check } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function SettingsScreen({
  theme,
  presets,
  onSelectTheme,
  onResetDemoData,
}) {
  const [prefs, setPrefs] = useState({
    bookingAlerts: true,
    promoDrops: true,
    smsReminders: true,
  });

  const togglePref = (key) => {
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
  };

  return (
    <div className="px-4 py-4 space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Settings</h1>
        <p className="text-xs text-muted mt-0.5">App theme, notifications &amp; demo controls</p>
      </div>

      {/* App Theme Swatch Picker */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-accent" aria-hidden="true" />
          <h2 className="text-sm font-bold text-ink">App Theme</h2>
        </div>

        <div className="space-y-2" role="radiogroup" aria-label="App theme presets">
          {presets.map((preset) => {
            const active = theme === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectTheme(preset.id)}
                className={`w-full p-3 rounded-2xl border flex items-center justify-between gap-3 text-left transition min-h-[54px] ${
                  active
                    ? 'bg-primary-tint/70 border-primary shadow-sm'
                    : 'bg-surface-low/50 border-border hover:bg-surface-low'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center -space-x-1.5 shrink-0" aria-hidden="true">
                    {preset.swatches.map((color, idx) => (
                      <span
                        key={idx}
                        className="w-6 h-6 rounded-full border-2 border-surface shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-ink">{preset.label}</p>
                    <p className="text-[11px] text-muted truncate">{preset.description}</p>
                  </div>
                </div>
                {active && (
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Notification Toggles */}
      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-accent" aria-hidden="true" />
          <h2 className="text-sm font-bold text-ink">Notification Preferences</h2>
        </div>
        {[
          { key: 'bookingAlerts', label: 'Booking & Deposit Alerts' },
          { key: 'smsReminders', label: 'Event Day SMS Reminders' },
          { key: 'promoDrops', label: 'Glam Perks & Promo Codes' },
        ].map((item) => (
          <label
            key={item.key}
            className="flex items-center justify-between gap-3 py-1.5 min-h-[42px] cursor-pointer text-xs font-semibold text-ink"
          >
            <span>{item.label}</span>
            <input
              type="checkbox"
              checked={prefs[item.key]}
              onChange={() => togglePref(item.key)}
              className="w-5 h-5 rounded text-accent focus:ring-accent"
            />
          </label>
        ))}
      </Card>

      {/* Reset Demo Data */}
      <Card className="space-y-2.5">
        <h2 className="text-sm font-bold text-ink">Demo Data</h2>
        <p className="text-xs text-muted">
          Reset bookings, notifications, chat messages, cart, and theme back to default values.
        </p>
        <Button variant="outline" size="sm" className="w-full" onClick={onResetDemoData}>
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Reset Demo Data
        </Button>
      </Card>
    </div>
  );
}
