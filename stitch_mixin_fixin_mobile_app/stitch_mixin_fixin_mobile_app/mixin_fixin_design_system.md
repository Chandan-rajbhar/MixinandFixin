---
name: "Mixin & Fixin — Glam Mobile Bartending"
description: "A glam, playful, premium mobile design system for Mixin & Fixin, pairing blush cream surfaces, hot pink accents, champagne gold script, and dark plum typography."
---

## Overview

Mixin & Fixin is a luxury mobile bartending and event-service brand from Central Florida ("Glam meets hustle"). The interface blends modern e-commerce clarity with celebratory warmth: airy blush-cream backgrounds, crisp white elevated cards with soft 20–24px rounded corners, dark plum primary actions, hot pink highlights, and subtle champagne gold sparkle details.

The visual direction is **Glam & Playful Premium** — approachable enough for girls' nights and kids' mocktail parties, yet polished enough for weddings and VIP events.

## Colors

The palette preserves Mixin & Fixin's signature brand colors while pairing every surface with high-contrast dark plum or white foreground tokens.

- **Primary (Dark Plum `#2B0A24`):** Used for primary headlines, body text, active category pills, and full-width primary CTA buttons ("Get Started", "Book Now").
- **Hot Pink (`#E91E8C`):** Used for celebratory CTAs ("Book Now" in hero), active tab indicators, checkmarks, and heart icons.
- **Champagne Gold (`#D4AF37`):** Used for the brand script logo, sparkle icons, and luxury accents; paired with deep gold (`#735C00`) for accessible text on light badges.
- **Blush Cream (`#FFF5F8`) & White (`#FFFFFF`):** Blush cream forms the main app canvas; white cards float above it with soft rose-tinted ambient shadows.
- **Soft Rose (`#F8C8DC`):** Used for secondary buttons ("Add to Event"), subtle borders, and tinted promo banners.

```yaml
colors:
  primary: "#2B0A24"
  on-primary: "#FFFFFF"
  hot-pink: "#E91E8C"
  on-hot-pink: "#111111"
  champagne-gold: "#D4AF37"
  gold-text: "#735C00"
  gold-tint: "#FFEFCC"
  soft-rose: "#F8C8DC"
  on-soft-rose: "#2B0A24"
  blush-cream: "#FFF5F8"
  surface: "#FFF5F8"
  on-surface: "#2B0A24"
  surface-container: "#FFFFFF"
  on-surface-container: "#2B0A24"
  surface-container-low: "#FFECF0"
  surface-variant: "#FFECF5"
  on-surface-variant: "#613A56"
  outline: "#A88892"
  outline-variant: "#F8C8DC"
  success: "#046E00"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A three-family hierarchy balances editorial glamour with crisp mobile legibility:
- **Playfair Display** for bold, expressive headlines and screen titles.
- **Inter** for clean, scannable body copy, pricing (`tabular-nums`), chips, and navigation labels.
- **Dancing Script** exclusively for the "Mixin & Fixin" brand wordmark.

```yaml
typography:
  brand-script:
    fontFamily: "Dancing Script"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 38px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile-first 390px fluid layout with 20px horizontal page gutters, generous vertical breathing room (16px–24px between sections), and a fixed bottom tab bar on main destination screens.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 20px
  section: 24px
  page-margin: 20px
```

## Elevation & Depth

White cards (`surface-container`) sit on the blush cream canvas (`surface`) using soft, diffused rose-plum ambient shadows rather than heavy dark borders. Interactive cards and bottom tab bars use subtle `outline-variant` (`#F8C8DC`) hairlines only where needed for crisp separation.

## Shapes

Generous rounded corners define the playful, tactile e-commerce feel: 20px–24px on cards and hero banners, and full pill (`9999px`) on search bars, category chips, badges, and primary action buttons.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel snappy and celebratory. Button presses and chip selections respond within 120ms using `ease-out`, while accordions and detail sheets transition smoothly over 220ms.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Warm, confident, and celebratory — "Glam meets hustle." Copy is concise, scannable, and action-oriented:
- **Buttons:** Clear verb-first actions ("Get Started", "Book Now", "Add to Event", "Pay $100 Deposit").
- **Pricing & Specs:** Always formatted with `tabular-nums` (e.g., `$475.00`, `4 hours`, `$100 deposit`).
- **Details:** Dry-hire policy and deposit terms are stated plainly and upfront without fine-print clutter.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
