# DESIGN.md — Curaprox Apps Design System

**Master brand:** CURAPROX-BRAND.md (kept with the curaprox-apps.com marketing files, not in this repo) — the full Curaprox brand guidelines (colour with CMYK/Pantone, logotype, tagline, photography, heritage, tone), captured from the Curaprox Brand Center. This file is the **web/marketing implementation subset** for curaprox-apps.com and defers to the master brand for brand questions.
**Source of truth:** Figma — [Curaprox Apps Website → Style Guide](https://www.figma.com/design/z2r7lfuJ1eRb9Er8MaO0Ff/Curaprox-Apps-Website?node-id=2368-52)
Extracted 15 July 2026 from Figma variables + Style Guide frames (Typography `4179:8581`, Variables `4179:10975`, UI Elements `5352:56404`, Shadows `4179:8780`, Radius `6342:758`, Logos `5352:56245`, Icons `4179:9227`).

Applies to: all web pages, landing pages, email templates, social/banner assets, and mockups produced for curaprox-apps.com marketing (Curaprox App, Curaden App, BOB App).

---

## 1. Brand character

Swiss, clinical-but-friendly, prevention-first. Bold uppercase display headings in Corporate Blue on generous white space, punctuated by vivid accent colors (orange, yellow, pink) used sparingly. Pill-shaped interactive elements. Light theme is default; a full dark variant exists for every component.

---

## 2. Color Palette (exact values — never approximate)

### Primary
| Token | Hex | Usage |
|---|---|---|
| Corporate Blue | `#003DA5` | Headings, primary buttons, links, logo |
| Neutral White | `#FFFFFF` | Default page background, text on blue |
| Curaprox Light Grey | `#EDEDED` | Section backgrounds, cards, dividers |
| Curaprox Grey | `#706F6F` | Secondary text, captions |
| Border/Ink | `#04090B` | Borders, near-black text, dark-theme background |

### Accents (one per composition — see Section 7)
| Token | Hex | Tint/Shade | Usage |
|---|---|---|---|
| Flush Orange | `#FF8200` | — | Energy/CTA accent, highlights |
| Turbo (Yellow) | `#FCE300` | — | Playful highlight, consumer content |
| Chartreuse Yellow | `#C4D600` | light `#EFF3CF` | Fresh/health accent, success-adjacent |
| Cornflower | `#8BB8E8` | med `#87A5CF`, bold `#5B96CF` | Secondary blue family, backgrounds, illustration |
| Persian Pink | `#F277C6` | light `#F7DFE7` | Consumer/Be You energy |
| Cerise | `#E31C79` | — | Strong pink accent, emphasis |

### Suggested app-line accent mapping (for marketing assets)
- **Curaprox App (consumer):** Persian Pink / Cerise + Turbo
- **Curaden App (professional):** Cornflower family
- **BOB App (clinical):** Chartreuse Yellow + Corporate Blue

---

## 3. Typography

### Typefaces
| Role | Family | Notes |
|---|---|---|
| Display / Headings H1–H5 | **Futura LT Pro** (Bold 700 / Book 400) | Licensed font — self-host via @font-face on web |
| Body / UI / H6 | **Info Display Pro** (Book 450 / Bold 700) | Licensed font — self-host |
| Taglines | Mulish SemiBold 600 | Google Fonts |

**Fallback stacks (mandatory for email + anywhere web fonts can't load):**
- Headings: `"Futura LT Pro", Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif`
- Body: `"Info Display Pro", "Helvetica Neue", Helvetica, Arial, sans-serif`

### Scale (from Figma variables)
| Style | Desktop | Mobile | Weight | Line height | Letter spacing |
|---|---|---|---|---|---|
| H1 | 56px | 40px | Bold 700 | 1.2 | +1 |
| H2 | 48px | 36px | Bold 700 | 1.2 | +1 |
| H3 | 40px | 32px | Bold 700 | 1.2 | +1 |
| H4 | 32px | 24px | Book 400 | 1.3 | 0 |
| H5 | 24px | 20px | Bold 700 | 1.4 | 0 |
| H6 | 20px (Info Display Pro Bold) | 18px | 700 | 1.4 | −1 |
| Tagline | 16px Mulish | 16px | 600 | 1.5 | 0 |
| Text Large | 20px | — | 450/700 | 1.5 | +1.1 |
| Text Medium | 18px | — | 450/700 | 1.5 | 0 |
| Text Regular (default) | 16px | — | 450/700 | 1.5 | +1.1 |
| Text Small | 14px | — | 450/700 | 1.5 | +1.1 |
| Text Tiny | 12px | — | 450/700 | 1.5 | 0 |

Display headings (H1–H3) render in **UPPERCASE Corporate Blue** in brand layouts.

---

## 4. Components (from UI Elements frame)

- **Buttons:** fully rounded pills. Primary = Corporate Blue fill, white label; Secondary = white fill, blue 1px border, blue label; Tertiary = borderless blue text link. Variants with trailing chevron `>` and icon-circle suffix. Dark-theme inversions exist for all.
- **Store badges:** official Google Play / App Store badges only, never redrawn.
- **Inputs / Text areas / Selects:** 1px border `#04090B` (light) or white (dark), generously rounded (pill for single-line inputs, ~12px radius for text areas), placeholder in Curaprox Grey. Search variant with leading icon; URL and currency-prefix variants exist.
- **Tags/Chips:** small pills, outlined, optional leading/trailing icon.
- **Checkboxes / Radios / Toggles:** square checks, round radios, pill toggles — filled `#04090B`/white per theme when active. Card-style checkbox/radio rows with icon, title, helper text.
- **Tooltips:** dark panel (inverts per theme), title + body + "Find out more" link, optional image slot, directional arrow.
- **Shadows:** subtle, low-elevation set (7 steps in Style Guide) — use sparingly; brand leans flat.

---

## 5. Layout

- Desktop artboard: **1440px**, content container **1312px** (64px side margins).
- Generous vertical white space between sections; light grey `#EDEDED` used to alternate section backgrounds.
- Every style guide page leads with the CURAPROX wordmark block (white logotype in Corporate Blue rectangle).

---

## 6. Marketing-asset adaptations (revamp notes — additions beyond Figma)

These are pragmatic extensions for the marketing/automation work; Figma remains authoritative for the website itself.

1. **Email (HubSpot):** licensed fonts won't load in most clients — always use the fallback stacks in Section 3. Buttons as bulletproof pill buttons (border-radius 999px, Corporate Blue, min 44px height). Max content width 600px.
2. **Contrast:** Turbo `#FCE300` and Chartreuse `#C4D600` fail contrast for text — use only as backgrounds/graphics with `#04090B` or Corporate Blue text on top, never as text color on white.
3. **Social:** one accent color per post + Corporate Blue + white. Uppercase Futura headline, Info Display Pro subline, pill CTA chip.
4. **BOB launch materials (Phase 2):** Corporate Blue + Chartreuse Yellow pairing to visually separate BOB from the consumer (pink) line.
5. **Dark theme:** background `#04090B`, all components have documented dark variants — use for event-screen/symposium slides.

---

## 7. Do's and Don'ts (hard constraints)

**Do**
- Use exact hex values from Section 2 — never approximate or eyeball.
- Keep H1–H3 in Futura LT Pro Bold, uppercase, Corporate Blue (or white on blue/dark).
- Keep all interactive elements pill-shaped.
- Use official store badges as provided.
- Lead layouts with white space; flat design, minimal shadows.

**Don't**
- Don't mix more than one accent color family in a single composition.
- Don't use accent yellows/chartreuse as text color.
- Don't use system Futura substitutes on the live website — self-host the licensed fonts.
- Don't redraw the logo or place it on low-contrast backgrounds.
- Don't introduce new greys — only `#EDEDED` and `#706F6F`. (Exception: iTOP materials may also use iTOP Light Grey `#F4F6FC`, see Section 8.)
- Don't use sharp-cornered buttons or inputs anywhere.

---

## 8. iTOP sub-brand (amendment, October 2026)

Full spec: the iTOP brand amendment (ITOP-AMENDMENT.md, kept with the curaprox-apps.com marketing files). Revised guideline: the iTOP brand guidelines PDF in Curaprox Blue (kept with the same files).

- **iTOP Cyan (`#00AED8`, P 638 C) is retired.** The iTOP logo circle, headings and section pages use Corporate Blue `#003DA5`.
- **iTOP palette:** Corporate Blue, White, Cerise `#E31C79` (tint `#F7DFE7`), Curaprox Grey `#706F6F`, iTOP Light Grey `#F4F6FC` (background), and Blue tints 80/60/40/20 % (`#3364B7` `#668BC9` `#99B1DB` `#CCD8ED`).
- **iTOP accent family = Cerise.** No Turbo, Chartreuse, Cornflower or Persian Pink in iTOP compositions.
- **Converting legacy iTOP art:** cyan → Corporate Blue, iTOP Pink → Cerise, yellow → Blue 40 %, green → Curaprox Grey.
- **Typography:** unchanged from Section 3, plus the iTOP document styles (Futura Book Oblique title, Futura Light subtitle, Info Display body, Cerise section heads). See the amendment, Section 5.
