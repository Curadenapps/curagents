# Curaprox Apps design system (curagents copy)

The one place Fabian and every agent look for the Curaprox Apps look: colours, type,
components and the logos used on curaprox-apps.com.

| File | What it is |
|---|---|
| [`DESIGN.md`](DESIGN.md) | The design system, copied as is from Sean's curaprox-apps.com marketing files (Figma style guide is the source of truth). Section 7 is hard rules |
| [`tokens.json`](tokens.json) | Colours (hex), font families, sizes, spacing and radius as data |
| [`tokens.css`](tokens.css) | The same values as CSS variables (`--cp-…`): `<link>` or paste into a page |
| [`logos/`](logos/) | Only the SVGs live on curaprox-apps.com (checked 2 Dec 2026) |

## Fonts

The brand fonts are licensed, so no font files live in this repo.

- **Futura LT Pro** (Bold 700, Book 400): headings H1 to H5. Fallbacks: Futura, Century Gothic, Trebuchet MS, Arial, sans-serif.
- **Info Display Pro** (Book 450, Bold 700): body, UI and H6. Fallbacks: Helvetica Neue, Helvetica, Arial, sans-serif.
- **Mulish** SemiBold 600: taglines (Google Fonts, free).

The roadmap pack keeps its own font copies on its Notion build-files page (see `skills/roadmap-pack/SKILL.md`).

## Logos

| File | Where it's used on the site |
|---|---|
| `logos/curaprox-applications.svg` | Header logo on every page: white "CURAPROX Applications" on a Corporate Blue block |
| `logos/curaprox-swiss-premium-oral-care-grey.svg` | Footer: Swiss cross + "SWISS PREMIUM ORAL CARE" in grey. Its red and grey are part of the logo, not palette colours |

Never redraw a logo or put it on a low-contrast background (DESIGN.md Section 7).

## Keeping it in step

DESIGN.md changes in the marketing files first; copy it here again and update both token
files in the same PR. If a token and DESIGN.md disagree, DESIGN.md wins.
